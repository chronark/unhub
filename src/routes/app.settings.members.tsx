import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/members")({
  component: MembersSettings,
});

type Role = "Owner" | "Admin" | "Member" | "Read-only";
type Source = "SSO" | "email" | "GitHub";

type Member = {
  login: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
  twoFactor: "enabled" | "disabled";
  lastActive: string;
  joined: string;
  source: Source;
};

const MEMBERS: Member[] = [
  {
    login: "chronark",
    name: "Andreas Thomas",
    email: "andreas@unkey.com",
    avatar: "https://avatars.githubusercontent.com/u/18246773?v=4",
    role: "Owner",
    twoFactor: "enabled",
    lastActive: "now",
    joined: "Jan 04, 2024",
    source: "GitHub",
  },
  {
    login: "perkinsjr",
    name: "James Perkins",
    email: "james@unkey.com",
    avatar: "https://avatars.githubusercontent.com/u/45409975?v=4",
    role: "Admin",
    twoFactor: "enabled",
    lastActive: "12m ago",
    joined: "Mar 18, 2024",
    source: "SSO",
  },
  {
    login: "ogzhanolguncu",
    name: "Oğuzhan Olguncu",
    email: "oguzhan@unkey.com",
    avatar: "https://avatars.githubusercontent.com/u/21091016?v=4",
    role: "Admin",
    twoFactor: "enabled",
    lastActive: "2h ago",
    joined: "Aug 02, 2024",
    source: "SSO",
  },
  {
    login: "Flo4604",
    name: "Flo K.",
    email: "flo@unkey.com",
    avatar: "https://avatars.githubusercontent.com/u/53355483?v=4",
    role: "Member",
    twoFactor: "disabled",
    lastActive: "yesterday",
    joined: "Nov 12, 2024",
    source: "SSO",
  },
  {
    login: "imeyer",
    name: "Ian Meyer",
    email: "ian@unkey.com",
    avatar: "https://avatars.githubusercontent.com/u/78000?v=4",
    role: "Read-only",
    twoFactor: "disabled",
    lastActive: "3d ago",
    joined: "Feb 22, 2026",
    source: "email",
  },
];

const PENDING = [
  {
    email: "marketing@unkey.com",
    role: "Member" as Role,
    invitedBy: "perkinsjr",
    invitedOn: "Apr 26, 2026",
    expiresIn: "5d",
  },
  {
    email: "auditor@deloitte.com",
    role: "Read-only" as Role,
    invitedBy: "chronark",
    invitedOn: "Apr 29, 2026",
    expiresIn: "6d",
  },
];

const SESSIONS = [
  {
    id: "sess_3xQv9Lp",
    device: "macOS · Chrome 124",
    ip: "147.182.231.4",
    geo: "Berlin, DE · iad1 edge",
    lastActive: "now",
    current: true,
  },
  {
    id: "sess_8nR2Tq",
    device: "iOS 18 · Safari Mobile",
    ip: "85.214.92.114",
    geo: "Berlin, DE · fra1 edge",
    lastActive: "1h ago",
  },
  {
    id: "sess_4mKfJa",
    device: "Linux · curl/8.4 · CLI",
    ip: "203.0.113.7",
    geo: "GitHub Actions · iad",
    lastActive: "12m ago",
  },
  {
    id: "sess_7pLkW2",
    device: "macOS · CLI · unkey-cli/2.4",
    ip: "147.182.231.42",
    geo: "Berlin, DE · iad1 edge",
    lastActive: "yesterday",
  },
];

const ACTIVITY = [
  { kind: "joined", who: "Flo4604", detail: "joined via SSO · Okta", at: "Nov 12, 2024" },
  { kind: "role", who: "perkinsjr", detail: "promoted Member → Admin by chronark", at: "Mar 18, 2024" },
  { kind: "joined", who: "imeyer", detail: "accepted invite via email", at: "Feb 22, 2026" },
  { kind: "role", who: "ogzhanolguncu", detail: "promoted Member → Admin by chronark", at: "Aug 14, 2024" },
  { kind: "removed", who: "old-intern", detail: "removed by chronark · offboarded", at: "Oct 02, 2024" },
] as const;

