import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/member")({
  component: MemberProfile,
});

const AVATAR = "https://avatars.githubusercontent.com/u/45409975?v=4";

function MemberProfile() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <ActivitySection />
      <ResourcesSection />
      <AuthSection />
      <SessionsSection />
      <PermissionsSection />
      <ProfileSection />
      <DangerSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-col gap-8">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">
          Workspace
        </Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/settings" className="hover:text-fg">
          Members
        </Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">perkinsjr</span>
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-6">
          <img
            src={AVATAR}
            alt="perkinsjr"
            className="!size-20 !rounded-full ring-1 ring-line-strong"
          />
          <div className="flex flex-col gap-3">
            <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">
              James Perkins
            </h1>
            <p className="max-w-xl text-[16px] leading-relaxed text-fg-muted">
              Admin on this workspace since January 2026. Active in the last few minutes
              from London.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Impersonate
          </button>
          <Link
            to="/v2/audit"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
          >
            Audit log
          </Link>
          <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Edit member
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
      <div className="bg-surface px-8 py-10">
        <Eyebrow>Activity · 30 days</Eyebrow>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="mono-num text-[44px] font-semibold leading-none tracking-tighter">
            218
          </span>
          <span className="mono-num text-[14px] text-green">+14% vs prev</span>
        </div>
        <p className="mt-3 text-[14px] text-fg-muted">
          admin actions across keys, APIs, and members
        </p>
      </div>

      <div className="bg-surface px-8 py-10">
        <Eyebrow>Resources owned</Eyebrow>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="mono-num text-[44px] font-semibold leading-none tracking-tighter">
            47
          </span>
        </div>
        <p className="mt-3 text-[14px] text-fg-muted">
          12 keys · 2 APIs · 33 integrations and policies
        </p>
      </div>

      <div className="bg-surface px-8 py-10">
        <Eyebrow>Last active</Eyebrow>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <span className="mono-num text-[44px] font-semibold leading-none tracking-tighter">
            2m
          </span>
        </div>
        <p className="mt-3 text-[14px] text-fg-muted">
          ago · London (lhr1) · 3 sessions live
        </p>
      </div>
    </section>
  );
}

/* =========================================================================
   SHARED PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
      {children}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  desc,
  right,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div className="flex flex-col gap-2">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-[22px] font-semibold leading-tight tracking-tight">
          {title}
        </h2>
        {desc && <p className="text-[14px] text-fg-muted">{desc}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

/* =========================================================================
   ACTIVITY
   ========================================================================= */

type ActionTone = "green" | "red" | "amber" | "muted" | "cyan";

const ACTIVITY: { ts: string; tone: ActionTone; verb: string; body: React.ReactNode }[] = [
  {
    ts: "10:38",
    tone: "muted",
    verb: "promoted",
    body: (
      <>
        deployment <code className="font-mono text-[12px] text-fg">v2.0.132</code>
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
        <Link to="/v2/key" className="font-mono text-[12px] text-fg hover:text-cyan">
          k_old_test_xx_42a
        </Link>{" "}
        <span className="text-fg-dim">· reason: rotated</span>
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
        <Link to="/v2/identity" className="font-mono text-[12px] text-fg hover:text-cyan">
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
        <code className="font-mono text-[12px] text-fg">s3://unkey-logs-prod</code>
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
        <code className="font-mono text-[12px] text-fg">key.revoked → slack#alerts</code>
      </>
    ),
  },
  {
    ts: "yesterday",
    tone: "muted",
    verb: "enabled",
    body: (
      <>
        SSO <span className="text-fg-dim">· okta · enforce on workspace</span>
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
        <Link to="/v2/api" className="font-mono text-[12px] text-fg hover:text-cyan">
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
        <Link to="/v2/key" className="font-mono text-[12px] text-fg hover:text-cyan">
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
        <Link to="/v2/identity" className="font-mono text-[12px] text-fg hover:text-cyan">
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
        KV namespace <code className="font-mono text-[12px] text-fg">test-cache</code>{" "}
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
        firewall rule <code className="font-mono text-[12px] text-fg">wf_03kx</code>{" "}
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
        from <span className="text-fg">London, UK</span>{" "}
        <span className="text-fg-dim">· new device · iPhone 16 Pro</span>
      </>
    ),
  },
];

