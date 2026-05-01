import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/roles")({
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
  const dirty = useMemo(() => {
    const original = role.granted;
    if (original.size !== granted.size) return true;
    for (const id of granted) if (!original.has(id)) return true;
    return false;
  }, [granted, role]);

  return (
    <section className="flex flex-col gap-6">
      <Header builtIn={builtInCount} custom={customCount} />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_1fr]">
        <RolesList selectedId={selectedId} onSelect={setSelectedId} grantedById={grantedById} />
        <div className="flex min-w-0 flex-col gap-4">
          <RoleHeader
            role={role}
            granted={totalGranted}
            dirty={dirty}
            onSave={() => {}}
            onDiscard={() => setGrantedById((prev) => ({ ...prev, [selectedId]: new Set(role.granted) }))}
          />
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
          <Simulator role={role} granted={granted} />
          <MembersWithRole role={role} />
        </div>
      </div>
    </section>
  );
}

/* ---------- header ---------- */

function Header({ builtIn, custom }: { builtIn: number; custom: number }) {
  return (
    <div className="flex items-end justify-between border-b border-line pb-3">
      <div>
        <h2 className="text-[18px] font-semibold tracking-tight">Roles & permissions</h2>
        <div className="mt-0.5 text-[12px] text-fg-muted">
          <span className="mono-num">{builtIn}</span> built-in roles
          <span className="mx-1.5 text-fg-dim">·</span>
          <span className="mono-num">{custom}</span> custom
          <span className="mx-1.5 text-fg-dim">·</span>
          <span className="mono-num">{TOTAL_PERMS}</span> permissions across <span className="mono-num">{CATEGORIES.length}</span> categories
        </div>
      </div>
      <div className="flex gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
          ⤓ Export policy
        </button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">
          + New role
        </button>
      </div>
    </div>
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
    <aside className="flex flex-col gap-4">
      <RolesSection title="Built-in" hint="Cannot be deleted">
        {builtIn.map((r) => (
          <RoleListItem
            key={r.id}
            role={r}
            granted={grantedById[r.id].size}
            active={selectedId === r.id}
            onClick={() => onSelect(r.id)}
          />
        ))}
      </RolesSection>
      <RolesSection title="Custom" hint={`${custom.length} of 25 used`}>
        {custom.map((r) => (
          <RoleListItem
            key={r.id}
            role={r}
            granted={grantedById[r.id].size}
            active={selectedId === r.id}
            onClick={() => onSelect(r.id)}
          />
        ))}
        <button className="mt-1 flex items-center justify-center gap-1.5 rounded-md border border-dashed border-line-strong bg-surface px-3 py-2 font-mono text-[11px] text-fg-muted hover:bg-surface-2">
          + Create custom role
        </button>
      </RolesSection>
    </aside>
  );
}

