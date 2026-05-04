import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/members")({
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
    <section className="flex flex-col gap-14 pb-12">
      <Header total={total} pending={PENDING.length} twoFaOff={twoFaOff} twoFaPct={twoFaPct} />

      <Section
        eyebrow="Composition"
        title="Workspace at a glance"
        description="Seat distribution and security posture across this workspace."
      >
        <Stats
          total={total}
          owners={owners}
          admins={admins}
          members={members + readOnly}
          twoFaPct={twoFaPct}
        />
      </Section>

      <Section
        eyebrow="Directory"
        title="Members"
        description="Everyone with access to this workspace, sorted by recent activity."
      >
        <MembersTable />
      </Section>

      <Section
        eyebrow="Pipeline"
        title="Pending invites"
        description="Invitations that have been sent but not yet accepted."
        meta={`${PENDING.length} outstanding`}
      >
        <PendingInvites />
      </Section>

      <Section
        eyebrow="Security"
        title="Active sessions"
        description="Devices and CLIs currently signed in to @chronark. Revoke anything you don't recognize."
        action={
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-1.5 text-[12px] font-medium text-red hover:bg-red/15">
            Revoke all others
          </button>
        }
      >
        <ActiveSessions />
      </Section>

      <Section
        eyebrow="Audit"
        title="Recent member activity"
        description="Membership changes across this workspace."
        action={
          <Link
            to="/v2/audit"
            className="font-mono text-[11px] text-fg-muted hover:text-fg"
          >
            View full audit log →
          </Link>
        }
      >
        <RecentActivity />
      </Section>
    </section>
  );
}

