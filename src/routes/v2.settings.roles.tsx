import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/roles")({
  component: RolesSettings,
});

/* ---------- types ---------- */

type Role = {
  id: string;
  name: string;
  description: string;
  builtIn: boolean;
  members: string[]; // logins
  // For Owner-style "all", set allAllowed: true and the editor will grey-out
  allAllowed?: boolean;
  granted: Set<string>;
};

type Permission = {
  id: string;
  label: string;
  description: string;
  destructive?: boolean;
};

type Category = {
  id: string;
  label: string;
  blurb: string;
  perms: Permission[];
};

/* ---------- permissions catalog ---------- */

const CATEGORIES: Category[] = [
  {
    id: "workspace",
    label: "Workspace",
    blurb: "Workspace-wide settings, members, and ownership.",
    perms: [
      { id: "workspace.read", label: "workspace.read", description: "View workspace metadata, name, slug." },
      { id: "workspace.update", label: "workspace.update", description: "Rename, edit description, change region defaults." },
      { id: "workspace.transfer", label: "workspace.transfer", description: "Transfer ownership to another member.", destructive: true },
      { id: "workspace.delete", label: "workspace.delete", description: "Permanently delete this workspace.", destructive: true },
    ],
  },
  {
    id: "apis",
    label: "APIs & Keys",
    blurb: "API definitions and the keys they issue.",
    perms: [
      { id: "apis.read", label: "apis.read", description: "List APIs and view their config." },
      { id: "apis.create", label: "apis.create", description: "Create new APIs in this workspace." },
      { id: "apis.update", label: "apis.update", description: "Rename, change ratelimit defaults, edit metadata." },
      { id: "apis.delete", label: "apis.delete", description: "Delete an API and all of its keys.", destructive: true },
      { id: "keys.read", label: "keys.read", description: "List keys, view their metadata, see verifications." },
      { id: "keys.create", label: "keys.create", description: "Issue new API keys." },
      { id: "keys.update", label: "keys.update", description: "Edit metadata, expiry, ratelimit overrides." },
      { id: "keys.rotate", label: "keys.rotate", description: "Rotate key material (issues new, expires old)." },
      { id: "keys.revoke", label: "keys.revoke", description: "Revoke individual keys.", destructive: true },
    ],
  },
  {
    id: "identities",
    label: "Identities",
    blurb: "End-user identities tied to keys.",
    perms: [
      { id: "identities.read", label: "identities.read", description: "List and inspect identities." },
      { id: "identities.create", label: "identities.create", description: "Create new identities." },
      { id: "identities.update", label: "identities.update", description: "Edit metadata, ratelimits, plan." },
      { id: "identities.delete", label: "identities.delete", description: "Delete identities and detach keys.", destructive: true },
    ],
  },
  {
    id: "gateway",
    label: "Gateway",
    blurb: "Edge routing rules and traffic shaping.",
    perms: [
      { id: "gateway.read", label: "gateway.read", description: "View gateway routes and rule sets." },
      { id: "gateway.rules.write", label: "gateway.rules.write", description: "Create or edit routing/transform rules." },
      { id: "gateway.rules.publish", label: "gateway.rules.publish", description: "Promote rules to production tier.", destructive: true },
    ],
  },
  {
    id: "deploys",
    label: "Deploys",
    blurb: "Build pipelines and rollouts.",
    perms: [
      { id: "deploys.read", label: "deploys.read", description: "View deployments and their logs." },
      { id: "deploys.create", label: "deploys.create", description: "Trigger preview / staging deployments." },
      { id: "deploys.promote", label: "deploys.promote", description: "Promote a deploy to production.", destructive: true },
      { id: "deploys.rollback", label: "deploys.rollback", description: "Roll a production deploy back.", destructive: true },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    blurb: "Connection-pooled databases and branches.",
    perms: [
      { id: "databases.read", label: "databases.read", description: "List databases and connection metadata." },
      { id: "databases.connect", label: "databases.connect", description: "Establish authenticated client sessions." },
      { id: "databases.write", label: "databases.write", description: "Run write queries and migrations." },
      { id: "databases.drop", label: "databases.drop", description: "Drop tables / databases.", destructive: true },
    ],
  },
  {
    id: "kv",
    label: "KV",
    blurb: "Key-value namespaces.",
    perms: [
      { id: "kv.read", label: "kv.read", description: "Read namespace contents." },
      { id: "kv.write", label: "kv.write", description: "Set / delete keys." },
      { id: "kv.flush", label: "kv.flush", description: "Flush an entire namespace.", destructive: true },
    ],
  },
  {
    id: "webhooks",
    label: "Webhooks",
    blurb: "Outbound HTTP delivery.",
    perms: [
      { id: "webhooks.read", label: "webhooks.read", description: "List webhook endpoints and view delivery logs." },
      { id: "webhooks.write", label: "webhooks.write", description: "Create / edit webhook endpoints." },
      { id: "webhooks.delete", label: "webhooks.delete", description: "Delete webhook endpoints.", destructive: true },
    ],
  },
  {
    id: "audit",
    label: "Audit",
    blurb: "Workspace audit log access.",
    perms: [
      { id: "audit.read", label: "audit.read", description: "Read audit events." },
      { id: "audit.export", label: "audit.export", description: "Export audit logs as CSV / JSONL." },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    blurb: "SSO, billing, and workspace settings.",
    perms: [
      { id: "settings.sso.read", label: "settings.sso.read", description: "View SSO / SAML configuration." },
      { id: "settings.sso.write", label: "settings.sso.write", description: "Edit SSO / SAML and JIT mappings.", destructive: true },
      { id: "settings.billing.read", label: "settings.billing.read", description: "View invoices and current spend." },
      { id: "settings.billing.write", label: "settings.billing.write", description: "Update payment method and plan." },
    ],
  },
];

const ALL_PERMS = CATEGORIES.flatMap((c) => c.perms);
const TOTAL_PERMS = ALL_PERMS.length;

/* ---------- pre-baked role permission sets ---------- */

const ADMIN_PERMS = new Set<string>([
  "workspace.read", "workspace.update",
  "apis.read", "apis.create", "apis.update", "apis.delete",
  "keys.read", "keys.create", "keys.update", "keys.rotate", "keys.revoke",
  "identities.read", "identities.create", "identities.update", "identities.delete",
  "gateway.read", "gateway.rules.write", "gateway.rules.publish",
  "deploys.read", "deploys.create", "deploys.promote", "deploys.rollback",
  "databases.read", "databases.connect", "databases.write",
  "kv.read", "kv.write",
  "webhooks.read", "webhooks.write", "webhooks.delete",
  "audit.read", "audit.export",
  "settings.sso.read", "settings.billing.read",
]);

const MEMBER_PERMS = new Set<string>([
  "workspace.read",
  "apis.read", "apis.create", "apis.update",
  "keys.read", "keys.create", "keys.update", "keys.rotate", "keys.revoke",
  "identities.read", "identities.create", "identities.update",
  "gateway.read", "gateway.rules.write",
  "deploys.read", "deploys.create",
  "databases.read", "databases.connect", "databases.write",
  "kv.read", "kv.write",
  "webhooks.read", "webhooks.write",
  "audit.read",
]);

const READONLY_PERMS = new Set<string>([
  "workspace.read",
  "apis.read",
  "keys.read",
  "identities.read",
  "gateway.read",
  "deploys.read",
  "databases.read",
  "kv.read",
  "webhooks.read",
  "audit.read",
]);

const BILLING_ADMIN_PERMS = new Set<string>([
  "workspace.read",
  "audit.read",
  "settings.billing.read",
  "settings.billing.write",
]);

const SECURITY_AUDITOR_PERMS = new Set<string>([
  "workspace.read",
  "apis.read",
  "keys.read",
  "identities.read",
  "audit.read",
  "audit.export",
  "settings.sso.read",
  "webhooks.read",
  "deploys.read",
  "gateway.read",
  "databases.read",
  "kv.read",
]);

const ROLES: Role[] = [
  {
    id: "owner",
    name: "Owner",
    description: "Full unrestricted access. Cannot be edited — there is always exactly one owner.",
    builtIn: true,
    allAllowed: true,
    granted: new Set(ALL_PERMS.map((p) => p.id)),
    members: ["chronark"],
  },
  {
    id: "admin",
    name: "Admin",
    description: "Day-to-day operations: members, APIs, keys, gateway, deploys. Cannot delete workspace.",
    builtIn: true,
    granted: ADMIN_PERMS,
    members: ["perkinsjr", "ogzhanolguncu"],
  },
  {
    id: "member",
    name: "Member",
    description: "Engineers shipping product. Read + write on most resources, no destructive workspace actions.",
    builtIn: true,
    granted: MEMBER_PERMS,
    members: ["Flo4604"],
  },
  {
    id: "readonly",
    name: "Read-only",
    description: "View-only access. Useful for finance, support, and external auditors.",
    builtIn: true,
    granted: READONLY_PERMS,
    members: ["imeyer"],
  },
  {
    id: "billing-admin",
    name: "Billing Admin",
    description: "Custom · manage plan, invoices, and budgets. No access to keys, traffic, or data.",
    builtIn: false,
    granted: BILLING_ADMIN_PERMS,
    members: ["finance-bot"],
  },
  {
    id: "security-auditor",
    name: "Security Auditor",
    description: "Custom · read-only across the workspace plus audit export and SSO config visibility.",
    builtIn: false,
    granted: SECURITY_AUDITOR_PERMS,
    members: ["auditor-deloitte"],
  },
];

const AVATARS: Record<string, string> = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhanolguncu: "https://avatars.githubusercontent.com/u/21091016?v=4",
  Flo4604: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
};

/* ---------- main component ---------- */

function RolesSettings() {
  const [selectedId, setSelectedId] = useState<string>("billing-admin");
  const [grantedById, setGrantedById] = useState<Record<string, Set<string>>>(() =>
    Object.fromEntries(ROLES.map((r) => [r.id, new Set(r.granted)]))
  );
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CATEGORIES.map((c) => [c.id, true]))
  );

  const role = ROLES.find((r) => r.id === selectedId)!;
  const granted = grantedById[selectedId];
  const locked = role.builtIn && role.allAllowed === true;

  const toggle = (permId: string) => {
    if (locked) return;
    setGrantedById((prev) => {
      const next = new Set(prev[selectedId]);
      if (next.has(permId)) next.delete(permId);
      else next.add(permId);
      return { ...prev, [selectedId]: next };
    });
  };

  const toggleCategory = (cat: Category) => {
    if (locked) return;
    setGrantedById((prev) => {
      const next = new Set(prev[selectedId]);
      const allOn = cat.perms.every((p) => next.has(p.id));
      if (allOn) {
        for (const p of cat.perms) next.delete(p.id);
      } else {
        for (const p of cat.perms) next.add(p.id);
      }
      return { ...prev, [selectedId]: next };
    });
  };

  const totalGranted = granted.size;
  const builtInCount = ROLES.filter((r) => r.builtIn).length;
  const customCount = ROLES.filter((r) => !r.builtIn).length;
  const totalMembers = ROLES.reduce((acc, r) => acc + r.members.length, 0);
  const dirty = useMemo(() => {
    const original = role.granted;
    if (original.size !== granted.size) return true;
    for (const id of granted) if (!original.has(id)) return true;
    return false;
  }, [granted, role]);

  return (
    <section className="flex flex-col gap-12 pb-16">
      <Header
        builtIn={builtInCount}
        custom={customCount}
        members={totalMembers}
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">
        <RolesList selectedId={selectedId} onSelect={setSelectedId} grantedById={grantedById} />

        <div className="flex min-w-0 flex-col gap-12">
          <RoleHeader
            role={role}
            granted={totalGranted}
            dirty={dirty}
            onSave={() => {}}
            onDiscard={() => setGrantedById((prev) => ({ ...prev, [selectedId]: new Set(role.granted) }))}
          />

          <Section
            eyebrow="Permissions"
            title={`${totalGranted} of ${TOTAL_PERMS} granted`}
            blurb={
              locked
                ? "Owner role grants every permission and cannot be edited."
                : "Toggle individual permissions or whole categories."
            }
          >
            <PermissionTree
              granted={granted}
              locked={locked}
              openCategories={openCategories}
              onToggle={toggle}
              onToggleCategory={toggleCategory}
              onCollapse={(id) =>
                setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }))
              }
            />
          </Section>

          <Section
            eyebrow="Simulator"
            title="What can this role do?"
            blurb="Test an action against the current permission set without saving."
          >
            <Simulator role={role} granted={granted} />
          </Section>

          <Section
            eyebrow="Members"
            title={`${role.members.length} hold the ${role.name} role`}
            blurb={`Manage who is assigned to ${role.name}.`}
            action={
              <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg-muted hover:bg-surface-2">
                Assign members
              </button>
            }
          >
            <MembersWithRole role={role} />
          </Section>
        </div>
      </div>
    </section>
  );
}

