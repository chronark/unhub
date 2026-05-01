import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings")({
  component: WorkspaceSettings,
});

const SECTIONS: ReadonlyArray<{ id: string; label: string; group?: string; external?: string; danger?: boolean; sub?: string }> = [
  { id: "general", label: "General", group: "workspace" },
  { id: "members", label: "Members & roles", group: "workspace", sub: "5" },
  { id: "billing", label: "Billing & usage", group: "workspace" },
  { id: "tokens", label: "API tokens", group: "platform", sub: "4" },
  { id: "integrations", label: "Integrations", group: "platform", sub: "8" },
  { id: "domains", label: "Custom domains", group: "platform", sub: "4" },
  { id: "sso", label: "SSO & SAML", group: "security" },
  { id: "ip-allowlists", label: "IP allowlists", group: "security" },
  { id: "webhooks-x", label: "Webhooks", group: "events", external: "/app/webhooks" },
  { id: "drains-x", label: "Log drains", group: "events", external: "/app/drains" },
  { id: "audit-x", label: "Audit log", group: "events", external: "/app/audit" },
  { id: "notifications", label: "Notifications", group: "events" },
  { id: "danger", label: "Danger zone", danger: true },
];

function WorkspaceSettings() {
  return (
    <>
      <Header />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        <Sidebar />
        <div className="flex min-w-0 flex-col gap-10">
          <General />
          <Members />
          <Billing />
          <ApiTokens />
          <Integrations />
          <Domains />
          <Sso />
          <IpAllowlists />
          <Notifications />
          <DangerZone />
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
        <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">📖 Docs</a>
        <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⌘K</a>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Save changes</button>
      </div>
    </section>
  );
}