function Section({
  eyebrow,
  title,
  description,
  meta,
  action,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  meta?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
            {eyebrow}
          </span>
          <h3 className="text-[18px] font-semibold tracking-tight text-fg">{title}</h3>
          {description && (
            <p className="max-w-xl text-[13px] leading-relaxed text-fg-muted">{description}</p>
          )}
        </div>
        {action ? (
          <div className="shrink-0">{action}</div>
        ) : meta ? (
          <span className="font-mono text-[11px] text-fg-dim">{meta}</span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

function Header({
  total,
  pending,
  twoFaOff,
  twoFaPct,
}: {
  total: number;
  pending: number;
  twoFaOff: number;
  twoFaPct: number;
}) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
          Settings · Members
        </span>
        <h1 className="text-[28px] font-semibold tracking-tight text-fg">
          Members &amp; access
        </h1>
        <p className="max-w-2xl text-[14px] leading-relaxed text-fg-muted">
          Manage who can access this workspace, what they can do, and how they sign in.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-5">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
          <Headline label="Members" value={String(total)} />
          <Headline label="Pending" value={String(pending)} />
          <Headline
            label="2FA off"
            value={String(twoFaOff)}
            tone={twoFaOff > 0 ? "amber" : "default"}
            sub={`${twoFaPct}% covered`}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg-muted hover:bg-surface-2">
            Export CSV
          </button>
          <Link
            to="/v2/settings/roles"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg-muted hover:bg-surface-2"
          >
            Manage roles
          </Link>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">
            Invite members
          </button>
        </div>
      </div>
    </div>
  );
}

function Headline({
  label,
  value,
  sub,
  tone = "default",
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: "default" | "amber" | "green";
}) {
  const valueTone =
    tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
        {label}
      </span>
      <div className="flex items-baseline gap-2">
        <span className={`mono-num text-[24px] font-semibold tracking-tight ${valueTone}`}>
          {value}
        </span>
        {sub && <span className="mono-num text-[11px] text-fg-muted">{sub}</span>}
      </div>
    </div>
  );
}

function Stats({
  total,
  owners,
  admins,
  members,
  twoFaPct,
}: {
  total: number;
  owners: number;
  admins: number;
  members: number;
  twoFaPct: number;
}) {
  const twoFaOff = total - Math.round((twoFaPct * total) / 100);
  const cells: Array<{
    lbl: string;
    v: string;
    sub: string;
    tone?: "amber" | "green";
  }> = [
    { lbl: "Total members", v: String(total), sub: "across 2 teams" },
    { lbl: "Owners", v: String(owners), sub: "1 seat used" },
    { lbl: "Admins", v: String(admins), sub: "elevated access" },
    { lbl: "Members", v: String(members), sub: "incl. read-only" },
    {
      lbl: "2FA enabled",
      v: `${twoFaPct}%`,
      sub: `${twoFaOff} pending`,
      tone: twoFaPct < 80 ? "amber" : "green",
    },
  ];
  return (
    <div className="grid grid-cols-2 gap-x-10 gap-y-8 lg:grid-cols-5">
      {cells.map((c) => (
        <div key={c.lbl} className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
            {c.lbl}
          </span>
          <span
            className={`mono-num text-[26px] font-semibold tracking-tight ${
              c.tone === "amber" ? "text-amber" : c.tone === "green" ? "text-green" : "text-fg"
            }`}
          >
            {c.v}
          </span>
          <span className="mono-num text-[11px] text-fg-muted">{c.sub}</span>
        </div>
      ))}
    </div>
  );
}

function MembersTable() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 text-[12px] text-fg-muted">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-fg-dim"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          Search by name, email, or handle
        </div>
        <select className="rounded-md border border-line bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2">
          <option>Any role</option>
          <option>Owner</option>
          <option>Admin</option>
          <option>Member</option>
          <option>Read-only</option>
        </select>
        <select className="rounded-md border border-line bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2">
          <option>Any 2FA status</option>
          <option>2FA enabled</option>
          <option>2FA disabled</option>
        </select>
        <select className="rounded-md border border-line bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2">
          <option>Any source</option>
          <option>SSO</option>
          <option>email</option>
          <option>GitHub</option>
        </select>
      </div>

      <div>
        <div className="grid grid-cols-[1fr_120px_120px_140px_60px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
          <span>Member</span>
          <span>Role</span>
          <span>2FA</span>
          <span>Last active</span>
          <span />
        </div>
        {MEMBERS.map((m) => (
          <div
            key={m.login}
            className="grid grid-cols-[1fr_120px_120px_140px_60px] items-center gap-6 border-b border-line/60 py-5 text-[13px]"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <img
                src={m.avatar}
                alt={m.login}
                className="!size-9 !rounded-full !align-middle"
                style={{ width: 36, height: 36 }}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-[14px] font-medium text-fg">{m.name}</span>
                  {m.login === "chronark" && (
                    <span className="rounded-full border border-cyan/30 bg-cyan/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
                      you
                    </span>
                  )}
                  <SourceBadge source={m.source} />
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-[12px] text-fg-muted">
                  <span className="font-mono">@{m.login}</span>
                  <span className="text-fg-dim">·</span>
                  <span className="truncate">{m.email}</span>
                  <span className="text-fg-dim">·</span>
                  <span className="font-mono text-fg-dim">joined {m.joined}</span>
                </div>
              </div>
            </div>
            <div>
              <RoleBadge role={m.role} />
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full ${
                  m.twoFactor === "enabled" ? "bg-green" : "bg-amber"
                }`}
              />
              <span
                className={`font-mono text-[12px] ${
                  m.twoFactor === "enabled" ? "text-green" : "text-amber"
                }`}
              >
                {m.twoFactor}
              </span>
            </div>
            <span className="mono-num text-[12px] text-fg-muted">{m.lastActive}</span>
            <div className="flex items-center justify-end gap-3">
              <button className="text-[12px] text-fg-muted hover:text-fg">Edit</button>
              <button className="text-[14px] text-fg-dim hover:text-fg" aria-label="More">
                ⋯
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PendingInvites() {
  return (
    <div>
      <div className="grid grid-cols-[1fr_140px_180px_120px_120px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
        <span>Email</span>
        <span>Role</span>
        <span>Invited by</span>
        <span>Expires</span>
        <span className="text-right">Actions</span>
      </div>
      {PENDING.map((p) => (
        <div
          key={p.email}
          className="grid grid-cols-[1fr_140px_180px_120px_120px] items-center gap-6 border-b border-line/60 py-5 text-[13px]"
        >
          <div className="min-w-0">
            <div className="truncate font-mono text-[13px] text-fg">{p.email}</div>
            <div className="mt-0.5 font-mono text-[11px] text-fg-dim">
              sent {p.invitedOn}
            </div>
          </div>
          <RoleBadge role={p.role} />
          <span className="font-mono text-[12px] text-fg-muted">@{p.invitedBy}</span>
          <span className="mono-num text-[12px] text-amber">in {p.expiresIn}</span>
          <div className="flex items-center justify-end gap-4">
            <button className="text-[12px] text-fg-muted hover:text-fg">Resend</button>
            <button className="text-[12px] text-red/80 hover:text-red">Revoke</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function ActiveSessions() {
  return (
    <div>
      <div className="grid grid-cols-[1fr_180px_180px_100px_80px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
        <span>Device</span>
        <span>IP</span>
        <span>Location</span>
        <span>Last active</span>
        <span />
      </div>
      {SESSIONS.map((s) => (
        <div
          key={s.id}
          className="grid grid-cols-[1fr_180px_180px_100px_80px] items-center gap-6 border-b border-line/60 py-5 text-[13px]"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-medium text-fg">{s.device}</span>
              {s.current && (
                <span className="rounded-full border border-green/40 bg-green/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
                  this session
                </span>
              )}
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{s.id}</div>
          </div>
          <code className="font-mono text-[12px] text-fg-muted">{s.ip}</code>
          <span className="text-[12px] text-fg-muted">{s.geo}</span>
          <span className="mono-num text-[12px] text-fg-muted">{s.lastActive}</span>
          <div className="flex justify-end">
            {s.current ? (
              <span className="font-mono text-[11px] text-fg-dim">—</span>
            ) : (
              <button className="text-[12px] text-fg-muted hover:text-red">Revoke</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function RecentActivity() {
  return (
    <div className="flex flex-col">
      {ACTIVITY.map((a, i) => {
        const tone =
          a.kind === "joined" ? "text-green" : a.kind === "role" ? "text-cyan" : "text-red";
        const ringTone =
          a.kind === "joined"
            ? "border-green/40 bg-green/[0.06]"
            : a.kind === "role"
              ? "border-cyan/40 bg-cyan/[0.06]"
              : "border-red/40 bg-red/[0.06]";
        const symbol = a.kind === "joined" ? "+" : a.kind === "role" ? "→" : "−";
        return (
          <div
            key={i}
            className="grid grid-cols-[28px_1fr_140px] items-center gap-4 border-b border-line/60 py-4 text-[13px] last:border-b-0"
          >
            <span
              className={`grid size-6 place-items-center rounded-full border ${ringTone} font-mono text-[11px] ${tone}`}
            >
              {symbol}
            </span>
            <div className="min-w-0">
              <span className="font-mono text-[12px] text-fg">@{a.who}</span>
              <span className="ml-2 text-[13px] text-fg-muted">{a.detail}</span>
            </div>
            <span className="mono-num text-[12px] text-fg-dim">{a.at}</span>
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
    Member: "border-line-strong text-fg-muted",
    "Read-only": "border-line-strong text-fg-dim",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${styles[role]}`}
    >
      {role}
    </span>
  );
}

function SourceBadge({ source }: { source: Source }) {
  const styles: Record<Source, string> = {
    SSO: "text-cyan",
    GitHub: "text-fg-muted",
    email: "text-fg-dim",
  };
  return (
    <span
      className={`font-mono text-[10px] uppercase tracking-[0.14em] ${styles[source]}`}
    >
      via {source}
    </span>
  );
}