/* ---------- header ---------- */

function Header({
  builtIn,
  custom,
  members,
}: {
  builtIn: number;
  custom: number;
  members: number;
}) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-fg-dim">
          Settings · Access control
        </span>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-[26px] font-semibold leading-tight tracking-tight text-fg">
              Roles &amp; permissions
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">
              Define what each member can do in this workspace. Built-in roles cover most teams; create custom roles for finance, audit, and external collaborators.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] font-medium text-fg-muted hover:bg-surface-2">
              Export policy
            </button>
            <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">
              New role
            </button>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
        <Stat label="Built-in roles" value={builtIn} />
        <Stat label="Custom roles" value={custom} hint={`${custom} of 25 used`} accent="green" />
        <Stat label="Permissions" value={TOTAL_PERMS} hint={`${CATEGORIES.length} categories`} />
        <Stat label="Members assigned" value={members} />
      </dl>
    </div>
  );
}

function Stat({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: number;
  hint?: string;
  accent?: "green" | "amber" | "cyan" | "purple";
}) {
  const accentCls =
    accent === "green" ? "text-green" :
    accent === "amber" ? "text-amber" :
    accent === "cyan" ? "text-cyan" :
    accent === "purple" ? "text-purple" :
    "text-fg";
  return (
    <div className="flex flex-col gap-2 bg-surface px-5 py-4">
      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">{label}</dt>
      <dd className="flex items-baseline gap-2">
        <span className={`mono-num text-[24px] font-semibold leading-none ${accentCls}`}>{value}</span>
        {hint && <span className="font-mono text-[11px] text-fg-dim">{hint}</span>}
      </dd>
    </div>
  );
}