function ActivitySection() {
  return (
    <section>
      <SectionHead
        eyebrow="Audit"
        title="Recent activity"
        desc="Last 15 actions taken by this member."
        right={
          <Link
            to="/v2/audit"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg"
          >
            Full log
          </Link>
        }
      />
      <ul className="overflow-hidden rounded-xl border border-line bg-surface">
        {ACTIVITY.map((e, i) => (
          <li
            key={i}
            className="grid grid-cols-[80px_18px_1fr] items-start gap-4 border-t border-line px-6 py-4 first:border-t-0 hover:bg-surface-2"
          >
            <span className="mono-num pt-1 text-[12px] text-fg-dim">{e.ts}</span>
            <span className="pt-2">
              <Dot tone={e.tone} />
            </span>
            <span className="text-[14px] leading-relaxed">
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

/* =========================================================================
   RESOURCES
   ========================================================================= */

function ResourcesSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Ownership"
        title="Resources owned"
        desc="APIs, keys, and integrations created by this member."
        right={<span className="font-mono text-[12px] text-fg-muted">47 total</span>}
      />

      <div className="flex flex-col gap-8">
        <ResourceTable label="APIs">
          <div className="grid grid-cols-[1fr_160px_80px_80px] items-center gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
            <span>Name</span>
            <span>ID</span>
            <span className="text-right">Keys</span>
            <span className="text-right">Created</span>
          </div>
          {[
            { name: "billing-portal", id: "api_9wQv…", keys: 17, created: "2d ago" },
            { name: "staging-api", id: "api_8nRq…", keys: 412, created: "Jan 28" },
          ].map((r) => (
            <Link
              key={r.id}
              to="/v2/api"
              className="grid grid-cols-[1fr_160px_80px_80px] items-center gap-6 border-b border-line px-6 py-4 last:border-b-0 hover:bg-surface-2"
            >
              <span className="text-[14px] font-medium">{r.name}</span>
              <span className="font-mono text-[12px] text-fg-dim">{r.id}</span>
              <span className="mono-num text-right text-[13px] text-fg">{r.keys}</span>
              <span className="text-right font-mono text-[12px] text-fg-muted">
                {r.created}
              </span>
            </Link>
          ))}
        </ResourceTable>

        <ResourceTable label="Top keys issued">
          <div className="grid grid-cols-[1fr_180px_100px] items-center gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
            <span>Key</span>
            <span>API</span>
            <span className="text-right">Status · last used</span>
          </div>
          {[
            { id: "k_old_test_xx_42a", api: "production-api", state: "revoked", lastUsed: "—" },
            { id: "k_dashboard_int", api: "production-api", state: "active", lastUsed: "12m" },
            { id: "k_billing_demo_v3", api: "billing-portal", state: "active", lastUsed: "2h" },
            { id: "k_ratelimit_test", api: "staging-api", state: "stale", lastUsed: "3d" },
            { id: "k_perkinsjr_local", api: "staging-api", state: "active", lastUsed: "yesterday" },
          ].map((k) => (
            <Link
              key={k.id}
              to="/v2/key"
              className="grid grid-cols-[1fr_180px_100px] items-center gap-6 border-b border-line px-6 py-4 last:border-b-0 hover:bg-surface-2"
            >
              <span className="font-mono text-[13px] text-fg">{k.id}</span>
              <span className="font-mono text-[12px] text-fg-muted">{k.api}</span>
              <span className="flex items-center justify-end gap-2 text-right">
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.1em] ${
                    k.state === "revoked"
                      ? "text-red"
                      : k.state === "stale"
                      ? "text-amber"
                      : "text-green"
                  }`}
                >
                  {k.state}
                </span>
                <span className="font-mono text-[12px] text-fg-dim">· {k.lastUsed}</span>
              </span>
            </Link>
          ))}
        </ResourceTable>

        <ResourceTable label="Integrations connected">
          <div className="grid grid-cols-[1fr_140px_100px] items-center gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
            <span>Destination</span>
            <span>Kind</span>
            <span className="text-right">Created</span>
          </div>
          {[
            { name: "Slack · #alerts", kind: "Slack", created: "yesterday" },
            { name: "S3 · unkey-logs-prod", kind: "S3", created: "today" },
            { name: "Datadog · prod-org", kind: "Datadog", created: "1w ago" },
          ].map((i) => (
            <div
              key={i.name}
              className="grid grid-cols-[1fr_140px_100px] items-center gap-6 border-b border-line px-6 py-4 last:border-b-0"
            >
              <span className="text-[14px]">{i.name}</span>
              <span className="font-mono text-[12px] text-fg-muted">{i.kind}</span>
              <span className="text-right font-mono text-[12px] text-fg-dim">
                {i.created}
              </span>
            </div>
          ))}
        </ResourceTable>
      </div>
    </section>
  );
}

function ResourceTable({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <Eyebrow>{label}</Eyebrow>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {children}
      </div>
    </div>
  );
}

/* =========================================================================
   AUTH
   ========================================================================= */

function AuthSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Security"
        title="Authentication"
        desc="How this member signs in and how their account is protected."
      />

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
        <StatBlock
          label="Two-factor"
          value="TOTP"
          tone="green"
          detail="Enabled · authenticator app"
        />
        <StatBlock
          label="Recovery codes"
          value="8 / 10"
          detail="unused · last regenerated 42d ago"
        />
        <StatBlock
          label="Password"
          value="42d"
          detail="since last change"
        />
      </div>

      <div className="mt-8">
        <Eyebrow>Login methods</Eyebrow>
        <ul className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
          {[
            { name: "GitHub OAuth", id: "@perkinsjr", primary: true },
            { name: "Okta SSO", id: "unkey.okta.com", primary: false },
            { name: "Email + password", id: "fallback only", disabled: true },
          ].map((m) => (
            <li
              key={m.name}
              className="flex items-center justify-between gap-6 border-b border-line px-6 py-4 last:border-b-0"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[14px] font-medium text-fg">{m.name}</span>
                <span className="font-mono text-[12px] text-fg-dim">{m.id}</span>
              </div>
              {m.primary ? (
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-green">
                  primary
                </span>
              ) : m.disabled ? (
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
                  off
                </span>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
                  linked
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function StatBlock({
  label,
  value,
  detail,
  tone,
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "green" | "amber" | "red";
}) {
  const valueCls =
    tone === "green"
      ? "text-green"
      : tone === "amber"
      ? "text-amber"
      : tone === "red"
      ? "text-red"
      : "text-fg";
  return (
    <div className="bg-surface px-8 py-8">
      <Eyebrow>{label}</Eyebrow>
      <div
        className={`mono-num mt-3 text-[28px] font-semibold leading-none tracking-tight ${valueCls}`}
      >
        {value}
      </div>
      <p className="mt-3 text-[13px] text-fg-muted">{detail}</p>
    </div>
  );
}

/* =========================================================================
   SESSIONS
   ========================================================================= */

function SessionsSection() {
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
    <section>
      <SectionHead
        eyebrow="Devices"
        title="Active sessions"
        desc="Three devices are currently signed in."
        right={<span className="font-mono text-[12px] text-fg-muted">3 live</span>}
      />

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {sessions.map((s) => (
          <li
            key={s.ip}
            className="flex flex-col gap-4 rounded-xl border border-line bg-surface px-6 py-6"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="text-[15px] font-medium leading-tight">{s.device}</span>
              {s.current && (
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-green">
                  this session
                </span>
              )}
            </div>
            <div className="flex flex-col gap-1.5 font-mono text-[12px] text-fg-muted">
              <span>{s.ip}</span>
              <span className="text-fg-dim">{s.geo}</span>
              <span className="text-fg-dim">last seen {s.last}</span>
            </div>
            {!s.current && (
              <button className="mt-1 self-start rounded-md border border-line-strong bg-surface-2 px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
                Revoke session
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* =========================================================================
   PERMISSIONS
   ========================================================================= */

function PermissionsSection() {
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
    <section>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <Eyebrow>Access</Eyebrow>
          <h2 className="text-[22px] font-semibold leading-tight tracking-tight">
            Effective permissions
          </h2>
          <p className="text-[14px] text-fg-muted">
            Resolved from role <span className="text-amber">admin</span> + groups{" "}
            <code className="font-mono text-[13px] text-fg">eng</code>{" "}
            <code className="font-mono text-[13px] text-fg">on-call</code>
          </p>
        </div>
        <a
          href="#"
          className="shrink-0 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg"
        >
          Manage roles
        </a>
      </div>

      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
        {perms.map((p) => (
          <li
            key={p.label}
            className="flex items-center justify-between gap-4 bg-surface px-6 py-4 text-[14px]"
          >
            <span className={p.on ? "text-fg" : "text-fg-dim"}>{p.label}</span>
            {p.on ? (
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-green">
                granted
              </span>
            ) : (
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
                {p.source}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* =========================================================================
   PROFILE
   ========================================================================= */

function ProfileSection() {
  const rows: [string, React.ReactNode][] = [
    ["Full name", "James Perkins"],
    ["Username", "perkinsjr"],
    ["Email", <a href="mailto:james@unkey.com" className="hover:text-cyan">james@unkey.com</a>],
    ["Role", <span className="text-amber">Admin</span>],
    ["Joined", "Jan 14, 2026"],
    ["Source", "GitHub OAuth"],
    ["Timezone", "Europe/London (UTC+0)"],
    ["Language", "English (en-GB)"],
    ["Avatar override", <span className="text-fg-dim">none · using GitHub</span>],
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Profile"
        title="Account details"
        desc="Identity and locale settings sourced from GitHub OAuth."
        right={
          <a
            href="#"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg"
          >
            Edit profile
          </a>
        }
      />
      <dl className="overflow-hidden rounded-xl border border-line bg-surface">
        {rows.map(([k, v]) => (
          <div
            key={k}
            className="grid grid-cols-[200px_1fr] items-baseline gap-6 border-b border-line px-6 py-4 last:border-b-0"
          >
            <dt className="text-[13px] text-fg-muted">{k}</dt>
            <dd className="text-[14px] text-fg">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* =========================================================================
   DANGER
   ========================================================================= */

function DangerSection() {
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
    <section>
      <SectionHead
        eyebrow="Caution"
        title="Danger zone"
        desc="Destructive actions. Owner approval is required for the last item."
      />
      <ul className="overflow-hidden rounded-xl border border-red/30 bg-red/[0.03]">
        {actions.map((a) => (
          <li
            key={a.label}
            className="flex items-center justify-between gap-6 border-b border-red/15 px-6 py-5 last:border-b-0"
          >
            <div className="min-w-0 flex flex-col gap-1">
              <span className="text-[14px] font-medium text-fg">{a.label}</span>
              <span className="text-[13px] text-fg-muted">{a.desc}</span>
            </div>
            <button
              className={`shrink-0 rounded-md border px-4 py-2 text-[13px] font-medium ${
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
    </section>
  );
}
