import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/member")({
  component: MemberProfile,
});

const AVATAR = "https://avatars.githubusercontent.com/u/45409975?v=4";

function MemberProfile() {
  return (
    <>
      <Header />
      <Stats />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
        <Main />
        <Side />
      </div>
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 border-b border-line pb-5">
      <div className="mb-3 flex items-center gap-2 text-xs text-fg-muted">
        <Link to="/app">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/app/settings">Members</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">perkinsjr</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={AVATAR}
            alt="perkinsjr"
            className="!size-16 !rounded-full ring-2 ring-line-strong"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-[26px] font-semibold leading-[1.1] tracking-tighter">
                perkinsjr
              </h1>
              <span className="text-fg-dim">·</span>
              <span className="text-[18px] font-medium text-fg-muted">James Perkins</span>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-[12px] text-fg-muted">
              <a href="mailto:james@unkey.com" className="hover:text-fg">
                james@unkey.com
              </a>
              <span className="text-fg-dim">·</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/30 bg-amber/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
                <span className="size-1 rounded-full bg-amber" />
                Admin
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
                <span className="size-1 rounded-full bg-green" />
                2FA · TOTP
              </span>
              <span className="text-fg-dim">·</span>
              <span>joined Jan 14, 2026</span>
              <span className="text-fg-dim">·</span>
              <span className="inline-flex items-center gap-1">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-green" />
                </span>
                last active 2 minutes ago
              </span>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] font-medium hover:bg-surface-2">
            ⌘K Impersonate
          </button>
          <Link
            to="/app/audit"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] font-medium hover:bg-surface-2"
          >
            ↗ Audit log
          </Link>
          <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[12px] font-semibold text-canvas hover:bg-fg/90">
            Edit member
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   STATS / KPI strip
   ========================================================================= */