function Sidebar() {
  const groups: Record<string, typeof SECTIONS[number][]> = {};
  const danger: typeof SECTIONS[number][] = [];
  for (const s of SECTIONS) {
    if (s.danger) { danger.push(s); continue; }
    const g = s.group ?? "other";
    if (!groups[g]) groups[g] = [];
    groups[g].push(s);
  }
  const groupLabel: Record<string, string> = {
    workspace: "Workspace",
    platform: "Platform",
    security: "Security",
    events: "Events & logs",
  };
  return (
    <aside className="lg:sticky lg:top-[120px] lg:self-start">
      <nav className="flex flex-col gap-5 text-[13px]">
        {Object.entries(groups).map(([g, items]) => (
          <div key={g}>
            <div className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg-dim">
              {groupLabel[g] ?? g}
            </div>
            <div className="flex flex-col">
              {items.map((s) => {
                if (s.external) {
                  const target = s.external as "/app/webhooks" | "/app/drains" | "/app/audit";
                  return (
                    <Link
                      key={s.id}
                      to={target}
                      className="group flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-fg-muted hover:bg-surface-2 hover:text-fg"
                    >
                      <span className="truncate">{s.label}</span>
                      <span className="font-mono text-[10px] text-fg-dim group-hover:text-fg-muted">↗</span>
                    </Link>
                  );
                }
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="group flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-fg-muted hover:bg-surface-2 hover:text-fg"
                  >
                    <span className="truncate">{s.label}</span>
                    {s.sub && <span className="font-mono text-[10px] text-fg-dim">{s.sub}</span>}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
        <div>
          <div className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg-dim">Destructive</div>
          {danger.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-red/80 hover:bg-red/[0.06] hover:text-red"
            >
              <span className="truncate">{s.label}</span>
            </a>
          ))}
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

function SectionHead({ id, title, sub, action }: { id: string; title: string; sub: string; action?: React.ReactNode }) {
  return (
    <div id={id} className="-mt-4 scroll-mt-[120px] pt-4">
      <div className="mb-4 flex items-end justify-between border-b border-line pb-3">
        <div>
          <h2 className="text-[18px] font-semibold tracking-tight">{title}</h2>
          <div className="mt-0.5 text-[12px] text-fg-muted">{sub}</div>
        </div>
        {action}
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-3 border-t border-line py-4 first:border-t-0 first:pt-0 lg:grid-cols-[200px_1fr]">
      <div>
        <div className="text-[13px] font-medium text-fg">{label}</div>
        {hint && <div className="mt-0.5 text-[11px] leading-snug text-fg-muted">{hint}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Input({ value, readOnly, mono, suffix, prefix }: { value: string; readOnly?: boolean; mono?: boolean; suffix?: React.ReactNode; prefix?: React.ReactNode }) {
  return (
    <div className={`flex items-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] focus-within:border-fg-muted ${readOnly ? "text-fg-muted" : "text-fg"}`}>
      {prefix && <span className="mr-1.5 select-none font-mono text-[11px] text-fg-dim">{prefix}</span>}
      <input
        readOnly={readOnly}
        defaultValue={value}
        className={`w-full bg-transparent outline-none placeholder:text-fg-dim ${mono ? "font-mono text-[12px]" : ""}`}
      />
      {suffix}
    </div>
  );
}

/* ============================================================ */
/* 1. GENERAL                                                   */
/* ============================================================ */

function General() {
  return (
    <section>
      <SectionHead
        id="general"
        title="General"
        sub="Basics about this workspace. Visible to all members."
      />
      <div className="rounded-xl border border-line bg-surface px-6 py-5">
        <Field label="Workspace name" hint="Shown in the dashboard, emails, and audit logs.">
          <Input value="chronark's-workspace" />
        </Field>
        <Field label="Slug" hint="Used in URLs. Read-only — contact support to change.">
          <Input
            value="chronark"
            readOnly
            mono
            prefix="unkey.com/"
            suffix={<button className="ml-2 rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:bg-line">copy</button>}
          />
        </Field>
        <Field label="Workspace ID" hint="Stable identifier referenced from API + audit events.">
          <Input
            value="ws_8nR2TqWfPa9d"
            readOnly
            mono
            suffix={<button className="ml-2 rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:bg-line">copy</button>}
          />
        </Field>
        <Field label="Description" hint="A short blurb that helps teammates know what this workspace is for.">
          <textarea
            defaultValue="Production Unkey workspace for chronark.com — handles API key issuance, ratelimiting, and identity tracking across our customer-facing APIs."
            className="min-h-[88px] w-full resize-y rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg outline-none placeholder:text-fg-dim focus:border-fg-muted"
          />
        </Field>
        <Field label="Default region" hint="New APIs created in this workspace default here.">
          <select className="w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg outline-none focus:border-fg-muted">
            <option>us-east-1 · iad1 · N. Virginia</option>
            <option>us-west-2 · pdx1 · Oregon</option>
            <option>eu-west-1 · lhr1 · London</option>
            <option>eu-central-1 · fra1 · Frankfurt</option>
            <option>ap-south-1 · bom1 · Mumbai</option>
            <option>ap-southeast-1 · sin1 · Singapore</option>
          </select>
        </Field>
        <Field label="Timezone" hint="Used for scheduled reports, billing periods, and chart axes.">
          <select className="w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg outline-none focus:border-fg-muted">
            <option>Europe/Berlin · CEST (UTC+2)</option>
            <option>UTC</option>
            <option>America/New_York · EDT (UTC−4)</option>
            <option>America/Los_Angeles · PDT (UTC−7)</option>
            <option>Asia/Tokyo · JST (UTC+9)</option>
          </select>
        </Field>
        <Field label="Date format" hint="Affects display only — API responses always use ISO 8601.">
          <div className="flex gap-1.5">
            {["DD MMM YYYY", "YYYY-MM-DD", "MMM D, YYYY", "DD/MM/YY"].map((f, i) => (
              <label key={f} className={`cursor-pointer rounded-md border px-2.5 py-1.5 font-mono text-[11px] ${i === 0 ? "border-fg-muted bg-surface-2 text-fg" : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"}`}>
                <input type="radio" name="dateformat" defaultChecked={i === 0} className="hidden" />
                {f}
              </label>
            ))}
          </div>
        </Field>
        <div className="mt-2 flex items-center justify-end gap-2 border-t border-line pt-4">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg-muted hover:bg-surface-2">Discard</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">Save changes</button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ */
/* 2. MEMBERS                                                   */
/* ============================================================ */

type Member = {
  login: string;
  name: string;
  email: string;
  avatar: string;
  role: "Owner" | "Admin" | "Member" | "Read-only";
  twoFactor: "enabled" | "disabled";
  lastActive: string;
  pending?: boolean;
};

const MEMBERS: Member[] = [
  { login: "chronark", name: "Andreas Thomas", email: "andreas@unkey.com", avatar: "https://avatars.githubusercontent.com/u/18246773?v=4", role: "Owner", twoFactor: "enabled", lastActive: "now" },
  { login: "perkinsjr", name: "James Perkins", email: "james@unkey.com", avatar: "https://avatars.githubusercontent.com/u/45409975?v=4", role: "Admin", twoFactor: "enabled", lastActive: "12m ago" },
  { login: "ogzhanolguncu", name: "Oğuzhan Olguncu", email: "oguzhan@unkey.com", avatar: "https://avatars.githubusercontent.com/u/21091016?v=4", role: "Admin", twoFactor: "enabled", lastActive: "2h ago" },
  { login: "Flo4604", name: "Flo K.", email: "flo@unkey.com", avatar: "https://avatars.githubusercontent.com/u/53355483?v=4", role: "Member", twoFactor: "disabled", lastActive: "yesterday" },
  { login: "imeyer", name: "Ian Meyer", email: "ian@unkey.com", avatar: "https://avatars.githubusercontent.com/u/78000?v=4", role: "Read-only", twoFactor: "disabled", lastActive: "—", pending: true },
];

function Members() {
  return (
    <section>
      <SectionHead
        id="members"
        title="Members & roles"
        sub="5 members across 3 roles. Roles control what each person can do in this workspace."
        action={
          <div className="flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">⤓ Export CSV</button>
            <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">+ Invite member</button>
          </div>
        }
      />
      <div className="mb-3 flex items-center gap-2.5">
        <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          Search members by name, email, or GitHub handle
        </div>
        <select className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:bg-surface-2">
          <option>Any role</option>
          <option>Owner</option>
          <option>Admin</option>
          <option>Member</option>
          <option>Read-only</option>
        </select>
        <select className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:bg-surface-2">
          <option>Any 2FA status</option>
          <option>2FA enabled</option>
          <option>2FA disabled</option>
        </select>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[40px_1fr_120px_110px_110px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span><input type="checkbox" className="size-3.5 rounded border-line-strong" /></span>
          <span>member</span>
          <span>role</span>
          <span>2FA</span>
          <span>last active</span>
          <span />
        </div>
        {MEMBERS.map((m) => (
          <div key={m.login} className="grid grid-cols-[40px_1fr_120px_110px_110px_60px] items-center gap-3 border-t border-line px-4 py-3 text-xs hover:bg-surface-2">
            <input type="checkbox" className="size-3.5 rounded border-line-strong" />
            <div className="flex min-w-0 items-center gap-3">
              <img src={m.avatar} alt={m.login} className="!size-8 !rounded-full !align-middle" style={{ width: 32, height: 32 }} />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-[13px] font-medium text-fg">{m.name}</span>
                  {m.pending && <span className="rounded border border-amber/40 bg-amber/[0.06] px-1.5 py-px font-mono text-[10px] text-amber">pending · 2d</span>}
                </div>
                <div className="flex items-center gap-2 text-[11px] text-fg-muted">
                  <span className="font-mono">@{m.login}</span>
                  <span className="text-fg-dim">·</span>
                  <span className="truncate">{m.email}</span>
                </div>
              </div>
            </div>
            <div>
              <RoleBadge role={m.role} />
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`size-1.5 rounded-full ${m.twoFactor === "enabled" ? "bg-green" : "bg-amber"}`} />
              <span className={`font-mono text-[11px] ${m.twoFactor === "enabled" ? "text-green" : "text-amber"}`}>{m.twoFactor}</span>
            </div>
            <span className="font-mono text-[11px] text-fg-muted">{m.lastActive}</span>
            <div className="flex items-center justify-end gap-1">
              <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-surface-2">Edit</button>
              <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-surface-2" aria-label="More">⋯</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-xl border border-line bg-surface px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[13px] font-medium">Pending invites</h3>
            <span className="font-mono text-[10px] text-fg-dim">2 outstanding</span>
          </div>
          {[
            { email: "ian@unkey.com", role: "Read-only", invitedBy: "chronark", days: "2d ago" },
            { email: "marketing@unkey.com", role: "Member", invitedBy: "perkinsjr", days: "5d ago" },
          ].map((p) => (
            <div key={p.email} className="grid grid-cols-[1fr_90px_60px] items-center gap-3 border-t border-line py-2.5 text-xs first:border-t-0 first:pt-0">
              <div className="min-w-0">
                <div className="truncate font-mono text-[12px] text-fg">{p.email}</div>
                <div className="text-[11px] text-fg-muted">invited by @{p.invitedBy} · {p.days}</div>
              </div>
              <RoleBadge role={p.role as Member["role"]} small />
              <div className="flex items-center justify-end gap-1">
                <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-surface-2">Resend</button>
                <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-surface-2">✕</button>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-line bg-surface px-5 py-4">
          <h3 className="mb-3 text-[13px] font-medium">Role permissions</h3>
          <div className="grid grid-cols-[1fr_60px_60px_60px_60px] gap-2 border-b border-line pb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            <span>capability</span>
            <span className="text-right">Owner</span>
            <span className="text-right">Admin</span>
            <span className="text-right">Member</span>
            <span className="text-right">Read</span>
          </div>
          {[
            { cap: "Manage billing", o: true, a: false, m: false, r: false },
            { cap: "Invite members", o: true, a: true, m: false, r: false },
            { cap: "Create / revoke keys", o: true, a: true, m: true, r: false },
            { cap: "Read keys & logs", o: true, a: true, m: true, r: true },
            { cap: "Configure SSO", o: true, a: false, m: false, r: false },
            { cap: "Delete workspace", o: true, a: false, m: false, r: false },
          ].map((row) => (
            <div key={row.cap} className="grid grid-cols-[1fr_60px_60px_60px_60px] gap-2 border-t border-line py-1.5 text-[11px]">
              <span className="text-fg">{row.cap}</span>
              <Tick on={row.o} />
              <Tick on={row.a} />
              <Tick on={row.m} />
              <Tick on={row.r} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tick({ on }: { on: boolean }) {
  return (
    <span className="text-right font-mono text-[11px]">
      {on ? <span className="text-green">●</span> : <span className="text-fg-dim">—</span>}
    </span>
  );
}

function RoleBadge({ role, small }: { role: Member["role"]; small?: boolean }) {
  const styles: Record<Member["role"], string> = {
    Owner: "border-cyan/30 bg-cyan/[0.06] text-cyan",
    Admin: "border-purple/30 bg-purple/[0.06] text-purple",
    Member: "border-line-strong bg-surface-2 text-fg-muted",
    "Read-only": "border-line-strong bg-surface-2 text-fg-dim",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-px font-mono ${small ? "text-[10px]" : "text-[10px]"} uppercase tracking-wider ${styles[role]}`}>
      {role}
    </span>
  );
}

/* ============================================================ */
/* 3. BILLING                                                   */
/* ============================================================ */

function Billing() {
  return (
    <section>
      <SectionHead
        id="billing"
        title="Billing & usage"
        sub="Pro plan · billed monthly · period ends May 22, 2026"
        action={
          <div className="flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">View invoices</button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">Manage billing</button>
          </div>
        }
      />

      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line bg-gradient-to-r from-cyan/[0.04] to-transparent px-5 py-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Current plan</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-[22px] font-semibold tracking-tight">Pro</span>
                <span className="font-mono text-[11px] text-fg-muted">$79 / month</span>
                <span className="rounded-full border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">active</span>
              </div>
              <div className="mt-1 text-[11px] text-fg-muted">Renews May 22, 2026 · auto-renew enabled</div>
            </div>
            <div className="text-right">
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Period spend</div>
              <div className="mono-num mt-1 text-[22px] font-semibold tracking-tight">$483.21</div>
              <div className="font-mono text-[11px] text-fg-muted">est. period end · <span className="text-fg">$612</span></div>
            </div>
          </div>
          <div className="px-5 py-4">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Quotas</div>
            <Quota label="Verifications" used="11.7M" total="15M" pct={78} tone="amber" />
            <Quota label="Identities" used="8,247" total="20,000" pct={42} />
            <Quota label="KV ops" used="4.1M" total="12M" pct={34} />
            <Quota label="Log retention" used="42 GB" total="100 GB" pct={42} />
          </div>
        </div>

        <div className="rounded-xl border border-line bg-surface px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[13px] font-medium">Spend breakdown · MTD</h3>
            <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">CSV ↓</a>
          </div>
          <div className="flex flex-col">
            {[
              { l: "Plan base · Pro", v: "$79.00", n: "fixed" },
              { l: "Verifications overage", v: "$284.40", n: "1.42M × $0.20 / 1k" },
              { l: "KV ops", v: "$72.81", n: "8.4M × $0.0086 / 1k" },
              { l: "Log retention · 90d", v: "$32.00", n: "+10GB beyond plan" },
              { l: "Premium support", v: "$15.00", n: "monthly" },
            ].map((r, i) => (
              <div key={i} className="grid grid-cols-[1fr_auto] items-baseline gap-2 border-t border-line py-2 first:border-t-0 first:pt-0">
                <div>
                  <div className="text-[12px] text-fg">{r.l}</div>
                  <div className="font-mono text-[10px] text-fg-dim">{r.n}</div>
                </div>
                <span className="mono-num text-[13px] font-medium text-fg">{r.v}</span>
              </div>
            ))}
            <div className="grid grid-cols-[1fr_auto] items-baseline gap-2 border-t border-line-strong pt-2.5 font-mono text-[11px]">
              <span className="text-fg-muted uppercase tracking-wider">Total · MTD</span>
              <span className="mono-num text-[16px] font-semibold text-fg">$483.21</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-xl border border-line bg-surface px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[13px] font-medium">Payment method</h3>
            <button className="font-mono text-[10px] text-fg-muted hover:text-fg">Update →</button>
          </div>
          <div className="flex items-center gap-3 rounded-md border border-line bg-surface-2 px-3 py-3">
            <span className="grid h-8 w-12 place-items-center rounded-md bg-gradient-to-br from-blue to-purple font-mono text-[10px] font-bold uppercase tracking-wider text-white">visa</span>
            <div className="min-w-0">
              <div className="font-mono text-[12px] text-fg">•••• •••• •••• 4242</div>
              <div className="font-mono text-[10px] text-fg-muted">expires 09/27 · Andreas Thomas</div>
            </div>
            <span className="ml-auto font-mono text-[10px] text-green">default</span>
          </div>
          <div className="mt-2 text-[11px] text-fg-muted">
            Billing email: <span className="font-mono text-fg">billing@unkey.com</span> ·
            VAT-ID <span className="font-mono text-fg">DE329872834</span>
          </div>
          <button className="mt-3 w-full rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg-muted hover:bg-surface-2">+ Add backup card</button>
        </div>

        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <h3 className="text-[13px] font-medium">Recent invoices</h3>
            <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">All →</a>
          </div>
          <div className="grid grid-cols-[110px_1fr_80px_70px_40px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            <span>date</span><span>invoice</span><span className="text-right">amount</span><span className="text-right">status</span><span />
          </div>
          {[
            { date: "Apr 22, 2026", id: "INV-2026-0422", amount: "$612.04", status: "due", tone: "text-amber" },
            { date: "Mar 22, 2026", id: "INV-2026-0322", amount: "$498.71", status: "paid", tone: "text-green" },
            { date: "Feb 22, 2026", id: "INV-2026-0222", amount: "$521.22", status: "paid", tone: "text-green" },
            { date: "Jan 22, 2026", id: "INV-2026-0122", amount: "$402.18", status: "paid", tone: "text-green" },
            { date: "Dec 22, 2025", id: "INV-2025-1222", amount: "$381.94", status: "paid", tone: "text-green" },
          ].map((inv) => (
            <div key={inv.id} className="grid grid-cols-[110px_1fr_80px_70px_40px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2">
              <span className="font-mono text-[11px] text-fg-muted">{inv.date}</span>
              <span className="font-mono text-[11px] text-fg">{inv.id}</span>
              <span className="mono-num text-right text-[12px] text-fg">{inv.amount}</span>
              <span className={`text-right font-mono text-[10px] uppercase tracking-wider ${inv.tone}`}>{inv.status}</span>
              <a href="#" className="text-right font-mono text-[10px] text-fg-muted hover:text-fg">↓</a>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-cyan/20 bg-gradient-to-br from-cyan/[0.04] to-transparent px-5 py-5">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-[13px] font-medium">Outgrowing Pro?</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">Talk to sales for higher limits, dedicated regions, and custom contracts.</div>
          </div>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5 text-[12px] font-medium text-cyan hover:bg-cyan/15">Talk to sales →</button>
        </div>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line lg:grid-cols-3">
          {[
            { name: "Free", price: "$0", you: false, feats: ["10k verifications/mo", "1k identities", "30d log retention", "1 member", "Community support"] },
            { name: "Pro", price: "$79", you: true, feats: ["15M verifications/mo", "20k identities", "90d log retention", "Unlimited members", "Email support · 24h SLA", "SSO & SAML"] },
            { name: "Enterprise", price: "Custom", you: false, feats: ["Custom quotas", "Dedicated regions", "Unlimited retention", "SSO + SCIM + audit export", "99.99% SLA · 1h response", "BAA / DPA / SOC 2"] },
          ].map((p) => (
            <div key={p.name} className="bg-surface px-4 py-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium">{p.name}</span>
                {p.you && <span className="rounded-full border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">your plan</span>}
              </div>
              <div className="mt-1 mono-num text-[20px] font-semibold tracking-tight">{p.price}<span className="ml-1 text-[11px] font-normal text-fg-muted">{p.price !== "Custom" ? "/mo" : ""}</span></div>
              <ul className="mt-3 space-y-1.5 text-[11px] text-fg-muted">
                {p.feats.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-fg-muted" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quota({ label, used, total, pct, tone }: { label: string; used: string; total: string; pct: number; tone?: "amber" }) {
  const barColor = tone === "amber" ? "bg-amber" : pct > 80 ? "bg-amber" : "bg-fg-muted";
  return (
    <div className="border-t border-line py-2 first:border-t-0 first:pt-0">
      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-[12px] text-fg">{label}</span>
        <span className="font-mono text-[11px] text-fg-muted">
          <span className={tone === "amber" ? "text-amber" : "text-fg"}>{used}</span> <span className="text-fg-dim">/ {total}</span>
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded bg-surface-2"><span className={`block h-full ${barColor}`} style={{ width: `${pct}%` }} /></div>
      <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-fg-dim">
        <span>22 days into period</span>
        <span className={tone === "amber" ? "text-amber" : ""}>{pct}%</span>
      </div>
    </div>
  );
}

/* ============================================================ */
/* 4. API TOKENS                                                */
/* ============================================================ */

type Token = {
  name: string;
  prefix: string;
  permissions: string[];
  lastUsed: string;
  expires: string;
  status: "active" | "expiring" | "revoked";
  by: string;
};

const TOKENS: Token[] = [
  { name: "ci-key-issuer", prefix: "uk_root_3xQv9Lp", permissions: ["keys.create", "keys.read", "apis.read"], lastUsed: "12s ago", expires: "Jul 14, 2026", status: "active", by: "chronark" },
  { name: "tf-managed-prod", prefix: "uk_root_8nR2Tq", permissions: ["keys.*", "apis.*", "identities.*", "ratelimits.*"], lastUsed: "4m ago", expires: "Aug 02, 2026", status: "active", by: "perkinsjr" },
  { name: "audit-exporter", prefix: "uk_root_4mKfJa", permissions: ["audit.read", "logs.read"], lastUsed: "1h ago", expires: "May 12, 2026", status: "expiring", by: "ogzhanolguncu" },
  { name: "old-zapier-bot", prefix: "uk_root_old_2p", permissions: ["keys.read"], lastUsed: "9d ago", expires: "—", status: "revoked", by: "chronark" },
];

function ApiTokens() {
  return (
    <section>
      <SectionHead
        id="tokens"
        title="API tokens"
        sub="Root keys for the Unkey management API. Treat them like secrets — they grant workspace-scoped access."
        action={
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">+ Create token</button>
        }
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_1fr_120px_120px_90px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>name · prefix</span>
          <span>permissions</span>
          <span>last used</span>
          <span>expires</span>
          <span className="text-right">status</span>
        </div>
        {TOKENS.map((t) => (
          <div key={t.prefix} className="grid grid-cols-[1fr_1fr_120px_120px_90px] items-center gap-3 border-t border-line px-4 py-3 text-xs hover:bg-surface-2">
            <div className="min-w-0">
              <div className={`text-[13px] font-medium ${t.status === "revoked" ? "text-fg-dim line-through" : "text-fg"}`}>{t.name}</div>
              <div className="mt-0.5 flex items-center gap-2">
                <code className={`truncate font-mono text-[11px] ${t.status === "revoked" ? "text-fg-dim line-through" : "text-fg-muted"}`}>{t.prefix}…</code>
                <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:bg-surface-2">copy</button>
              </div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-dim">created by @{t.by}</div>
            </div>
            <div className="flex flex-wrap gap-1">
              {t.permissions.map((p) => (
                <code key={p} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{p}</code>
              ))}
            </div>
            <span className="font-mono text-[11px] text-fg-muted">{t.lastUsed}</span>
            <span className={`font-mono text-[11px] ${t.status === "expiring" ? "text-amber" : t.status === "revoked" ? "text-fg-dim" : "text-fg-muted"}`}>
              {t.expires}{t.status === "expiring" && <span className="ml-1">⚠</span>}
            </span>
            <span className="flex items-center justify-end gap-1.5">
              <span className={`size-1.5 rounded-full ${t.status === "active" ? "bg-green" : t.status === "expiring" ? "bg-amber" : "bg-fg-dim"}`} />
              <span className={`font-mono text-[10px] uppercase tracking-wider ${t.status === "active" ? "text-green" : t.status === "expiring" ? "text-amber" : "text-fg-dim"}`}>
                {t.status}
              </span>
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-amber/20 bg-amber/[0.03] px-5 py-4 text-[12px]">
        <div className="mb-2 flex items-center gap-2 font-medium text-amber">
          <span>⚠</span> Token best practices
        </div>
        <ul className="grid list-inside list-disc gap-1 text-fg-muted lg:grid-cols-2">
          <li>Rotate tokens at least every <strong className="text-fg">90 days</strong>.</li>
          <li>Scope each token to the minimum permissions it needs.</li>
          <li>Store secrets in a vault — never commit them to git.</li>
          <li>Set explicit expirations rather than "no expiry".</li>
          <li>Use separate tokens per environment (CI, prod, staging).</li>
          <li>Revoke immediately after a member offboards.</li>
        </ul>
      </div>
    </section>
  );
}

/* ============================================================ */
/* 5. INTEGRATIONS                                              */
/* ============================================================ */

type Integration = {
  name: string;
  initial: string;
  color: string;
  desc: string;
  status: "connected" | "failing" | "disconnected" | "internal";
  detail: string;
};

const INTEGRATIONS: Integration[] = [
  { name: "Slack", initial: "S", color: "from-purple to-fg", desc: "Pipe key alerts, leak detection, and ratelimit spikes into a channel.", status: "connected", detail: "→ #unkey-alerts · 142 msgs/wk" },
  { name: "GitHub", initial: "G", color: "from-fg to-fg-muted", desc: "Auto-revoke keys leaked in public commits via secret-scanning.", status: "connected", detail: "unkey-org · 3 repos" },
  { name: "Linear", initial: "L", color: "from-blue to-purple", desc: "Open issues from incidents and deliverability failures.", status: "connected", detail: "team UNK · 14 issues" },
  { name: "Datadog", initial: "D", color: "from-purple to-blue", desc: "Stream metrics + custom dashboards for verifications and ratelimits.", status: "failing", detail: "API key invalid · 2h ago" },
  { name: "PagerDuty", initial: "P", color: "from-green to-cyan", desc: "On-call escalation for SEV-1 leak detection events.", status: "disconnected", detail: "Recommended for Pro+" },
  { name: "Webhooks", initial: "W", color: "from-cyan to-blue", desc: "Generic HTTP hooks for any event in your workspace.", status: "internal", detail: "7 endpoints active" },
  { name: "Zapier", initial: "Z", color: "from-amber to-red", desc: "5,000+ apps · trigger workflows from key + identity events.", status: "disconnected", detail: "Not connected" },
  { name: "Vercel", initial: "V", color: "from-fg to-fg-muted", desc: "Auto-issue keys on deployment, sync env vars per environment.", status: "disconnected", detail: "Not connected" },
];

function Integrations() {
  return (
    <section>
      <SectionHead
        id="integrations"
        title="Integrations"
        sub="3 connected · 1 failing · 4 available · last sync 2 minutes ago"
        action={<button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">Browse marketplace →</button>}
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {INTEGRATIONS.map((i) => {
          const statusCls =
            i.status === "connected" ? "text-green" :
            i.status === "failing" ? "text-amber" :
            i.status === "internal" ? "text-cyan" :
            "text-fg-dim";
          const statusDot =
            i.status === "connected" ? "bg-green" :
            i.status === "failing" ? "bg-amber" :
            i.status === "internal" ? "bg-cyan" :
            "bg-fg-dim";
          const cta = i.status === "connected" || i.status === "failing" ? "Configure" : i.status === "internal" ? "Manage" : "Connect";
          return (
            <div key={i.name} className="flex flex-col rounded-xl border border-line bg-surface p-4 hover:bg-surface-2">
              <div className="mb-3 flex items-start justify-between">
                <div className={`grid size-10 place-items-center rounded-md bg-gradient-to-br ${i.color} font-mono text-[15px] font-bold text-canvas`}>
                  {i.initial}
                </div>
                <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
                  <span className={`size-1.5 rounded-full ${statusDot}`} />
                  {i.status === "internal" ? "built-in" : i.status}
                </span>
              </div>
              <div className="text-[13px] font-medium text-fg">{i.name}</div>
              <div className="mt-1 line-clamp-2 text-[11px] leading-snug text-fg-muted">{i.desc}</div>
              <div className="mt-2 font-mono text-[10px] text-fg-dim">{i.detail}</div>
              <div className="mt-3 flex justify-end">
                {i.name === "Webhooks" ? (
                  <Link to="/app/webhooks" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] font-medium hover:bg-line">{cta} →</Link>
                ) : (
                  <button className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${i.status === "disconnected" ? "border-fg-muted bg-surface text-fg hover:bg-surface-2" : "border-line-strong bg-surface text-fg-muted hover:bg-line"}`}>
                    {cta} {i.status === "disconnected" ? "→" : ""}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================ */
/* 6. DOMAINS                                                   */
/* ============================================================ */

type Domain = {
  host: string;
  type: "apex" | "subdomain" | "wildcard";
  primary?: boolean;
  status: "verified" | "unverified";
  cert?: { issuer: string; expires: string };
  records?: { kind: string; name: string; value: string }[];
};

const DOMAINS: Domain[] = [
  { host: "api.unkey.com", type: "subdomain", status: "verified", cert: { issuer: "Let's Encrypt R3", expires: "Jul 12, 2026" } },
  { host: "app.unkey.com", type: "subdomain", primary: true, status: "verified", cert: { issuer: "Let's Encrypt R3", expires: "Jul 12, 2026" } },
  { host: "preview-*.unkey.app", type: "wildcard", status: "verified", cert: { issuer: "Let's Encrypt R3", expires: "Aug 04, 2026" } },
  {
    host: "staging.fireworks-ai.com",
    type: "subdomain",
    status: "unverified",
    records: [
      { kind: "CNAME", name: "staging.fireworks-ai.com", value: "edge.unkey.app" },
      { kind: "TXT", name: "_unkey-verify.staging.fireworks-ai.com", value: "verify=8nR2TqWfPa9d" },
    ],
  },
];

function Domains() {
  return (
    <section>
      <SectionHead
        id="domains"
        title="Custom domains"
        sub="Bring your own hostname for the dashboard, the management API, or per-tenant subdomains."
        action={<button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">+ Add domain</button>}
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_120px_180px_100px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>domain</span>
          <span>type</span>
          <span>SSL certificate</span>
          <span>status</span>
          <span />
        </div>
        {DOMAINS.map((d) => (
          <div key={d.host} className="border-t border-line">
            <div className="grid grid-cols-[1fr_120px_180px_100px_60px] items-center gap-3 px-4 py-3 text-xs hover:bg-surface-2">
              <div className="flex items-center gap-2">
                <code className="font-mono text-[12px] text-fg">{d.host}</code>
                {d.primary && <span className="rounded-full border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">primary</span>}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{d.type}</span>
              {d.cert ? (
                <div className="font-mono text-[10px] text-fg-muted">
                  <div className="text-fg">{d.cert.issuer}</div>
                  <div className="text-fg-dim">expires {d.cert.expires}</div>
                </div>
              ) : (
                <span className="font-mono text-[10px] text-fg-dim">awaiting verification</span>
              )}
              <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${d.status === "verified" ? "text-green" : "text-amber"}`}>
                <span className={`size-1.5 rounded-full ${d.status === "verified" ? "bg-green" : "bg-amber"}`} />
                {d.status}
              </span>
              <div className="flex items-center justify-end gap-1">
                <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-surface-2">⋯</button>
              </div>
            </div>
            {d.status === "unverified" && d.records && (
              <div className="border-t border-amber/20 bg-amber/[0.03] px-4 py-3">
                <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-amber">
                  <span>⚠ DNS records required</span>
                  <span className="text-fg-dim">·</span>
                  <span className="text-fg-muted">Add the following at your DNS provider, then click verify.</span>
                </div>
                <div className="overflow-hidden rounded-md border border-line">
                  <div className="grid grid-cols-[80px_1fr_1.4fr_60px] gap-3 bg-surface-2 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
                    <span>type</span><span>name</span><span>value</span><span />
                  </div>
                  {d.records.map((r) => (
                    <div key={r.name} className="grid grid-cols-[80px_1fr_1.4fr_60px] items-center gap-3 border-t border-line px-3 py-2 font-mono text-[11px]">
                      <span className="text-amber">{r.kind}</span>
                      <code className="truncate text-fg">{r.name}</code>
                      <code className="truncate text-fg-muted">{r.value}</code>
                      <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-line">copy</button>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-2.5 py-1 text-[11px] font-medium text-amber hover:bg-amber/15">Verify now</button>
                  <span className="font-mono text-[10px] text-fg-dim">last attempt 12 min ago</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================ */
/* 7. SSO & SAML                                                */
/* ============================================================ */

function Sso() {
  return (
    <section>
      <SectionHead
        id="sso"
        title="SSO & SAML"
        sub="Configured · enforced for unkey.com — last login via Okta 12 minutes ago"
        action={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-green/30 bg-green/[0.06] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-green">
            <span className="size-1.5 rounded-full bg-green" />
            configured
          </span>
        }
      />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <div className="rounded-xl border border-line bg-surface px-6 py-5">
          <Field label="Identity provider" hint="The IdP your members authenticate against.">
            <div className="flex items-center gap-3 rounded-md border border-line bg-surface-2 px-3 py-2.5">
              <span className="grid size-8 place-items-center rounded-md bg-gradient-to-br from-blue to-cyan font-mono text-[13px] font-bold text-canvas">O</span>
              <div className="min-w-0">
                <div className="text-[13px] font-medium">Okta · SAML 2.0</div>
                <div className="font-mono text-[10px] text-fg-muted">unkey.okta.com · connection sso_3xQv9LpZ8nFx</div>
              </div>
              <button className="ml-auto rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:bg-line">Replace</button>
            </div>
          </Field>
          <Field label="Email domain" hint="Logins from this domain are forced through SSO.">
            <Input value="unkey.com" mono prefix="@" />
          </Field>
          <Field label="Force SSO" hint="When enabled, password login is rejected for matching domains.">
            <Toggle on label="Required for all members on unkey.com" />
          </Field>
          <Field label="SCIM provisioning" hint="Auto-provision and de-provision members from your IdP.">
            <Toggle on label="Enabled · scim.unkey.com/v2" />
          </Field>
          <Field label="Default role" hint="Role assigned to new members signing in for the first time via SSO.">
            <select className="w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg outline-none focus:border-fg-muted">
              <option>Member</option>
              <option>Admin</option>
              <option>Read-only</option>
            </select>
          </Field>
          <Field label="JIT group mapping" hint="Map IdP groups → Unkey roles automatically.">
            <div className="flex flex-col gap-1.5">
              {[
                ["unkey-admins", "Admin"],
                ["unkey-engineering", "Member"],
                ["unkey-finance", "Read-only"],
              ].map(([g, r]) => (
                <div key={g} className="grid grid-cols-[1fr_auto_120px_60px] items-center gap-2 rounded-md border border-line bg-surface-2 px-2.5 py-1.5">
                  <code className="truncate font-mono text-[11px] text-fg">{g}</code>
                  <span className="font-mono text-[10px] text-fg-dim">→</span>
                  <RoleBadge role={r as Member["role"]} />
                  <button className="text-right font-mono text-[10px] text-fg-muted hover:text-red">✕</button>
                </div>
              ))}
              <button className="mt-1 self-start rounded border border-dashed border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:bg-surface-2">+ Add mapping</button>
            </div>
          </Field>
        </div>
        <aside className="flex flex-col gap-4">
          <div className="rounded-xl border border-line bg-surface px-5 py-4">
            <h4 className="mb-3 text-[12px] font-semibold">SP metadata</h4>
            <div className="text-[11px] text-fg-muted">Configure these endpoints in your IdP.</div>
            <div className="mt-3 space-y-2 text-[11px]">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">metadata URL</div>
                <code className="mt-0.5 block break-all rounded border border-line bg-surface-2 px-2 py-1.5 font-mono text-[10px] text-fg">https://unkey.com/sso/saml/ws_8nR2TqWfPa9d/metadata</code>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">ACS URL</div>
                <code className="mt-0.5 block break-all rounded border border-line bg-surface-2 px-2 py-1.5 font-mono text-[10px] text-fg">https://unkey.com/sso/saml/acs</code>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">audience / entity ID</div>
                <code className="mt-0.5 block break-all rounded border border-line bg-surface-2 px-2 py-1.5 font-mono text-[10px] text-fg">urn:unkey:ws:8nR2TqWfPa9d</code>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-surface px-5 py-4">
            <h4 className="mb-3 text-[12px] font-semibold">IdP certificate</h4>
            <div className="font-mono text-[10px] text-fg-muted">SHA-256 fingerprint</div>
            <code className="mt-1 block break-all rounded border border-line bg-surface-2 px-2 py-1.5 font-mono text-[10px] text-fg">
              4F:8A:2C:D9:1B:7E:54:F2:6A:0E:3C:B8:90:11:DA:78:6F:42:A1:0C:9D:5E:33:7B:24:88:CE:F1:50:9A:42:D7
            </code>
            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-fg-muted">
              <span>expires Mar 14, 2027</span>
              <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-fg-muted hover:bg-line">re-upload</button>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-surface px-5 py-4">
            <h4 className="mb-2 text-[12px] font-semibold">Recent SSO logins</h4>
            {[
              ["chronark", "12m ago", "iad1"],
              ["perkinsjr", "1h ago", "iad1"],
              ["ogzhanolguncu", "2h ago", "lhr1"],
              ["Flo4604", "yesterday", "fra1"],
            ].map(([u, t, r]) => (
              <div key={u} className="flex items-center justify-between border-t border-line py-1.5 font-mono text-[11px] first:border-t-0 first:pt-0">
                <span className="text-fg">@{u}</span>
                <span className="text-fg-muted">{t}</span>
                <span className="text-fg-dim">{r}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

function Toggle({ on, label }: { on?: boolean; label?: string }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3">
      <span className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition ${on ? "border-green/30 bg-green/[0.18]" : "border-line-strong bg-surface-2"}`}>
        <span className={`absolute top-0.5 size-3.5 rounded-full transition ${on ? "left-[18px] bg-green" : "left-0.5 bg-fg-dim"}`} />
      </span>
      {label && <span className="text-[12px] text-fg-muted">{label}</span>}
    </label>
  );
}

/* ============================================================ */
/* 8. IP ALLOWLISTS                                             */
/* ============================================================ */

const DASH_CIDRS = [
  { cidr: "203.0.113.0/24", label: "Berlin office", by: "chronark", at: "Mar 02, 2026" },
  { cidr: "198.51.100.42/32", label: "Wireguard VPN · gateway", by: "perkinsjr", at: "Mar 14, 2026" },
  { cidr: "147.182.231.0/28", label: "On-call homelab · iad", by: "chronark", at: "Apr 02, 2026" },
];
const MGMT_CIDRS = [
  { cidr: "10.42.0.0/16", label: "Production VPC · iad1", by: "perkinsjr", at: "Feb 11, 2026" },
  { cidr: "10.43.0.0/16", label: "Production VPC · lhr1", by: "perkinsjr", at: "Feb 11, 2026" },
  { cidr: "203.0.113.7/32", label: "CI runners (GitHub)", by: "chronark", at: "Mar 22, 2026" },
];

function IpAllowlists() {
  return (
    <section>
      <SectionHead
        id="ip-allowlists"
        title="IP allowlists"
        sub="Restrict dashboard sign-in and management API requests to known networks."
      />
      <div className="mb-3 flex items-center gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["Dashboard access", "3", true], ["Management API", "3"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-3 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}
            <span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
        <span className="ml-auto pr-2 text-[11px] text-fg-muted">
          <Toggle on label="Enforce on next request" />
        </span>
      </div>
      <CidrTable title="Dashboard access" hint="Members signing in from outside these ranges are challenged with step-up auth." rows={DASH_CIDRS} />
      <div className="h-4" />
      <CidrTable title="Management API access" hint="Stricter — requests outside these ranges are rejected with 403." rows={MGMT_CIDRS} dense />
      <div className="mt-3 flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-3">
        <input
          placeholder="0.0.0.0/0"
          className="w-44 rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[12px] text-fg outline-none focus:border-fg-muted"
        />
        <input
          placeholder="Description (e.g. office, VPN, CI runner)"
          className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg outline-none focus:border-fg-muted"
        />
        <select className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted">
          <option>Apply to: Dashboard</option>
          <option>Apply to: Management API</option>
          <option>Apply to: Both</option>
        </select>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">+ Add CIDR</button>
      </div>
    </section>
  );
}

function CidrTable({ title, hint, rows, dense }: { title: string; hint: string; rows: typeof DASH_CIDRS; dense?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">{title}</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">{hint}</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">{rows.length} CIDR{rows.length === 1 ? "" : "s"}</span>
      </div>
      <div className="grid grid-cols-[180px_1fr_120px_120px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>cidr</span>
        <span>label</span>
        <span>added by</span>
        <span>added</span>
        <span />
      </div>
      {rows.map((r) => (
        <div key={r.cidr} className={`grid grid-cols-[180px_1fr_120px_120px_60px] items-center gap-3 border-t border-line px-4 ${dense ? "py-2" : "py-2.5"} text-xs hover:bg-surface-2`}>
          <code className="font-mono text-[12px] text-fg">{r.cidr}</code>
          <span className="truncate text-fg-muted">{r.label}</span>
          <span className="font-mono text-[11px] text-fg-muted">@{r.by}</span>
          <span className="font-mono text-[11px] text-fg-dim">{r.at}</span>
          <div className="flex items-center justify-end gap-1">
            <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-surface-2">Edit</button>
            <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-surface-2">✕</button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ============================================================ */
/* 9. NOTIFICATIONS                                             */
/* ============================================================ */

const NOTIF_EVENTS: { id: string; label: string; desc: string; defaults: { email: boolean; slack: boolean; webhook: boolean } }[] = [
  { id: "leak", label: "Leaked key detected", desc: "Public secret-scan or HIBP match — auto-revokes and pages.", defaults: { email: true, slack: true, webhook: true } },
  { id: "ratespike", label: "Ratelimit spike", desc: "Identity exceeds 95% of its ratelimit budget for 5+ minutes.", defaults: { email: true, slack: true, webhook: false } },
  { id: "deployfail", label: "Deploy failed", desc: "Gateway rule deploy or rotation pipeline returned non-zero.", defaults: { email: true, slack: false, webhook: false } },
  { id: "billing80", label: "Billing alert · 80% quota", desc: "Verifications quota reaches 80% of plan limit.", defaults: { email: true, slack: false, webhook: false } },
  { id: "billing100", label: "Billing alert · 100% quota / overage", desc: "Quota exhausted — overage rate kicks in.", defaults: { email: true, slack: true, webhook: true } },
  { id: "invite", label: "Member invited or joined", desc: "Audit-friendly notice when membership changes.", defaults: { email: true, slack: false, webhook: false } },
  { id: "audit", label: "Audit anomaly", desc: "Unusual login geo, brand-new IP, or access spike.", defaults: { email: true, slack: true, webhook: true } },
  { id: "tokenexp", label: "Root token expiring", desc: "30 / 7 / 1 day before expiry — chase rotation.", defaults: { email: true, slack: false, webhook: false } },
];

function Notifications() {
  return (
    <section>
      <SectionHead
        id="notifications"
        title="Notifications"
        sub="Choose which events page each channel. These are workspace defaults — members can override per account."
      />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChannelCard
          name="Email"
          on
          detail="andreas@unkey.com · plus 4 admins"
          extras={[
            ["Daily summary", "9:00 Europe/Berlin"],
            ["Group similar events", "5 min window"],
          ]}
        />
        <ChannelCard
          name="Slack"
          on
          detail="→ #unkey-alerts · acme-corp.slack.com"
          extras={[
            ["Mention", "@channel for SEV-1"],
            ["Quiet hours", "22:00 → 07:00 weekdays"],
          ]}
        />
        <ChannelCard
          name="Webhook"
          on
          detail="https://api.unkey-internal.com/notifs"
          extras={[
            ["Format", "JSON · structured"],
            ["Retries", "exponential · 5 attempts"],
          ]}
          mono
        />
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_70px_70px_70px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>event</span>
          <span className="text-center">email</span>
          <span className="text-center">slack</span>
          <span className="text-center">webhook</span>
        </div>
        {NOTIF_EVENTS.map((e) => (
          <div key={e.id} className="grid grid-cols-[1fr_70px_70px_70px] items-center gap-3 border-t border-line px-5 py-3 hover:bg-surface-2">
            <div>
              <div className="text-[13px] font-medium text-fg">{e.label}</div>
              <div className="mt-0.5 text-[11px] text-fg-muted">{e.desc}</div>
            </div>
            <div className="text-center"><Check on={e.defaults.email} /></div>
            <div className="text-center"><Check on={e.defaults.slack} /></div>
            <div className="text-center"><Check on={e.defaults.webhook} /></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ChannelCard({ name, on, detail, extras, mono }: { name: string; on?: boolean; detail: string; extras: [string, string][]; mono?: boolean }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <div className="text-[13px] font-medium">{name}</div>
          <div className={`mt-0.5 text-[11px] ${mono ? "font-mono text-[10px]" : ""} truncate text-fg-muted`}>{detail}</div>
        </div>
        <Toggle on={on} />
      </div>
      <div className="flex flex-col gap-1 border-t border-line pt-2 text-[11px]">
        {extras.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between">
            <span className="text-fg-muted">{k}</span>
            <span className="font-mono text-fg">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Check({ on }: { on: boolean }) {
  return (
    <span className={`inline-grid size-4 place-items-center rounded border ${on ? "border-green/40 bg-green/[0.12] text-green" : "border-line-strong bg-surface-2 text-fg-dim"}`}>
      {on ? (
        <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" /></svg>
      ) : null}
    </span>
  );
}

/* ============================================================ */
/* 10. DANGER ZONE                                              */
/* ============================================================ */

function DangerZone() {
  return (
    <section>
      <SectionHead
        id="danger"
        title="Danger zone"
        sub="Irreversible actions. Read carefully — no undo button."
      />
      <div className="overflow-hidden rounded-xl border border-red/30 bg-red/[0.025]">
        <DangerRow
          title="Transfer workspace ownership"
          desc="Hand chronark's-workspace over to another member. You will become an Admin, the new owner gets full control of billing, members, and SSO."
          warn="The current owner cannot reverse this once accepted by the new owner."
          actionLabel="Transfer ownership →"
        />
        <DangerRow
          title="Export all data"
          desc="Generate a downloadable archive of every key, identity, audit event, and webhook delivery in this workspace. Available for 24h."
          warn="Exports include encrypted hashes — never raw key material."
          actionLabel="Request export"
          variant="amber"
        />
        <DangerRow
          title="Pause all keys"
          desc="Immediately halt verification for every active key in chronark's-workspace. Useful for incident response."
          warn="Paused keys return 403 verification:disabled. Customers will see auth failures."
          actionLabel="Pause all keys"
          variant="amber"
        />
        <DangerRow
          title="Delete workspace"
          desc="Permanently destroy chronark's-workspace, all 4 APIs, all 3,418 keys, all 8,247 identities, audit history, and billing records."
          warn="This cannot be undone. Type the workspace slug to confirm."
          actionLabel="Delete this workspace"
          confirm
          last
        />
      </div>
      <div className="mt-3 text-[11px] text-fg-muted">
        Need a softer action? You can <a href="#members" className="border-b border-fg-dim pb-px text-fg">leave the workspace</a> or
        contact <a href="#" className="border-b border-fg-dim pb-px text-fg">support@unkey.com</a> for assistance.
      </div>
    </section>
  );
}

function DangerRow({ title, desc, warn, actionLabel, confirm, variant = "red", last }: { title: string; desc: string; warn: string; actionLabel: string; confirm?: boolean; variant?: "red" | "amber"; last?: boolean }) {
  const accent = variant === "red" ? "text-red border-red/40 bg-red/[0.06] hover:bg-red/15" : "text-amber border-amber/40 bg-amber/[0.06] hover:bg-amber/15";
  const warnColor = variant === "red" ? "text-red/80" : "text-amber/90";
  return (
    <div className={`grid grid-cols-1 gap-4 px-5 py-4 lg:grid-cols-[1fr_auto] ${last ? "" : "border-b border-red/20"}`}>
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-fg">{title}</div>
        <div className="mt-1 text-[12px] leading-snug text-fg-muted">{desc}</div>
        <div className={`mt-1 font-mono text-[10px] uppercase tracking-wider ${warnColor}`}>⚠ {warn}</div>
        {confirm && (
          <div className="mt-3 flex items-center gap-2">
            <input
              placeholder='type "chronark" to confirm'
              className="w-60 rounded-md border border-red/30 bg-red/[0.04] px-2.5 py-1.5 font-mono text-[12px] text-fg outline-none placeholder:text-red/60 focus:border-red/60"
            />
            <span className="font-mono text-[10px] text-fg-dim">case-sensitive</span>
          </div>
        )}
      </div>
      <div className="flex items-start lg:justify-end">
        <button className={`rounded-md border px-3 py-2 text-[12px] font-semibold ${accent}`}>{actionLabel}</button>
      </div>
    </div>
  );
}