function MembersSettings() {
  const total = MEMBERS.length;
  const owners = MEMBERS.filter((m) => m.role === "Owner").length;
  const admins = MEMBERS.filter((m) => m.role === "Admin").length;
  const members = MEMBERS.filter((m) => m.role === "Member").length;
  const readOnly = MEMBERS.filter((m) => m.role === "Read-only").length;
  const twoFa = MEMBERS.filter((m) => m.twoFactor === "enabled").length;
  const twoFaPct = Math.round((twoFa / total) * 100);
  const twoFaOff = total - twoFa;

  return (
    <section className="flex flex-col gap-6">
      <Header
        total={total}
        pending={PENDING.length}
        twoFaOff={twoFaOff}
      />
      <Stats
        total={total}
        owners={owners}
        admins={admins}
        members={members + readOnly}
        twoFaPct={twoFaPct}
      />
      <MembersTable />
      <PendingInvites />
      <ActiveSessions />
      <RecentActivity />
    </section>
  );
}

function Header({ total, pending, twoFaOff }: { total: number; pending: number; twoFaOff: number }) {
  return (
    <div className="flex items-end justify-between border-b border-line pb-3">
      <div>
        <h2 className="text-[18px] font-semibold tracking-tight">Members & invites</h2>
        <div className="mt-0.5 text-[12px] text-fg-muted">
          <span className="mono-num">{total}</span> members
          <span className="mx-1.5 text-fg-dim">·</span>
          <span className="mono-num">{pending}</span> pending
          <span className="mx-1.5 text-fg-dim">·</span>
          <span className="mono-num text-amber">{twoFaOff}</span> with 2FA off
        </div>
      </div>
      <div className="flex gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
          ⤓ Export CSV
        </button>
        <Link
          to="/app/settings/roles"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2"
        >
          Manage roles →
        </Link>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">
          + Invite members
        </button>
      </div>
    </div>
  );
}