function Stats() {
  const k = [
    { lbl: "Resources owned", v: "47", delta: "12 keys · 2 APIs · 33 misc", spark: "M0,18 L20,17 L40,15 L60,14 L80,12" },
    {
      lbl: "Recent actions · 30d",
      v: "218",
      delta: "↑ 14% vs prev",
      up: true,
      spark: "M0,18 L20,16 L40,15 L60,12 L80,10",
    },
    { lbl: "Last login", v: "2", unit: "m", delta: "from London · lhr1", small: true },
    { lbl: "2FA method", v: "TOTP", delta: "8 recovery codes unused", small: true },
    { lbl: "Sessions active", v: "3", delta: "macOS · iOS · Linux", spark: "M0,16 L80,16" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-4 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
            {x.lbl}
          </div>
          <div
            className={`mono-num mt-1.5 ${
              x.small ? "text-[18px]" : "text-[24px]"
            } font-semibold tracking-tighter`}
          >
            {x.v}
            {x.unit && (
              <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">
                {x.unit}
              </span>
            )}
          </div>
          <div
            className={`mono-num mt-0.5 text-[11px] ${
              x.up ? "text-green" : "text-fg-muted"
            }`}
          >
            {x.delta}
          </div>
          {x.spark && (
            <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22">
              <path d={x.spark} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" />
            </svg>
          )}
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   MAIN COLUMN
   ========================================================================= */

function Main() {
  return (
    <div className="flex flex-col gap-4">
      <Activity />
      <Resources />
    </div>
  );
}

type ActionTone = "green" | "red" | "amber" | "muted" | "cyan";

const ACTIVITY: { ts: string; tone: ActionTone; verb: string; body: React.ReactNode }[] = [
  {
    ts: "10:38",
    tone: "muted",
    verb: "promoted",
    body: (
      <>
        deployment{" "}
        <code className="font-mono text-[11px] text-fg">v2.0.132</code>
        {" → "}
        <span className="text-fg">production</span>
      </>
    ),
  },
  {
    ts: "10:31",
    tone: "red",
    verb: "revoked",
    body: (
      <>
        key{" "}
        <Link to="/app/key" className="font-mono text-[11px] text-fg hover:text-cyan">
          k_old_test_xx_42a
        </Link>
        {" "}
        <span className="text-fg-dim">· reason: "rotated"</span>
      </>
    ),
  },
  {
    ts: "09:18",
    tone: "muted",
    verb: "added",
    body: (
      <>
        member <span className="text-fg">ogzhanolguncu</span>{" "}
        <span className="text-fg-dim">· role: admin</span>
      </>
    ),
  },
  {
    ts: "08:42",
    tone: "amber",
    verb: "changed",
    body: (
      <>
        ratelimit on{" "}
        <Link to="/app/identity" className="font-mono text-[11px] text-fg hover:text-cyan">
          fireworks-ai
        </Link>{" "}
        <span className="text-fg-dim">· 1k/min → 5k/min</span>
      </>
    ),
  },
  {
    ts: "07:58",
    tone: "green",
    verb: "created",
    body: (
      <>
        log drain to{" "}
        <code className="font-mono text-[11px] text-fg">s3://unkey-logs-prod</code>
      </>
    ),
  },
  {
    ts: "yesterday",
    tone: "cyan",
    verb: "promoted",
    body: (
      <>
        <span className="text-fg">ogzhanolguncu</span>{" "}
        <span className="text-fg-dim">admin → owner</span>
      </>
    ),
  },
  {
    ts: "yesterday",
    tone: "muted",
    verb: "added",
    body: (
      <>
        webhook subscription{" "}
        <code className="font-mono text-[11px] text-fg">key.revoked → slack#alerts</code>
      </>
    ),
  },
  {
    ts: "yesterday",
    tone: "muted",
    verb: "enabled",
    body: (
      <>
        SSO{" "}
        <span className="text-fg-dim">· okta · enforce on workspace</span>
      </>
    ),
  },
  {
    ts: "2d",
    tone: "green",
    verb: "created",
    body: (
      <>
        API{" "}
        <Link to="/app/api" className="font-mono text-[11px] text-fg hover:text-cyan">
          billing-portal
        </Link>
      </>
    ),
  },
  {
    ts: "2d",
    tone: "muted",
    verb: "rotated",
    body: (
      <>
        secret on{" "}
        <Link to="/app/key" className="font-mono text-[11px] text-fg hover:text-cyan">
          k_dashboard_int
        </Link>{" "}
        <span className="text-fg-dim">v3 → v4</span>
      </>
    ),
  },
  {
    ts: "3d",
    tone: "amber",
    verb: "raised",
    body: (
      <>
        plan limit on{" "}
        <Link to="/app/identity" className="font-mono text-[11px] text-fg hover:text-cyan">
          fireworks-ai
        </Link>{" "}
        <span className="text-fg-dim">· starter → enterprise</span>
      </>
    ),
  },
  {
    ts: "4d",
    tone: "muted",
    verb: "invited",
    body: (
      <>
        <span className="text-fg">james@cal.com</span>{" "}
        <span className="text-fg-dim">· role: viewer · pending</span>
      </>
    ),
  },
  {
    ts: "6d",
    tone: "red",
    verb: "deleted",
    body: (
      <>
        KV namespace{" "}
        <code className="font-mono text-[11px] text-fg">test-cache</code>{" "}
        <span className="text-fg-dim">· 3,148 keys</span>
      </>
    ),
  },
  {
    ts: "8d",
    tone: "muted",
    verb: "updated",
    body: (
      <>
        firewall rule{" "}
        <code className="font-mono text-[11px] text-fg">wf_03kx</code>{" "}
        <span className="text-fg-dim">· action: warn → block</span>
      </>
    ),
  },
  {
    ts: "12d",
    tone: "muted",
    verb: "logged in",
    body: (
      <>
        from{" "}
        <span className="text-fg">London, UK</span>{" "}
        <span className="text-fg-dim">· new device · iPhone 16 Pro</span>
      </>
    ),
  },
];

function Activity() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recent activity</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Last 15 actions · color-coded by impact
          </div>
        </div>
        <Link to="/app/audit" className="text-xs text-fg-muted hover:text-fg">
          Audit log →
        </Link>
      </div>
      <ul>
        {ACTIVITY.map((e, i) => (
          <li
            key={i}
            className="grid grid-cols-[60px_22px_1fr] items-start gap-3 border-t border-line px-5 py-2.5 first:border-t-0 hover:bg-surface-2"
          >
            <span className="mono-num pt-0.5 text-[10px] text-fg-dim">{e.ts}</span>
            <span className="pt-1.5">
              <Dot tone={e.tone} />
            </span>
            <span className="text-[12px]">
              <span className={`font-medium ${verbColor(e.tone)}`}>{e.verb}</span>{" "}
              <span className="text-fg-muted">{e.body}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Dot({ tone }: { tone: ActionTone }) {
  const cls =
    tone === "green"
      ? "bg-green"
      : tone === "red"
      ? "bg-red"
      : tone === "amber"
      ? "bg-amber"
      : tone === "cyan"
      ? "bg-cyan"
      : "bg-fg-dim";
  return <span className={`size-1.5 rounded-full ${cls}`} />;
}

function verbColor(tone: ActionTone) {
  switch (tone) {
    case "green":
      return "text-green";
    case "red":
      return "text-red";
    case "amber":
      return "text-amber";
    case "cyan":
      return "text-cyan";
    default:
      return "text-fg";
  }
}

function Resources() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Resources owned</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            APIs, top keys, and integrations created by this member
          </div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">47 total</span>
      </div>

      <ResourceGroup label="APIs">
        {[
          { name: "billing-portal", id: "api_9wQv…", keys: 17, created: "2d ago", to: "/app/api" as const },
          { name: "staging-api", id: "api_8nRq…", keys: 412, created: "Jan 28", to: "/app/api" as const },
        ].map((r) => (
          <Link
            key={r.id}
            to={r.to}
            className="grid grid-cols-[1fr_120px_60px_70px_22px] items-center gap-3 border-t border-line px-5 py-2.5 first:border-t-0 hover:bg-surface-2"
          >
            <span className="text-[13px] font-medium">{r.name}</span>
            <span className="font-mono text-[10px] text-fg-dim">{r.id}</span>
            <span className="mono-num text-right text-[11px] text-fg">{r.keys}</span>
            <span className="text-right font-mono text-[10px] text-fg-muted">{r.created}</span>
            <span className="text-fg-dim">→</span>
          </Link>
        ))}
      </ResourceGroup>

      <ResourceGroup label="Top keys issued">
        {[
          { id: "k_old_test_xx_42a", api: "production-api", state: "revoked", lastUsed: "—" },
          { id: "k_dashboard_int", api: "production-api", state: "active", lastUsed: "12m" },
          { id: "k_billing_demo_v3", api: "billing-portal", state: "active", lastUsed: "2h" },
          { id: "k_ratelimit_test", api: "staging-api", state: "stale", lastUsed: "3d" },
          { id: "k_perkinsjr_local", api: "staging-api", state: "active", lastUsed: "yesterday" },
        ].map((k) => (
          <Link
            key={k.id}
            to="/app/key"
            className="grid grid-cols-[1fr_140px_60px_70px_22px] items-center gap-3 border-t border-line px-5 py-2 first:border-t-0 hover:bg-surface-2"
          >
            <span className="font-mono text-[11px] text-fg">{k.id}</span>
            <span className="font-mono text-[10px] text-fg-muted">{k.api}</span>
            <span
              className={`text-right font-mono text-[10px] uppercase tracking-wider ${
                k.state === "revoked"
                  ? "text-red"
                  : k.state === "stale"
                  ? "text-fg-dim"
                  : "text-green"
              }`}
            >
              {k.state}
            </span>
            <span className="text-right font-mono text-[10px] text-fg-dim">{k.lastUsed}</span>
            <span className="text-fg-dim">→</span>
          </Link>
        ))}
      </ResourceGroup>

      <ResourceGroup label="Integrations connected">
        {[
          { name: "Slack · #alerts", kind: "Slack", created: "yesterday" },
          { name: "S3 · unkey-logs-prod", kind: "S3", created: "today" },
          { name: "Datadog · prod-org", kind: "Datadog", created: "1w ago" },
        ].map((i) => (
          <div
            key={i.name}
            className="grid grid-cols-[1fr_120px_70px_22px] items-center gap-3 border-t border-line px-5 py-2.5 first:border-t-0"
          >
            <span className="text-[12px]">{i.name}</span>
            <span className="font-mono text-[10px] text-fg-muted">{i.kind}</span>
            <span className="text-right font-mono text-[10px] text-fg-dim">{i.created}</span>
            <span />
          </div>
        ))}
      </ResourceGroup>
    </section>
  );
}

function ResourceGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex items-center gap-2 border-t border-line bg-surface-2 px-5 py-1.5 first:border-t-0">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          {label}
        </span>
      </div>
      {children}
    </>
  );
}

/* =========================================================================
   SIDE COLUMN
   ========================================================================= */

function Side() {
  return (
    <aside className="flex flex-col gap-4">
      <ProfileCard />
      <AuthCard />
      <SessionsCard />
      <PermissionsCard />
      <AuditSummary />
      <DangerZone />
    </aside>
  );
}

function Box({
  title,
  right,
  children,
  tone,
}: {
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  tone?: "danger";
}) {
  const cls =
    tone === "danger"
      ? "border-red/30 bg-red/[0.03]"
      : "border-line bg-surface";
  return (
    <div className={`rounded-xl border ${cls} px-5 py-4`}>
      <h4
        className={`mb-3 flex items-center justify-between text-[12px] font-semibold ${
          tone === "danger" ? "text-red" : ""
        }`}
      >
        {title}
        {right}
      </h4>
      {children}
    </div>
  );
}

function ProfileCard() {
  const rows: [string, React.ReactNode][] = [
    ["Full name", "James Perkins"],
    ["Email", "james@unkey.com"],
    ["Role", <span className="text-amber">Admin</span>],
    ["Joined", "Jan 14, 2026"],
    ["Source", "GitHub OAuth"],
    ["Timezone", "Europe/London (UTC+0)"],
    ["Language", "English (en-GB)"],
    ["Avatar override", <span className="text-fg-dim">none · using GitHub</span>],
  ];
  return (
    <Box title="Profile" right={<a href="#" className="text-[10px] font-normal text-fg-muted hover:text-fg">Edit</a>}>
      <ul className="space-y-1.5">
        {rows.map(([k, v]) => (
          <li key={k} className="flex items-baseline justify-between gap-3 border-b border-line py-1.5 text-[11px] last:border-b-0">
            <span className="text-fg-muted">{k}</span>
            <span className="text-right text-fg">{v}</span>
          </li>
        ))}
      </ul>
    </Box>
  );
}

function AuthCard() {
  return (
    <Box title="Authentication">
      <ul className="space-y-2">
        <li className="flex items-center justify-between text-[11px]">
          <span className="text-fg-muted">2FA</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
            <span className="size-1 rounded-full bg-green" />
            TOTP
          </span>
        </li>
        <li className="flex items-center justify-between text-[11px]">
          <span className="text-fg-muted">Recovery codes</span>
          <span className="font-mono text-fg">8 / 10 unused</span>
        </li>
        <li className="flex items-center justify-between text-[11px]">
          <span className="text-fg-muted">Last password change</span>
          <span className="font-mono text-fg-muted">42 days ago</span>
        </li>
      </ul>
      <div className="mt-3 border-t border-line pt-3">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          Login methods
        </div>
        <ul className="space-y-1.5">
          {[
            { name: "GitHub OAuth", id: "@perkinsjr", primary: true },
            { name: "Okta SSO", id: "unkey.okta.com", primary: false },
            { name: "Email + password", id: "fallback only", disabled: true },
          ].map((m) => (
            <li
              key={m.name}
              className="flex items-center justify-between rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 text-[11px]"
            >
              <div>
                <div className="font-medium text-fg">{m.name}</div>
                <div className="font-mono text-[10px] text-fg-dim">{m.id}</div>
              </div>
              {m.primary ? (
                <span className="font-mono text-[10px] uppercase tracking-wider text-green">
                  primary
                </span>
              ) : m.disabled ? (
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
                  off
                </span>
              ) : (
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                  linked
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Box>
  );
}

function SessionsCard() {
  const sessions = [
    {
      device: "macOS · Chrome 130",
      ip: "188.42.18.91",
      geo: "London, UK · iCloud Private Relay",
      last: "now",
      current: true,
    },
    {
      device: "iOS · Safari 17.6",
      ip: "188.42.18.94",
      geo: "London, UK",
      last: "1h ago",
    },
    {
      device: "Linux · Firefox 132",
      ip: "10.42.0.18",
      geo: "Hetzner · fra1",
      last: "yesterday",
    },
  ];
  return (
    <Box title="Active sessions" right={<span className="font-mono text-[10px] font-normal text-fg-muted">3</span>}>
      <ul className="space-y-2.5">
        {sessions.map((s) => (
          <li key={s.ip} className="rounded border border-line bg-surface-2 px-3 py-2.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium">{s.device}</span>
              {s.current && (
                <span className="font-mono text-[9px] uppercase tracking-wider text-green">
                  this session
                </span>
              )}
            </div>
            <div className="mt-1 grid grid-cols-2 gap-x-3 gap-y-0.5 font-mono text-[10px] text-fg-muted">
              <span>{s.ip}</span>
              <span className="text-right text-fg-dim">{s.last}</span>
              <span className="col-span-2 truncate">{s.geo}</span>
            </div>
            {!s.current && (
              <button className="mt-2 w-full rounded border border-line-strong bg-surface px-2 py-1 text-[11px] text-fg-muted hover:text-fg">
                Revoke session
              </button>
            )}
          </li>
        ))}
      </ul>
    </Box>
  );
}

function PermissionsCard() {
  const perms = [
    { label: "Read all keys", on: true },
    { label: "Issue / revoke keys", on: true },
    { label: "Manage APIs", on: true },
    { label: "Manage identities", on: true },
    { label: "View audit log", on: true },
    { label: "Manage members", on: true },
    { label: "Manage billing", on: false, source: "owner only" },
    { label: "Delete workspace", on: false, source: "owner only" },
  ];
  return (
    <Box title="Effective permissions" right={<a href="#" className="text-[10px] font-normal text-fg-muted hover:text-fg">Roles</a>}>
      <p className="mb-2 text-[11px] text-fg-muted">
        Resolved from role <span className="text-amber">admin</span> + groups{" "}
        <code className="font-mono text-[10px] text-fg">eng</code>{" "}
        <code className="font-mono text-[10px] text-fg">on-call</code>
      </p>
      <ul className="space-y-1">
        {perms.map((p) => (
          <li key={p.label} className="flex items-center justify-between text-[11px]">
            <span className={p.on ? "text-fg" : "text-fg-dim"}>{p.label}</span>
            {p.on ? (
              <span className="text-green">✓</span>
            ) : (
              <span className="font-mono text-[10px] text-fg-dim">{p.source}</span>
            )}
          </li>
        ))}
      </ul>
    </Box>
  );
}

function AuditSummary() {
  const events = [
    { ts: "10:38", txt: "promoted v2.0.132 → production", tone: "muted" as const },
    { ts: "10:31", txt: "revoked key k_old_test_xx_42a", tone: "red" as const },
    { ts: "09:18", txt: "added member ogzhanolguncu", tone: "muted" as const },
    { ts: "08:42", txt: "raised ratelimit fireworks-ai", tone: "amber" as const },
    { ts: "07:58", txt: "created log drain s3://unkey-logs-prod", tone: "green" as const },
    { ts: "yest.", txt: "promoted ogzhanolguncu admin → owner", tone: "cyan" as const },
    { ts: "yest.", txt: "added webhook key.revoked → slack", tone: "muted" as const },
  ];
  return (
    <Box
      title="Last 7 admin actions"
      right={
        <Link to="/app/audit" className="text-[10px] font-normal text-fg-muted hover:text-fg">
          Full log →
        </Link>
      }
    >
      <ul className="space-y-1.5">
        {events.map((e, i) => (
          <li key={i} className="flex items-center gap-2 text-[11px]">
            <Dot tone={e.tone} />
            <span className="mono-num shrink-0 text-[10px] text-fg-dim">{e.ts}</span>
            <span className="truncate text-fg-muted">{e.txt}</span>
          </li>
        ))}
      </ul>
    </Box>
  );
}

function DangerZone() {
  const actions = [
    {
      label: "Reset 2FA",
      desc: "Forces re-enrollment on next sign-in.",
      cta: "Reset",
    },
    {
      label: "Force sign-out",
      desc: "Revokes all 3 active sessions immediately.",
      cta: "Sign out",
    },
    {
      label: "Suspend member",
      desc: "Temporarily block sign-in. Resources stay intact.",
      cta: "Suspend",
    },
    {
      label: "Remove from workspace",
      desc: "Reassigns 47 owned resources to the workspace owner.",
      cta: "Remove",
      severe: true,
    },
  ];
  return (
    <Box title="Danger zone" tone="danger">
      <ul className="space-y-2">
        {actions.map((a) => (
          <li
            key={a.label}
            className="flex items-center justify-between gap-3 rounded border border-red/20 bg-red/[0.02] px-3 py-2.5"
          >
            <div className="min-w-0">
              <div className="text-[12px] font-medium text-fg">{a.label}</div>
              <div className="mt-0.5 text-[10px] text-fg-muted">{a.desc}</div>
            </div>
            <button
              className={`shrink-0 rounded-md border px-2.5 py-1 text-[11px] font-medium ${
                a.severe
                  ? "border-red bg-red/10 text-red hover:bg-red/15"
                  : "border-line-strong bg-surface text-fg-muted hover:text-fg"
              }`}
            >
              {a.cta}
            </button>
          </li>
        ))}
      </ul>
    </Box>
  );
}
