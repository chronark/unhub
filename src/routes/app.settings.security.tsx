import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/security")({
  component: SecurityPage,
});

function SecurityPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <PostureCard />
      <TwoFactorCard />
      <LoginMethodsCard />
      <SessionsCard />
      <IpAllowlistCard />
      <PasswordPolicyCard />
      <SuspiciousActivityCard />
      <DeviceApprovalCallout />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.1] tracking-tighter">Security</h2>
        <div className="mt-1.5 text-xs text-fg-muted">
          2FA, sessions, login methods, IP allowlists, password policy
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link
          to="/app/audit"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          ↗ Audit log
        </Link>
        <a
          href="#"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          Docs
        </a>
      </div>
    </section>
  );
}

/* =========================================================================
   POSTURE
   ========================================================================= */

const POSTURE_CHECKS: { label: string; ok: boolean; sub: string; warn?: boolean }[] = [
  { label: "2FA enforced", ok: true, sub: "All members must complete TOTP / WebAuthn at sign-in" },
  { label: "Password policy strong", ok: true, sub: "Min 12 chars · breach list · 90-day rotation" },
  { label: "IP allowlist configured", ok: true, sub: "8 CIDRs across dashboard + management API" },
  { label: "SSO configured", ok: true, sub: "Okta SAML 2.0 · 3 of 5 members linked" },
  { label: "Audit retention 1y", ok: true, sub: "Pro plan retention applied · 47,212 events stored" },
  { label: "Secret rotation enforced", ok: true, sub: "API tokens rotate every 90 days · webhook secrets every 30" },
  { label: "Suspicious-login blocking", ok: true, sub: "Block sign-ins from new ASNs + impossible-travel" },
  {
    label: "Device approval",
    ok: false,
    warn: true,
    sub: "Admin approval before a new device can complete sign-in — recommended",
  },
];