function Stats({ total, owners, admins, members, twoFaPct }: { total: number; owners: number; admins: number; members: number; twoFaPct: number }) {
  const cells = [
    { lbl: "Total members", v: String(total), sub: "across 2 teams" },
    { lbl: "Owners", v: String(owners), sub: "1 seat used" },
    { lbl: "Admins", v: String(admins), sub: "elevated access" },
    { lbl: "Members", v: String(members), sub: "incl. read-only" },
    { lbl: "2FA enabled", v: `${twoFaPct}%`, sub: `${total - Math.round((twoFaPct * total) / 100)} pending`, tone: twoFaPct < 80 ? "amber" : "green" as const },
  ];
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {cells.map((c) => (
        <div key={c.lbl} className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{c.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${c.tone === "amber" ? "text-amber" : c.tone === "green" ? "text-green" : ""}`}>
            {c.v}
          </div>
          <div className="mono-num mt-0.5 text-[11px] text-fg-muted">{c.sub}</div>
        </div>
      ))}
    </div>
  );
}

function MembersTable() {
  return (
    <div>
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
        <select className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:bg-surface-2">
          <option>Any source</option>
          <option>SSO</option>
          <option>email</option>
          <option>GitHub</option>
        </select>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[36px_1fr_120px_110px_110px_120px_90px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span><input type="checkbox" className="size-3.5 rounded border-line-strong" /></span>
          <span>member</span>
          <span>role</span>
          <span>2FA</span>
          <span>last active</span>
          <span>joined</span>
          <span>source</span>
          <span />
        </div>
        {MEMBERS.map((m) => (
          <div key={m.login} className="grid grid-cols-[36px_1fr_120px_110px_110px_120px_90px_60px] items-center gap-3 border-t border-line px-4 py-3 text-xs hover:bg-surface-2">
            <input type="checkbox" className="size-3.5 rounded border-line-strong" />
            <div className="flex min-w-0 items-center gap-3">
              <img src={m.avatar} alt={m.login} className="!size-8 !rounded-full !align-middle" style={{ width: 32, height: 32 }} />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-[13px] font-medium text-fg">{m.name}</span>
                  {m.login === "chronark" && (
                    <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">you</span>
                  )}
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
              <span className={`font-mono text-[11px] ${m.twoFactor === "enabled" ? "text-green" : "text-amber"}`}>
                {m.twoFactor}
              </span>
            </div>
            <span className="font-mono text-[11px] text-fg-muted">{m.lastActive}</span>
            <span className="font-mono text-[11px] text-fg-muted">{m.joined}</span>
            <SourceBadge source={m.source} />
            <div className="flex items-center justify-end gap-1">
              <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-surface-2">Edit</button>
              <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-surface-2" aria-label="More">⋯</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PendingInvites() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Pending invites</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Members who have been invited but haven't accepted yet.</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">{PENDING.length} outstanding</span>
      </div>
      <div className="grid grid-cols-[1fr_120px_140px_140px_120px_90px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>email</span>
        <span>role</span>
        <span>invited by</span>
        <span>invited on</span>
        <span>expires</span>
        <span className="text-right">actions</span>
      </div>
      {PENDING.map((p) => (
        <div key={p.email} className="grid grid-cols-[1fr_120px_140px_140px_120px_90px] items-center gap-3 border-t border-line px-4 py-3 text-xs hover:bg-surface-2">
          <div className="min-w-0">
            <div className="truncate font-mono text-[12px] text-fg">{p.email}</div>
            <div className="font-mono text-[10px] text-fg-dim">awaiting response</div>
          </div>
          <RoleBadge role={p.role} />
          <span className="font-mono text-[11px] text-fg-muted">@{p.invitedBy}</span>
          <span className="font-mono text-[11px] text-fg-muted">{p.invitedOn}</span>
          <span className="font-mono text-[11px] text-amber">in {p.expiresIn}</span>
          <div className="flex items-center justify-end gap-1">
            <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-surface-2">Resend</button>
            <button className="rounded border border-red/40 bg-red/[0.06] px-1.5 py-0.5 text-[10px] text-red/80 hover:bg-red/15">Revoke</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function ActiveSessions() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Active sessions · @chronark</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Devices and CLIs currently signed in to your account. Revoke any you don't recognize.
          </div>
        </div>
        <button className="rounded-md border border-red/40 bg-red/[0.06] px-2.5 py-1 text-[11px] font-medium text-red hover:bg-red/15">
          Revoke all others
        </button>
      </div>
      {SESSIONS.map((s) => (
        <div key={s.id} className="grid grid-cols-[1fr_180px_180px_120px_80px] items-center gap-3 border-t border-line px-4 py-3 text-xs hover:bg-surface-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-medium text-fg">{s.device}</span>
              {s.current && (
                <span className="rounded border border-green/40 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-green">
                  this session
                </span>
              )}
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{s.id}</div>
          </div>
          <code className="font-mono text-[11px] text-fg-muted">{s.ip}</code>
          <span className="text-[11px] text-fg-muted">{s.geo}</span>
          <span className="font-mono text-[11px] text-fg-muted">{s.lastActive}</span>
          <div className="flex justify-end">
            {s.current ? (
              <span className="font-mono text-[10px] text-fg-dim">—</span>
            ) : (
              <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:bg-red/15 hover:text-red">
                Revoke
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function RecentActivity() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Recent member activity</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Membership changes across this workspace.</div>
        </div>
        <Link
          to="/app/audit"
          className="font-mono text-[10px] text-fg-muted hover:text-fg"
        >
          View full audit log →
        </Link>
      </div>
      {ACTIVITY.map((a, i) => {
        const tone =
          a.kind === "joined" ? "text-green" :
          a.kind === "role" ? "text-cyan" :
          "text-red";
        const symbol =
          a.kind === "joined" ? "+" :
          a.kind === "role" ? "→" :
          "−";
        return (
          <div key={i} className="grid grid-cols-[24px_1fr_120px] items-center gap-3 border-t border-line px-5 py-2.5 text-xs">
            <span className={`grid size-5 place-items-center rounded-full border ${tone === "text-green" ? "border-green/40 bg-green/[0.06]" : tone === "text-cyan" ? "border-cyan/40 bg-cyan/[0.06]" : "border-red/40 bg-red/[0.06]"} font-mono text-[10px] ${tone}`}>
              {symbol}
            </span>
            <div className="min-w-0">
              <span className="font-mono text-[11px] text-fg">@{a.who}</span>
              <span className="ml-2 text-[12px] text-fg-muted">{a.detail}</span>
            </div>
            <span className="font-mono text-[11px] text-fg-dim">{a.at}</span>
          </div>
        );
      })}
    </div>
  );
}

function RoleBadge({ role }: { role: Role }) {
  const styles: Record<Role, string> = {
    Owner: "border-cyan/30 bg-cyan/[0.06] text-cyan",
    Admin: "border-purple/30 bg-purple/[0.06] text-purple",
    Member: "border-line-strong bg-surface-2 text-fg-muted",
    "Read-only": "border-line-strong bg-surface-2 text-fg-dim",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${styles[role]}`}>
      {role}
    </span>
  );
}

function SourceBadge({ source }: { source: Source }) {
  const styles: Record<Source, string> = {
    SSO: "border-cyan/30 bg-cyan/[0.06] text-cyan",
    GitHub: "border-line-strong bg-surface-2 text-fg-muted",
    email: "border-line-strong bg-surface-2 text-fg-dim",
  };
  return (
    <span className={`inline-flex items-center rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${styles[source]}`}>
      {source}
    </span>
  );
}