/* ---------- section wrapper ---------- */

function Section({
  eyebrow,
  title,
  blurb,
  action,
  children,
}: {
  eyebrow: string;
  title: string;
  blurb?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-fg-dim">
            {eyebrow}
          </span>
          <h2 className="text-[17px] font-semibold tracking-tight text-fg">{title}</h2>
          {blurb && <p className="text-[13px] leading-relaxed text-fg-muted">{blurb}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

/* ---------- roles list (left rail) ---------- */

function RolesList({
  selectedId,
  onSelect,
  grantedById,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  grantedById: Record<string, Set<string>>;
}) {
  const builtIn = ROLES.filter((r) => r.builtIn);
  const custom = ROLES.filter((r) => !r.builtIn);

  return (
    <aside className="flex flex-col gap-8 lg:sticky lg:top-6 lg:self-start">
      <RolesGroup title="Built-in" hint="Cannot be deleted">
        {builtIn.map((r) => (
          <RoleListItem
            key={r.id}
            role={r}
            granted={grantedById[r.id].size}
            active={selectedId === r.id}
            onClick={() => onSelect(r.id)}
          />
        ))}
      </RolesGroup>

      <RolesGroup title="Custom" hint={`${custom.length} of 25`}>
        {custom.map((r) => (
          <RoleListItem
            key={r.id}
            role={r}
            granted={grantedById[r.id].size}
            active={selectedId === r.id}
            onClick={() => onSelect(r.id)}
          />
        ))}
        <button className="mt-1 flex items-center justify-center rounded-md border border-dashed border-line-strong bg-transparent px-3 py-2.5 font-mono text-[11px] text-fg-muted hover:border-fg-muted hover:bg-surface">
          + Create custom role
        </button>
      </RolesGroup>
    </aside>
  );
}

function RolesGroup({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between px-1">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-fg-dim">
          {title}
        </span>
        {hint && <span className="font-mono text-[11px] text-fg-dim">{hint}</span>}
      </div>
      <div className="flex flex-col gap-1">{children}</div>
    </div>
  );
}

function RoleListItem({
  role,
  granted,
  active,
  onClick,
}: {
  role: Role;
  granted: number;
  active: boolean;
  onClick: () => void;
}) {
  const accent =
    role.id === "owner" ? "bg-cyan" :
    role.id === "admin" ? "bg-purple" :
    role.id === "member" ? "bg-fg-muted" :
    role.id === "readonly" ? "bg-fg-dim" :
    role.id === "billing-admin" ? "bg-amber" :
    "bg-green";
  return (
    <button
      onClick={onClick}
      className={`group flex items-center gap-3 rounded-md px-3 py-3 text-left transition ${
        active
          ? "bg-surface-2 ring-1 ring-inset ring-fg-muted/40"
          : "hover:bg-surface"
      }`}
    >
      <span className={`size-1.5 shrink-0 rounded-full ${accent}`} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[14px] font-medium text-fg">{role.name}</div>
        <div className="mt-1 font-mono text-[11px] text-fg-dim">
          <span className="mono-num">{granted}</span>/<span className="mono-num">{TOTAL_PERMS}</span>
          <span className="mx-1.5">·</span>
          <span className="mono-num">{role.members.length}</span> {role.members.length === 1 ? "member" : "members"}
        </div>
      </div>
    </button>
  );
}

/* ---------- selected role header ---------- */

function RoleHeader({
  role,
  granted,
  dirty,
  onSave,
  onDiscard,
}: {
  role: Role;
  granted: number;
  dirty: boolean;
  onSave: () => void;
  onDiscard: () => void;
}) {
  const locked = role.builtIn && role.allAllowed === true;
  const pct = Math.round((granted / TOTAL_PERMS) * 100);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
              {role.builtIn ? "Built-in role" : "Custom role"}
            </span>
            {locked && (
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
                · Locked
              </span>
            )}
            {dirty && (
              <span className="rounded-full bg-amber/[0.1] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-amber">
                Unsaved
              </span>
            )}
          </div>
          <h2 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-fg">
            {role.name}
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{role.description}</p>
          <div className="mt-3 font-mono text-[11px] text-fg-dim">
            role_{role.id}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={onDiscard}
            disabled={!dirty}
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] font-medium text-fg-muted hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Discard
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] font-medium hover:bg-surface-2">
            Clone
          </button>
          {!role.builtIn && (
            <button className="rounded-md border border-red/40 bg-transparent px-3 py-1.5 text-[13px] font-medium text-red hover:bg-red/[0.08]">
              Delete
            </button>
          )}
          <button
            onClick={onSave}
            disabled={!dirty || locked}
            className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas hover:bg-fg/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Save changes
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <span className="text-[14px] text-fg-muted">
            <span className="mono-num text-[18px] font-semibold text-fg">{granted}</span>
            <span className="mx-1.5 text-fg-dim">/</span>
            <span className="mono-num">{TOTAL_PERMS}</span>
            <span className="ml-2 text-fg-dim">permissions granted</span>
          </span>
          <span className="mono-num text-[13px] text-fg-muted">{pct}%</span>
        </div>
        <span className="block h-1 overflow-hidden rounded-full bg-surface-2">
          <span
            className={`block h-full ${locked ? "bg-cyan" : pct === 0 ? "bg-fg-dim" : pct === 100 ? "bg-green" : "bg-fg-muted"}`}
            style={{ width: `${pct}%` }}
          />
        </span>
      </div>
    </div>
  );
}