function RolesSection({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between px-2">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg-dim">{title}</span>
        {hint && <span className="font-mono text-[10px] text-fg-dim">{hint}</span>}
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
      className={`group flex items-center gap-3 rounded-md border px-3 py-2.5 text-left transition ${
        active
          ? "border-fg-muted bg-surface-2"
          : "border-line bg-surface hover:border-line-strong hover:bg-surface-2"
      }`}
    >
      <span className={`size-2 shrink-0 rounded-full ${accent}`} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-[13px] font-medium text-fg">{role.name}</span>
          {!role.builtIn && (
            <span className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[9px] uppercase tracking-wider text-fg-dim">
              custom
            </span>
          )}
        </div>
        <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] text-fg-dim">
          <span>{granted}/{TOTAL_PERMS} perms</span>
          <span>·</span>
          <span>{role.members.length} member{role.members.length === 1 ? "" : "s"}</span>
        </div>
      </div>
      <span className={`font-mono text-[11px] ${active ? "text-fg" : "text-fg-dim group-hover:text-fg-muted"}`}>→</span>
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
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-[15px] font-semibold tracking-tight">{role.name}</h3>
            {role.builtIn ? (
              <span className="rounded-full border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
                built-in
              </span>
            ) : (
              <span className="rounded-full border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-green">
                custom
              </span>
            )}
            {locked && (
              <span className="rounded-full border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-dim">
                locked
              </span>
            )}
            {dirty && (
              <span className="rounded-full border border-amber/40 bg-amber/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
                unsaved
              </span>
            )}
          </div>
          <div className="mt-1 text-[12px] leading-snug text-fg-muted">{role.description}</div>
          <div className="mt-2 flex items-center gap-3 font-mono text-[10px] text-fg-dim">
            <span><span className="text-fg">{granted}</span> / {TOTAL_PERMS} permissions granted</span>
            <span>·</span>
            <span>id: <span className="text-fg-muted">role_{role.id}</span></span>
          </div>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <button
            onClick={onDiscard}
            disabled={!dirty}
            className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] font-medium text-fg-muted hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Discard
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] font-medium hover:bg-surface-2">
            Clone
          </button>
          {!role.builtIn && (
            <button className="rounded-md border border-red/40 bg-red/[0.06] px-2.5 py-1.5 text-[11px] font-medium text-red hover:bg-red/15">
              Delete
            </button>
          )}
          <button
            onClick={onSave}
            disabled={!dirty || locked}
            className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[11px] font-semibold text-canvas hover:bg-fg/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Save changes
          </button>
        </div>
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
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Permissions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            {locked
              ? "Owner role grants every permission. Locked — can't be edited."
              : "Toggle individual permissions or whole categories."}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:bg-surface-2">
            Expand all
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:bg-surface-2">
            Collapse all
          </button>
        </div>
      </div>
      <div className="flex flex-col">
        {CATEGORIES.map((cat) => {
          const grantedInCat = cat.perms.filter((p) => granted.has(p.id)).length;
          const total = cat.perms.length;
          const open = openCategories[cat.id] ?? true;
          const state: "all" | "none" | "partial" =
            grantedInCat === 0 ? "none" : grantedInCat === total ? "all" : "partial";
          return (
            <div key={cat.id} className="border-t border-line first:border-t-0">
              <div className="flex items-center gap-3 px-5 py-3 hover:bg-surface-2">
                <button
                  onClick={() => onCollapse(cat.id)}
                  aria-label={open ? "Collapse" : "Expand"}
                  className="grid size-5 place-items-center rounded border border-line bg-surface-2 font-mono text-[10px] text-fg-muted hover:bg-line"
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
                    <span className="text-[13px] font-medium text-fg">{cat.label}</span>
                    <span className="font-mono text-[10px] text-fg-dim">{cat.id}</span>
                  </div>
                  <div className="text-[11px] text-fg-muted">{cat.blurb}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`font-mono text-[11px] ${
                    state === "all" ? "text-green" :
                    state === "partial" ? "text-amber" :
                    "text-fg-dim"
                  }`}>
                    {grantedInCat} of {total} granted
                  </span>
                  <ProgressTrack pct={(grantedInCat / total) * 100} state={state} />
                </div>
              </div>
              {open && (
                <div className="bg-surface-2/40 px-5 py-1">
                  {cat.perms.map((p) => (
                    <PermissionRow
                      key={p.id}
                      perm={p}
                      checked={granted.has(p.id)}
                      locked={locked}
                      onToggle={() => onToggle(p.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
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
      ? "border-green/40 bg-green/[0.12] text-green hover:bg-green/[0.18]" :
    state === "partial"
      ? "border-amber/40 bg-amber/[0.12] text-amber hover:bg-amber/[0.18]" :
    "border-line-strong bg-surface text-fg-dim hover:bg-surface-2";

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        if (!locked) onClick();
      }}
      className={`grid size-4 place-items-center rounded border font-mono text-[10px] transition ${cls}`}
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

function ProgressTrack({ pct, state }: { pct: number; state: "all" | "none" | "partial" }) {
  const color =
    state === "all" ? "bg-green" :
    state === "partial" ? "bg-amber" :
    "bg-fg-dim";
  return (
    <span className="block h-1 w-16 overflow-hidden rounded-full bg-surface-2">
      <span className={`block h-full ${color}`} style={{ width: `${pct}%` }} />
    </span>
  );
}

function PermissionRow({
  perm,
  checked,
  locked,
  onToggle,
}: {
  perm: Permission;
  checked: boolean;
  locked: boolean;
  onToggle: () => void;
}) {
  return (
    <label
      className={`grid grid-cols-[20px_240px_1fr_80px] items-center gap-3 border-t border-line py-2 first:border-t-0 ${
        locked ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:bg-surface-2"
      }`}
    >
      <span
        className={`grid size-4 place-items-center rounded border ${
          checked
            ? perm.destructive
              ? "border-red/40 bg-red/[0.14] text-red"
              : "border-green/40 bg-green/[0.14] text-green"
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
      <code className={`truncate font-mono text-[12px] ${perm.destructive ? "text-red/90" : "text-fg"}`}>
        {perm.label}
      </code>
      <span className="text-[11px] leading-snug text-fg-muted">{perm.description}</span>
      <span className="text-right">
        {perm.destructive ? (
          <span className="rounded border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red/80">
            destructive
          </span>
        ) : (
          <span className="font-mono text-[10px] text-fg-dim">—</span>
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
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[13px] font-medium">What can this role do?</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Test an action against the current permission set without saving.
          </div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">simulator</span>
      </div>
      <div className="flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 focus-within:border-fg-muted">
        <span className="font-mono text-[11px] text-fg-dim">$</span>
        <input
          value={action}
          onChange={(e) => setAction(e.target.value)}
          placeholder="keys.create on production-api"
          className="w-full bg-transparent font-mono text-[12px] text-fg outline-none placeholder:text-fg-dim"
        />
        <span
          className={`font-mono text-[11px] ${
            result.ok ? "text-green" : "text-red"
          }`}
        >
          {result.ok ? "✓ allowed" : "✗ denied"}
        </span>
      </div>
      <div className={`mt-2 rounded-md border px-3 py-2 font-mono text-[11px] ${
        result.ok
          ? "border-green/30 bg-green/[0.04] text-green"
          : "border-red/30 bg-red/[0.04] text-red/90"
      }`}>
        {result.ok ? "✓ allowed · " : "✗ denied · "}
        <span className={result.ok ? "text-fg" : "text-fg-muted"}>{result.reason}</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">try</span>
        {examples.map((e) => (
          <button
            key={e}
            onClick={() => setAction(e)}
            className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:bg-line hover:text-fg"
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
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Members with this role</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            {role.members.length} member{role.members.length === 1 ? "" : "s"} currently hold the {role.name} role.
          </div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] font-medium text-fg-muted hover:bg-surface-2">
          Assign members →
        </button>
      </div>
      {role.members.length === 0 ? (
        <div className="rounded-md border border-dashed border-line-strong bg-surface-2 px-3 py-4 text-center font-mono text-[11px] text-fg-dim">
          No members with this role yet.
        </div>
      ) : (
        <div className="flex flex-col">
          {role.members.map((login) => (
            <div key={login} className="flex items-center gap-3 border-t border-line py-2 first:border-t-0">
              {AVATARS[login] ? (
                <img
                  src={AVATARS[login]}
                  alt={login}
                  className="!size-7 !rounded-full"
                  style={{ width: 28, height: 28 }}
                />
              ) : (
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-amber to-red font-mono text-[10px] font-bold text-canvas">
                  {login.slice(0, 1).toUpperCase()}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[12px] text-fg">@{login}</div>
                <div className="font-mono text-[10px] text-fg-dim">
                  granted role · {role.builtIn ? "built-in" : "custom assignment"}
                </div>
              </div>
              <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-surface-2">
                Change role
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