function PostureCard() {
  const total = POSTURE_CHECKS.length;
  const passed = POSTURE_CHECKS.filter((c) => c.ok).length;
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[280px_1fr]">
        <div className="flex flex-col justify-between bg-surface px-6 py-5">
          <div>
            <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
              Posture
            </div>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-green/30 bg-green/[0.08] px-2.5 py-1 text-[11px] font-medium text-green">
              <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
              Strong
            </div>
            <div className="mono-num mt-4 flex items-baseline gap-1.5">
              <span className="text-[36px] font-semibold leading-none tracking-tighter">{passed}</span>
              <span className="text-[16px] text-fg-muted">/ {total}</span>
            </div>
            <div className="mt-1 text-[11px] text-fg-muted">controls passing</div>
          </div>
          <div className="mt-4 text-[11px] leading-relaxed text-fg-muted">
            One control still recommended. Reach <span className="text-fg">8/8</span> to qualify
            workspace for the <span className="text-fg">Hardened</span> badge.
          </div>
        </div>
        <div className="bg-surface px-6 py-4">
          <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
            {POSTURE_CHECKS.map((c) => (
              <div key={c.label} className="flex items-start gap-2.5 bg-surface py-2.5 pr-3">
                <span
                  className={`mt-px flex size-4 shrink-0 items-center justify-center rounded-full font-mono text-[10px] ${
                    c.ok
                      ? "bg-green/15 text-green"
                      : c.warn
                        ? "bg-amber/15 text-amber"
                        : "bg-red/15 text-red"
                  }`}
                >
                  {c.ok ? "✓" : c.warn ? "!" : "✕"}
                </span>
                <div className="min-w-0">
                  <div
                    className={`text-[12px] font-medium ${c.ok ? "text-fg" : c.warn ? "text-amber" : "text-fg"}`}
                  >
                    {c.label}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-fg-muted">{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   2FA
   ========================================================================= */

const TFA_METHODS: { id: string; label: string; sub: string; on: boolean; recommended?: boolean }[] = [
  { id: "totp", label: "TOTP authenticator app", sub: "1Password, Authy, Google Authenticator, etc.", on: true },
  { id: "webauthn", label: "WebAuthn / Passkey", sub: "Hardware key or platform passkey · phishing-resistant", on: true, recommended: true },
  { id: "sms", label: "SMS code", sub: "Disabled — SMS is not phishing-resistant", on: false },
  { id: "recovery", label: "Recovery codes", sub: "10 single-use codes · regenerate after use", on: true },
];

const TFA_MEMBERS: { user: string; status: "enrolled" | "missing"; method?: string; enrolledAt?: string }[] = [
  { user: "chronark", status: "enrolled", method: "TOTP + Passkey", enrolledAt: "Mar 14, 2026" },
  { user: "perkinsjr", status: "enrolled", method: "Passkey", enrolledAt: "Mar 14, 2026" },
  { user: "gerhard", status: "enrolled", method: "TOTP", enrolledAt: "Mar 22, 2026" },
  { user: "mike-wendland", status: "enrolled", method: "Passkey", enrolledAt: "Mar 28, 2026" },
  { user: "Flo4604", status: "missing" },
];

function TwoFactorCard() {
  const enrolled = TFA_MEMBERS.filter((m) => m.status === "enrolled").length;
  const total = TFA_MEMBERS.length;
  return (
    <Card title="Two-factor authentication" sub="Require a second factor for every workspace sign-in.">
      <Row label="Enforce 2FA" hint="Members who haven't enrolled cannot sign in until they do.">
        <div className="flex items-center gap-3">
          <Toggle on />
          <span className="font-mono text-[10px] uppercase tracking-wider text-green">enabled</span>
          <span className="text-[11px] text-fg-muted">
            since <span className="text-fg">Mar 14, 2026</span> · enforced by chronark
          </span>
        </div>
      </Row>
      <Row label="Allowed methods" hint="Members may pick any enabled method.">
        <div className="flex flex-col gap-2">
          {TFA_METHODS.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between rounded-md border border-line-strong bg-surface px-3 py-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[12px] font-medium">
                  {m.label}
                  {m.recommended && (
                    <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-green">
                      recommended
                    </span>
                  )}
                </div>
                <div className="mt-0.5 text-[11px] text-fg-muted">{m.sub}</div>
              </div>
              <Toggle on={m.on} />
            </div>
          ))}
        </div>
      </Row>
      <Row label="Enrollment" hint="One member is missing 2FA — sign-in is blocked until they enroll.">
        <div className="rounded-md border border-line-strong bg-surface">
          <div className="flex items-center justify-between border-b border-line bg-surface-2 px-3 py-2">
            <div className="flex items-center gap-2 text-[12px]">
              <span className="mono-num text-fg">{enrolled}</span>
              <span className="text-fg-muted">/ {total} members enrolled</span>
              <span className="text-fg-dim">·</span>
              <span className="text-amber">1 missing</span>
            </div>
            <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:bg-canvas hover:text-fg">
              Bulk-enroll prompt
            </button>
          </div>
          {TFA_MEMBERS.map((m) => (
            <div
              key={m.user}
              className="flex items-center justify-between border-b border-line px-3 py-2 text-[12px] last:border-b-0"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-fg">{m.user}</span>
                {m.method && <span className="text-[11px] text-fg-muted">· {m.method}</span>}
                {m.enrolledAt && (
                  <span className="text-[11px] text-fg-dim">· enrolled {m.enrolledAt}</span>
                )}
              </div>
              {m.status === "enrolled" ? (
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-green">
                  <span className="size-1 rounded-full bg-green" />
                  enrolled
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-amber">
                  <span className="size-1 rounded-full bg-amber" />
                  missing
                </span>
              )}
            </div>
          ))}
        </div>
      </Row>
      <Row label="Recovery codes" hint="Single-use codes that bypass 2FA when the device is lost.">
        <div className="flex items-center gap-2">
          <span className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted">
            10 codes generated · 7 unused
          </span>
          <a href="#" className="text-[12px] text-fg underline decoration-fg-dim underline-offset-2 hover:decoration-fg">
            Regenerate codes
          </a>
        </div>
      </Row>
    </Card>
  );
}

/* =========================================================================
   LOGIN METHODS
   ========================================================================= */

const LOGIN_METHODS: {
  id: string;
  label: string;
  sub: string;
  on: boolean;
  configured?: string;
  lastUsed?: string;
  audit?: string;
}[] = [
  {
    id: "password",
    label: "Email + password",
    sub: "Classic credentials with workspace password policy",
    on: true,
    lastUsed: "12 minutes ago by Flo4604",
    audit: "auth.password_login",
  },
  {
    id: "sso",
    label: "SSO (SAML)",
    sub: "Okta — entity id okta-chronark-prod",
    on: true,
    configured: "Okta · auto-provisioning ON · JIT roles",
    lastUsed: "now by gerhard",
    audit: "auth.sso_login",
  },
  {
    id: "github",
    label: "GitHub OAuth",
    sub: "Recommended for engineering members",
    on: true,
    lastUsed: "4 hours ago by chronark",
    audit: "auth.oauth_login (provider=github)",
  },
  {
    id: "google",
    label: "Google OAuth",
    sub: "Restricted to chronark-team.unkey.com domain",
    on: true,
    lastUsed: "yesterday by perkinsjr",
    audit: "auth.oauth_login (provider=google)",
  },
  {
    id: "magic",
    label: "Magic link",
    sub: "Disabled — incompatible with workspace 2FA enforcement",
    on: false,
    audit: "auth.magic_link",
  },
];

function LoginMethodsCard() {
  return (
    <Card title="Login methods" sub="What members can use to authenticate into this workspace.">
      <div className="-m-px overflow-hidden rounded-lg border border-line">
        {LOGIN_METHODS.map((m, i) => (
          <div
            key={m.id}
            className={`grid grid-cols-[1fr_auto] items-start gap-4 bg-surface px-4 py-3 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[13px] font-medium">
                {m.label}
                {m.configured && (
                  <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
                    configured
                  </span>
                )}
              </div>
              <div className="mt-0.5 text-[11px] text-fg-muted">{m.sub}</div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-fg-dim">
                {m.configured && (
                  <span>
                    <span className="text-fg-muted">config:</span> {m.configured}
                  </span>
                )}
                {m.lastUsed && (
                  <span>
                    <span className="text-fg-muted">last used:</span> {m.lastUsed}
                  </span>
                )}
                {m.audit && (
                  <span>
                    <span className="text-fg-muted">audit event:</span>{" "}
                    <code className="font-mono text-fg-muted">{m.audit}</code>
                  </span>
                )}
              </div>
            </div>
            <Toggle on={m.on} />
          </div>
        ))}
      </div>
    </Card>
  );
}

/* =========================================================================
   ACTIVE SESSIONS
   ========================================================================= */

const SESSIONS: {
  device: string;
  os: string;
  browser: string;
  ip: string;
  geo: string;
  region: string;
  lastActive: string;
  current?: boolean;
}[] = [
  {
    device: "MacBook Pro 16",
    os: "macOS 15.4",
    browser: "Chrome 132",
    ip: "84.124.32.18",
    geo: "Berlin, DE",
    region: "iad1 edge",
    lastActive: "now",
    current: true,
  },
  {
    device: "iPhone 15 Pro",
    os: "iOS 18.3",
    browser: "Safari Mobile",
    ip: "84.124.32.18",
    geo: "Berlin, DE",
    region: "fra1 edge",
    lastActive: "12 minutes ago",
  },
  {
    device: "on-call homelab",
    os: "Linux 6.8 (NixOS 24.11)",
    browser: "Firefox 134",
    ip: "203.0.113.42",
    geo: "Frankfurt, DE",
    region: "fra1 edge",
    lastActive: "3 hours ago",
  },
  {
    device: "Air M3",
    os: "macOS 15.4",
    browser: "Arc 1.62",
    ip: "84.124.32.18",
    geo: "Berlin, DE",
    region: "iad1 edge",
    lastActive: "yesterday",
  },
];

function SessionsCard() {
  return (
    <Card
      title="Active sessions"
      sub="Devices currently signed in as chronark."
      action={
        <button className="rounded-md border border-red/30 bg-surface px-3 py-1.5 text-[12px] font-medium text-red hover:bg-red/[0.06]">
          Sign out everywhere
        </button>
      }
    >
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-[1.4fr_1fr_1.2fr_1fr_120px_80px] gap-3 border-b border-line bg-surface-2 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>device</span>
          <span>os / browser</span>
          <span>ip</span>
          <span>location</span>
          <span>last active</span>
          <span className="text-right">action</span>
        </div>
        {SESSIONS.map((s) => (
          <div
            key={s.device + s.ip + s.lastActive}
            className="grid grid-cols-[1.4fr_1fr_1.2fr_1fr_120px_80px] items-center gap-3 border-b border-line bg-surface px-3 py-2.5 text-[12px] last:border-b-0 hover:bg-surface-2"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 truncate">
                <span className="truncate font-medium">{s.device}</span>
                {s.current && (
                  <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-green">
                    this session
                  </span>
                )}
              </div>
            </div>
            <div className="text-[11px] text-fg-muted">
              <div>{s.os}</div>
              <div className="text-fg-dim">{s.browser}</div>
            </div>
            <span className="font-mono text-[11px] text-fg">{s.ip}</span>
            <div className="text-[11px] text-fg-muted">
              <div>{s.geo}</div>
              <div className="text-fg-dim">{s.region}</div>
            </div>
            <span className="font-mono text-[10px] text-fg-muted mono-num">{s.lastActive}</span>
            <div className="text-right">
              {s.current ? (
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">—</span>
              ) : (
                <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:bg-red/[0.06] hover:text-red">
                  sign out
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* =========================================================================
   IP ALLOWLISTS
   ========================================================================= */

const DASHBOARD_CIDRS: { cidr: string; label: string; addedBy: string; addedAt: string }[] = [
  { cidr: "84.124.32.0/24", label: "Berlin office (Mietshaus)", addedBy: "chronark", addedAt: "Jan 18, 2026" },
  { cidr: "203.0.113.0/28", label: "On-call homelab (Frankfurt)", addedBy: "chronark", addedAt: "Feb 02, 2026" },
  { cidr: "198.51.100.0/24", label: "Remote — perkinsjr (Manchester)", addedBy: "perkinsjr", addedAt: "Feb 14, 2026" },
  { cidr: "10.84.0.0/16", label: "Cloudflare WARP corp tunnel", addedBy: "gerhard", addedAt: "Mar 02, 2026" },
];

const MGMT_CIDRS: { cidr: string; label: string; addedBy: string; addedAt: string; restricted?: boolean }[] = [
  { cidr: "84.124.32.0/28", label: "Berlin office only (no guest VLAN)", addedBy: "chronark", addedAt: "Jan 18, 2026", restricted: true },
  { cidr: "203.0.113.0/28", label: "On-call homelab (Frankfurt)", addedBy: "chronark", addedAt: "Feb 02, 2026" },
  { cidr: "192.30.252.0/22", label: "GitHub Actions (managed range)", addedBy: "gerhard", addedAt: "Feb 22, 2026" },
  { cidr: "140.82.112.0/20", label: "GitHub Actions (managed range)", addedBy: "gerhard", addedAt: "Feb 22, 2026" },
];

function IpAllowlistCard() {
  return (
    <Card
      title="IP allowlists"
      sub="Block sign-in / management API calls from outside these CIDRs."
      action={
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          {DASHBOARD_CIDRS.length + MGMT_CIDRS.length} entries
        </span>
      }
    >
      <div className="mb-3 inline-flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        <button className="inline-flex items-center gap-1.5 rounded bg-surface-2 px-3 py-1 text-[12px] font-medium text-fg">
          Dashboard
          <span className="font-mono text-[10px] text-fg-dim">{DASHBOARD_CIDRS.length}</span>
        </button>
        <button className="inline-flex items-center gap-1.5 rounded px-3 py-1 text-[12px] font-medium text-fg-muted hover:text-fg">
          Management API
          <span className="font-mono text-[10px] text-fg-dim">{MGMT_CIDRS.length}</span>
        </button>
      </div>

      <CidrTable
        rows={DASHBOARD_CIDRS}
        kind="dashboard"
        note="Applies to dashboard sign-ins. SSO providers must originate from one of these ranges."
      />

      <div className="mt-6">
        <div className="mb-2 flex items-baseline justify-between">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
            Management API
          </div>
          <div className="text-[11px] text-fg-muted">
            stricter — only office, on-call homelab, and CI ranges
          </div>
        </div>
        <CidrTable
          rows={MGMT_CIDRS}
          kind="api"
          note="Tokens called from outside these ranges are rejected with 403 even if otherwise valid."
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 rounded-md border border-line-strong bg-surface p-3 lg:grid-cols-[160px_1fr_1fr_120px]">
        <input
          placeholder="0.0.0.0/0"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[12px] text-fg outline-none placeholder:text-fg-dim focus:border-fg-muted"
        />
        <input
          placeholder="Label (e.g. New York office)"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg outline-none placeholder:text-fg-dim focus:border-fg-muted"
        />
        <select className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg outline-none focus:border-fg-muted">
          <option>Apply to: Dashboard</option>
          <option>Apply to: Management API</option>
          <option>Apply to: Both</option>
        </select>
        <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[12px] font-semibold text-canvas hover:bg-fg/90">
          + Add CIDR
        </button>
      </div>
    </Card>
  );
}

function CidrTable({
  rows,
  kind,
  note,
}: {
  rows: { cidr: string; label: string; addedBy: string; addedAt: string; restricted?: boolean }[];
  kind: "dashboard" | "api";
  note: string;
}) {
  return (
    <div>
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-[200px_1fr_140px_120px_80px] gap-3 border-b border-line bg-surface-2 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>cidr</span>
          <span>label</span>
          <span>added by</span>
          <span>added</span>
          <span className="text-right">action</span>
        </div>
        {rows.map((r) => (
          <div
            key={kind + r.cidr}
            className="grid grid-cols-[200px_1fr_140px_120px_80px] items-center gap-3 border-b border-line bg-surface px-3 py-2.5 text-[12px] last:border-b-0 hover:bg-surface-2"
          >
            <span className="font-mono text-[11px] text-fg">{r.cidr}</span>
            <div className="flex min-w-0 items-center gap-2 truncate">
              <span className="truncate text-fg-muted">{r.label}</span>
              {r.restricted && (
                <span className="rounded border border-amber/30 bg-amber/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">
                  strict
                </span>
              )}
            </div>
            <span className="font-mono text-[11px] text-fg-muted">{r.addedBy}</span>
            <span className="font-mono text-[11px] text-fg-muted mono-num">{r.addedAt}</span>
            <div className="text-right">
              <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:bg-red/[0.06] hover:text-red">
                remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-1.5 text-[11px] text-fg-dim">{note}</div>
    </div>
  );
}

/* =========================================================================
   PASSWORD POLICY
   ========================================================================= */

const POLICY_RULES: { label: string; value: string; on: boolean }[] = [
  { label: "Minimum length", value: "12 characters", on: true },
  { label: "Require uppercase letter", value: "A–Z", on: true },
  { label: "Require lowercase letter", value: "a–z", on: true },
  { label: "Require digit", value: "0–9", on: true },
  { label: "Require symbol", value: "! @ # $ % ^ & * ( )", on: true },
  { label: "Prohibit reuse", value: "last 8 passwords blocked", on: true },
  { label: "Maximum age", value: "90 days · email at 75", on: true },
  { label: "Breach-list checking", value: "haveibeenpwned · 600M known leaks", on: true },
];

function PasswordPolicyCard() {
  return (
    <Card title="Password policy" sub="Applied to email + password sign-ins. SSO bypass policy when configured.">
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {POLICY_RULES.map((r, i) => (
            <div
              key={r.label}
              className={`flex items-start justify-between gap-3 border-line bg-surface px-3 py-2.5 text-[12px] ${
                i > 0 ? "border-t" : ""
              } sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(odd)]:border-r`}
            >
              <div className="min-w-0">
                <div className="text-[12px] font-medium">{r.label}</div>
                <div className="mt-0.5 font-mono text-[10px] text-fg-muted">{r.value}</div>
              </div>
              <Toggle on={r.on} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 text-[11px] text-fg-muted">
        <span>Last edited Mar 14, 2026 by chronark</span>
        <span className="text-fg-dim">·</span>
        <a href="#" className="text-fg underline decoration-fg-dim underline-offset-2 hover:decoration-fg">
          View policy diff
        </a>
      </div>
    </Card>
  );
}

/* =========================================================================
   SUSPICIOUS ACTIVITY
   ========================================================================= */

const SUSPICIOUS: {
  ts: string;
  user: string;
  ip: string;
  geo: string;
  body: string;
  level: "info" | "warn" | "alert";
}[] = [
  { ts: "10:14", user: "Flo4604", ip: "162.158.20.41", geo: "Singapore", body: "Sign-in blocked — IP outside dashboard allowlist", level: "alert" },
  { ts: "09:42", user: "Flo4604", ip: "162.158.20.41", geo: "Singapore", body: "Failed login (3rd attempt within 60s)", level: "alert" },
  { ts: "09:41", user: "Flo4604", ip: "162.158.20.41", geo: "Singapore", body: "Failed login (2nd attempt)", level: "warn" },
  { ts: "09:40", user: "Flo4604", ip: "162.158.20.41", geo: "Singapore", body: "Failed login (1st attempt)", level: "warn" },
  { ts: "yesterday", user: "perkinsjr", ip: "82.40.118.2", geo: "Manchester, GB", body: "New device approved · Chrome 132 · macOS 15.4", level: "info" },
  { ts: "yesterday", user: "chronark", ip: "84.124.32.18", geo: "Berlin, DE", body: "Password rotated (90-day policy)", level: "info" },
  { ts: "2 days ago", user: "gerhard", ip: "10.84.0.42", geo: "Berlin, DE (WARP)", body: "Recovery code consumed during sign-in", level: "warn" },
  { ts: "3 days ago", user: "chronark", ip: "84.124.32.18", geo: "Berlin, DE", body: "Suspicious-login model: low score (0.04) · allowed", level: "info" },
  { ts: "5 days ago", user: "—", ip: "45.227.255.190", geo: "Tashkent, UZ", body: "Brute-force lockout · 12 attempts in 30s · IP banned 24h", level: "alert" },
  { ts: "1 week ago", user: "Flo4604", ip: "84.124.32.18", geo: "Berlin, DE", body: "Password reset requested — link emailed", level: "info" },
];

function SuspiciousActivityCard() {
  return (
    <Card
      title="Suspicious activity"
      sub="Last 10 events. Full history in the audit log."
      action={
        <Link
          to="/app/audit"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2"
        >
          ↗ Audit
        </Link>
      }
    >
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-[80px_120px_140px_140px_1fr] gap-3 border-b border-line bg-surface-2 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>time</span>
          <span>user</span>
          <span>ip</span>
          <span>geo</span>
          <span>event</span>
        </div>
        {SUSPICIOUS.map((s, i) => (
          <div
            key={i}
            className="grid grid-cols-[80px_120px_140px_140px_1fr] items-center gap-3 border-b border-line bg-surface px-3 py-2 text-[12px] last:border-b-0 hover:bg-surface-2"
          >
            <span className="font-mono text-[10px] text-fg-muted mono-num">{s.ts}</span>
            <span className="font-mono text-[11px] text-fg">{s.user}</span>
            <span className="font-mono text-[11px] text-fg-muted">{s.ip}</span>
            <span className="text-[11px] text-fg-muted">{s.geo}</span>
            <span
              className={`text-[12px] ${
                s.level === "alert" ? "text-red" : s.level === "warn" ? "text-amber" : "text-fg-muted"
              }`}
            >
              {s.body}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* =========================================================================
   DEVICE APPROVAL CALLOUT
   ========================================================================= */

function DeviceApprovalCallout() {
  return (
    <section className="flex items-start gap-3 rounded-xl border border-amber/30 bg-amber/[0.04] px-4 py-3">
      <span className="mt-px text-amber">⚠</span>
      <div className="flex-1 text-[12px] leading-relaxed text-fg-muted">
        <div className="text-[13px] font-medium text-fg">Device approval — not enabled</div>
        <div className="mt-0.5">
          Require admin approval before a new device can complete sign-in. Pairs with 2FA — even with valid
          credentials and a second factor, an unrecognized device must wait for an admin to confirm. The
          last <span className="text-fg">7</span> sessions on this workspace originated from{" "}
          <span className="text-fg">3</span> distinct devices, so the user-facing impact is small.
        </div>
      </div>
      <button className="shrink-0 rounded-md border border-amber bg-amber px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-amber/90">
        Enable device approval
      </button>
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Card({
  title,
  sub,
  action,
  children,
}: {
  title: string;
  sub?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-line bg-surface px-6 py-5">
      <div className="mb-4 flex items-end justify-between border-b border-line pb-3">
        <div>
          <h3 className="text-[15px] font-semibold tracking-tight">{title}</h3>
          {sub && <div className="mt-0.5 text-[12px] text-fg-muted">{sub}</div>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function Row({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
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

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={`relative inline-flex h-[18px] w-[32px] shrink-0 items-center rounded-full border transition-colors ${
        on ? "border-green/40 bg-green/20" : "border-line-strong bg-surface-2"
      }`}
    >
      <span
        className={`block size-3 rounded-full transition-transform ${
          on ? "translate-x-[15px] bg-green" : "translate-x-[2px] bg-fg-dim"
        }`}
      />
    </span>
  );
}