/* ---------- permission tree ---------- */

function PermissionTree({
  granted,
  locked,
  openCategories,
  onToggle,
  onToggleCategory,
  onCollapse,
}: {
  granted: Set<string>;
  locked: boolean;
  openCategories: Record<string, boolean>;
  onToggle: (id: string) => void;
  onToggleCategory: (cat: Category) => void;
  onCollapse: (id: string) => void;
}) {
  return (
    <div className="flex flex-col">
      {CATEGORIES.map((cat, idx) => {
        const grantedInCat = cat.perms.filter((p) => granted.has(p.id)).length;
        const total = cat.perms.length;
        const open = openCategories[cat.id] ?? true;
        const state: "all" | "none" | "partial" =
          grantedInCat === 0 ? "none" : grantedInCat === total ? "all" : "partial";
        return (
          <div key={cat.id} className={idx === 0 ? "" : "border-t border-line/60"}>
            <div className="flex items-center gap-4 py-4">
              <button
                onClick={() => onCollapse(cat.id)}
                aria-label={open ? "Collapse" : "Expand"}
                className="grid size-5 shrink-0 place-items-center rounded font-mono text-[12px] text-fg-dim hover:text-fg"
              >
                {open ? "−" : "+"}
              </button>
              <CategoryCheckbox
                state={state}
                locked={locked}
                onClick={() => onToggleCategory(cat)}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-medium text-fg">{cat.label}</span>
                  <span className="font-mono text-[11px] text-fg-dim">{cat.id}</span>
                </div>
                <div className="mt-0.5 text-[13px] text-fg-muted">{cat.blurb}</div>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span
                  className={`mono-num text-[12px] ${
                    state === "all" ? "text-green" :
                    state === "partial" ? "text-amber" :
                    "text-fg-dim"
                  }`}
                >
                  {grantedInCat}/{total}
                </span>
              </div>
            </div>
            {open && (
              <div className="pb-3 pl-12">
                {cat.perms.map((p, i) => (
                  <PermissionRow
                    key={p.id}
                    perm={p}
                    checked={granted.has(p.id)}
                    locked={locked}
                    onToggle={() => onToggle(p.id)}
                    isFirst={i === 0}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function CategoryCheckbox({
  state,
  locked,
  onClick,
}: {
  state: "all" | "none" | "partial";
  locked: boolean;
  onClick: () => void;
}) {
  const cls =
    locked
      ? "cursor-not-allowed opacity-50 border-line-strong bg-surface-2 text-fg-dim" :
    state === "all"
      ? "border-green/50 bg-green/[0.12] text-green hover:bg-green/[0.18]" :
    state === "partial"
      ? "border-amber/50 bg-amber/[0.12] text-amber hover:bg-amber/[0.18]" :
    "border-line-strong bg-surface text-fg-dim hover:bg-surface-2";

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        if (!locked) onClick();
      }}
      className={`grid size-4 shrink-0 place-items-center rounded border font-mono text-[10px] transition ${cls}`}
      aria-label={`Toggle category · ${state}`}
    >
      {state === "all" ? (
        <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor">
          <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
        </svg>
      ) : state === "partial" ? (
        <span className="block h-[2px] w-2 bg-current" />
      ) : null}
    </button>
  );
}

function PermissionRow({
  perm,
  checked,
  locked,
  onToggle,
  isFirst,
}: {
  perm: Permission;
  checked: boolean;
  locked: boolean;
  onToggle: () => void;
  isFirst: boolean;
}) {
  return (
    <label
      className={`grid grid-cols-[20px_minmax(180px,220px)_1fr_auto] items-center gap-4 py-3 ${
        isFirst ? "" : "border-t border-line/40"
      } ${
        locked ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      }`}
    >
      <span
        className={`grid size-4 place-items-center rounded border ${
          checked
            ? perm.destructive
              ? "border-red/50 bg-red/[0.14] text-red"
              : "border-green/50 bg-green/[0.14] text-green"
            : "border-line-strong bg-surface text-fg-dim"
        }`}
      >
        {checked && (
          <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor">
            <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
          </svg>
        )}
      </span>
      <input
        type="checkbox"
        checked={checked}
        disabled={locked}
        onChange={onToggle}
        className="sr-only"
      />
      <code className={`truncate font-mono text-[13px] ${perm.destructive ? "text-red/90" : "text-fg"}`}>
        {perm.label}
      </code>
      <span className="text-[13px] leading-snug text-fg-muted">{perm.description}</span>
      <span className="text-right">
        {perm.destructive ? (
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-red/80">
            destructive
          </span>
        ) : (
          <span className="font-mono text-[11px] text-fg-dim">—</span>
        )}
      </span>
    </label>
  );
}

/* ---------- "what can this role do?" simulator ---------- */

function Simulator({ role, granted }: { role: Role; granted: Set<string> }) {
  const [action, setAction] = useState("keys.create on production-api");

  const result = useMemo(() => {
    // crude parse: take the first dotted token as the perm id
    const trimmed = action.trim();
    if (!trimmed) return { ok: false, perm: "", reason: "Enter an action like keys.create on production-api" };
    const head = trimmed.split(/\s+/)[0];
    const exists = ALL_PERMS.find((p) => p.id === head);
    if (!exists) {
      return { ok: false, perm: head, reason: `Unknown permission · check spelling` };
    }
    const ok = granted.has(head);
    return ok
      ? { ok: true, perm: head, reason: `Granted via ${role.name}` }
      : { ok: false, perm: head, reason: `Missing permission ${head}` };
  }, [action, granted, role.name]);

  const examples = [
    "keys.create on production-api",
    "audit.export",
    "settings.billing.write",
    "deploys.promote on prod-cluster-A",
    "kv.flush on cache:sessions",
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3 rounded-md border border-line-strong bg-surface px-4 py-3 focus-within:border-fg-muted">
        <span className="font-mono text-[12px] text-fg-dim">$</span>
        <input
          value={action}
          onChange={(e) => setAction(e.target.value)}
          placeholder="keys.create on production-api"
          className="w-full bg-transparent font-mono text-[13px] text-fg outline-none placeholder:text-fg-dim"
        />
        <span
          className={`shrink-0 font-mono text-[12px] font-medium uppercase tracking-[0.12em] ${
            result.ok ? "text-green" : "text-red"
          }`}
        >
          {result.ok ? "Allowed" : "Denied"}
        </span>
      </div>

      <div
        className={`rounded-md px-4 py-3 font-mono text-[12px] ${
          result.ok
            ? "bg-green/[0.06] text-green"
            : "bg-red/[0.06] text-red/90"
        }`}
      >
        <span className="opacity-70">{result.ok ? "allowed · " : "denied · "}</span>
        <span className={result.ok ? "text-fg" : "text-fg-muted"}>{result.reason}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
          Try
        </span>
        {examples.map((e) => (
          <button
            key={e}
            onClick={() => setAction(e)}
            className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            {e}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- members holding this role ---------- */

function MembersWithRole({ role }: { role: Role }) {
  if (role.members.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-line-strong px-4 py-8 text-center font-mono text-[12px] text-fg-dim">
        No members with this role yet.
      </div>
    );
  }
  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-line pb-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">Member</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">Action</span>
      </div>
      {role.members.map((login, i) => (
        <div
          key={login}
          className={`grid grid-cols-[1fr_auto] items-center gap-4 py-4 ${
            i === 0 ? "" : "border-t border-line/60"
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            {AVATARS[login] ? (
              <img
                src={AVATARS[login]}
                alt={login}
                className="!size-8 !rounded-full"
                style={{ width: 32, height: 32 }}
              />
            ) : (
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-2 font-mono text-[11px] font-semibold text-fg-muted">
                {login.slice(0, 1).toUpperCase()}
              </span>
            )}
            <div className="min-w-0">
              <div className="truncate font-mono text-[13px] text-fg">@{login}</div>
              <div className="mt-0.5 font-mono text-[11px] text-fg-dim">
                {role.builtIn ? "built-in assignment" : "custom assignment"}
              </div>
            </div>
          </div>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Change role
          </button>
        </div>
      ))}
    </div>
  );
}
