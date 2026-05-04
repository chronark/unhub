import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/security")({
  component: SecurityPage,
});

function SecurityPage() {
  return (
    <div className="flex min-w-0 flex-col gap-16 pb-24">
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
    <section className="flex flex-col gap-8">
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            Settings
          </div>
          <h2 className="mt-3 text-[28px] font-semibold leading-[1.05] tracking-tight">
            Security
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            How members sign in to this workspace, and the controls that keep an attacker out
            even if a credential leaks.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/v2/audit"
            className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
          >
            Audit log
          </Link>
          <a
            href="#"
            className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
          >
            Docs
          </a>
        </div>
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
    <Section
      eyebrow="Posture"
      title="One control away from the Hardened badge"
      sub="Workspace-wide controls Unkey checks against your tenant on every deploy."
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[260px_1fr]">
        <div className="flex flex-col gap-5">
          <div className="mono-num flex items-baseline gap-2">
            <span className="text-[64px] font-semibold leading-none tracking-tight">{passed}</span>
            <span className="text-[18px] text-fg-muted">/ {total}</span>
          </div>
          <div className="text-[13px] text-fg-muted">controls passing</div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-green/[0.08] px-2.5 py-1 text-[11px] font-medium text-green">
            <span className="size-1.5 rounded-full bg-green" />
            Strong posture
          </div>
          <p className="text-[13px] leading-relaxed text-fg-muted">
            Reach <span className="text-fg">8/8</span> to qualify this workspace for the{" "}
            <span className="text-fg">Hardened</span> badge.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-x-10">
          {POSTURE_CHECKS.map((c) => (
            <li key={c.label} className="flex items-start gap-3">
              <span
                className={`mt-[3px] flex size-4 shrink-0 items-center justify-center rounded-full font-mono text-[10px] ${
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
                  className={`text-[13px] font-medium ${c.warn ? "text-amber" : "text-fg"}`}
                >
                  {c.label}
                </div>
                <div className="mt-1 text-[12px] leading-relaxed text-fg-muted">{c.sub}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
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
    <Section
      eyebrow="Two-factor"
      title="2FA is enforced for every sign-in"
      sub="Members who haven't enrolled cannot sign in until they do."
    >
      <Field
        label="Enforcement"
        hint="Enabled by chronark on Mar 14, 2026."
      >
        <div className="flex items-center gap-3">
          <Toggle on />
          <span className="font-mono text-[11px] uppercase tracking-wider text-green">enabled</span>
        </div>
      </Field>

      <Field
        label="Allowed methods"
        hint="Members may pick any enabled method."
      >
        <ul className="flex flex-col gap-1">
          {TFA_METHODS.map((m) => (
            <li
              key={m.id}
              className="flex items-center justify-between gap-4 py-3 first:pt-0"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[14px] font-medium">
                  {m.label}
                  {m.recommended && (
                    <span className="rounded bg-green/[0.08] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-green">
                      recommended
                    </span>
                  )}
                </div>
                <div className="mt-1 text-[13px] text-fg-muted">{m.sub}</div>
              </div>
              <Toggle on={m.on} />
            </li>
          ))}
        </ul>
      </Field>

      <Field
        label="Enrollment"
        hint={
          <>
            <span className="mono-num text-fg">{enrolled}</span> of {total} members enrolled.{" "}
            <span className="text-amber">1 missing</span> — sign-in blocked until they enroll.
          </>
        }
        action={
          <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
            Bulk-enroll prompt
          </button>
        }
      >
        <ul className="flex flex-col">
          {TFA_MEMBERS.map((m) => (
            <li
              key={m.user}
              className="flex items-center justify-between gap-3 border-t border-line py-3 first:border-t-0 first:pt-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-mono text-[13px] text-fg">{m.user}</span>
                {m.method && (
                  <span className="text-[12px] text-fg-muted">{m.method}</span>
                )}
                {m.enrolledAt && (
                  <span className="font-mono text-[11px] text-fg-dim mono-num">
                    {m.enrolledAt}
                  </span>
                )}
              </div>
              {m.status === "enrolled" ? (
                <span className="font-mono text-[10px] uppercase tracking-wider text-green">
                  enrolled
                </span>
              ) : (
                <span className="font-mono text-[10px] uppercase tracking-wider text-amber">
                  missing
                </span>
              )}
            </li>
          ))}
        </ul>
      </Field>

      <Field
        label="Recovery codes"
        hint="Single-use codes that bypass 2FA when the device is lost."
      >
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono text-[13px] text-fg-muted">
            10 generated · <span className="text-fg">7 unused</span>
          </span>
          <a
            href="#"
            className="text-[13px] text-fg underline decoration-fg-dim underline-offset-4 hover:decoration-fg"
          >
            Regenerate codes
          </a>
        </div>
      </Field>
    </Section>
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
    <Section
      eyebrow="Login methods"
      title="Four ways in, all gated by 2FA"
      sub="What members can use to authenticate into this workspace."
    >
      <ul className="flex flex-col">
        {LOGIN_METHODS.map((m) => (
          <li
            key={m.id}
            className="grid grid-cols-[1fr_auto] items-start gap-6 border-t border-line py-6 first:border-t-0 first:pt-0"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[16px] font-medium">
                {m.label}
                {m.configured && (
                  <span className="rounded bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                    configured
                  </span>
                )}
              </div>
              <div className="mt-1 text-[13px] text-fg-muted">{m.sub}</div>
              <dl className="mt-4 grid grid-cols-1 gap-y-2 sm:grid-cols-[120px_1fr] sm:gap-x-6 sm:gap-y-1.5">
                {m.configured && (
                  <>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                      Config
                    </dt>
                    <dd className="text-[12px] text-fg-muted">{m.configured}</dd>
                  </>
                )}
                {m.lastUsed && (
                  <>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                      Last used
                    </dt>
                    <dd className="text-[12px] text-fg-muted">{m.lastUsed}</dd>
                  </>
                )}
                {m.audit && (
                  <>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                      Audit event
                    </dt>
                    <dd>
                      <code className="font-mono text-[12px] text-fg-muted">{m.audit}</code>
                    </dd>
                  </>
                )}
              </dl>
            </div>
            <Toggle on={m.on} />
          </li>
        ))}
      </ul>
    </Section>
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
    <Section
      eyebrow="Active sessions"
      title="Four devices currently signed in as chronark"
      sub="All from trusted IPs. Sign out remotely if a device is lost."
      action={
        <button className="rounded-md px-3 py-1.5 text-[13px] font-medium text-red hover:bg-red/[0.06]">
          Sign out everywhere
        </button>
      }
    >
      <table className="w-full table-fixed">
        <thead>
          <tr className="border-b border-line">
            <th className="w-[32%] py-3 pr-4 text-left font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
              Device
            </th>
            <th className="w-[26%] py-3 pr-4 text-left font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
              IP / location
            </th>
            <th className="w-[22%] py-3 pr-4 text-left font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
              Last active
            </th>
            <th className="w-[20%] py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
              {" "}
            </th>
          </tr>
        </thead>
        <tbody>
          {SESSIONS.map((s) => (
            <tr
              key={s.device + s.ip + s.lastActive}
              className="border-b border-line last:border-b-0"
            >
              <td className="py-5 pr-4 align-top">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-medium">{s.device}</span>
                  {s.current && (
                    <span className="rounded bg-green/[0.08] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-green">
                      this session
                    </span>
                  )}
                </div>
                <div className="mt-1 text-[12px] text-fg-muted">
                  {s.os} · {s.browser}
                </div>
              </td>
              <td className="py-5 pr-4 align-top">
                <div className="font-mono text-[13px] text-fg mono-num">{s.ip}</div>
                <div className="mt-1 text-[12px] text-fg-muted">
                  {s.geo} · <span className="text-fg-dim">{s.region}</span>
                </div>
              </td>
              <td className="py-5 pr-4 align-top">
                <span className="font-mono text-[13px] text-fg-muted mono-num">
                  {s.lastActive}
                </span>
              </td>
              <td className="py-5 text-right align-top">
                {s.current ? (
                  <span className="font-mono text-[11px] text-fg-dim">—</span>
                ) : (
                  <button className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-red">
                    Sign out
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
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
    <Section
      eyebrow="IP allowlists"
      title={`${DASHBOARD_CIDRS.length + MGMT_CIDRS.length} CIDRs gate dashboard and API access`}
      sub="Sign-ins and management API calls from outside these ranges are rejected."
    >
      <CidrGroup
        title="Dashboard"
        rows={DASHBOARD_CIDRS}
        kind="dashboard"
        note="Applies to dashboard sign-ins. SSO providers must originate from one of these ranges."
      />

      <CidrGroup
        title="Management API"
        rows={MGMT_CIDRS}
        kind="api"
        note="Stricter than dashboard — only office, on-call homelab, and CI ranges. Tokens called from outside are rejected with 403 even if otherwise valid."
      />

      <div className="mt-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          Add CIDR
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[180px_1fr_180px_120px]">
          <input
            placeholder="0.0.0.0/0"
            className="rounded-md border border-line bg-surface px-3 py-2 font-mono text-[13px] text-fg outline-none placeholder:text-fg-dim focus:border-fg-muted"
          />
          <input
            placeholder="Label (e.g. New York office)"
            className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg outline-none placeholder:text-fg-dim focus:border-fg-muted"
          />
          <select className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg outline-none focus:border-fg-muted">
            <option>Dashboard</option>
            <option>Management API</option>
            <option>Both</option>
          </select>
          <button className="rounded-md bg-fg px-3 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Add CIDR
          </button>
        </div>
      </div>
    </Section>
  );
}

function CidrGroup({
  title,
  rows,
  kind,
  note,
}: {
  title: string;
  rows: { cidr: string; label: string; addedBy: string; addedAt: string; restricted?: boolean }[];
  kind: "dashboard" | "api";
  note: string;
}) {
  return (
    <div className="mt-10 first:mt-0">
      <div className="flex items-baseline justify-between gap-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          {title}
          <span className="ml-2 text-fg-dim mono-num">{rows.length}</span>
        </div>
      </div>
      <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-fg-muted">{note}</p>

      <table className="mt-5 w-full table-fixed">
        <thead>
          <tr className="border-b border-line">
            <th className="w-[32%] py-3 pr-4 text-left font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
              CIDR
            </th>
            <th className="w-[40%] py-3 pr-4 text-left font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
              Label
            </th>
            <th className="w-[20%] py-3 pr-4 text-left font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
              Added
            </th>
            <th className="w-[8%] py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
              {" "}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={kind + r.cidr} className="border-b border-line last:border-b-0">
              <td className="py-4 pr-4 align-top">
                <span className="font-mono text-[13px] text-fg mono-num">{r.cidr}</span>
              </td>
              <td className="py-4 pr-4 align-top">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] text-fg">{r.label}</span>
                  {r.restricted && (
                    <span className="rounded bg-amber/[0.08] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
                      strict
                    </span>
                  )}
                </div>
              </td>
              <td className="py-4 pr-4 align-top">
                <div className="font-mono text-[12px] text-fg-muted">{r.addedBy}</div>
                <div className="mt-0.5 font-mono text-[11px] text-fg-dim mono-num">
                  {r.addedAt}
                </div>
              </td>
              <td className="py-4 text-right align-top">
                <button className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-red">
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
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
    <Section
      eyebrow="Password policy"
      title="All eight rules active for password sign-ins"
      sub="SSO bypasses these rules when configured."
      action={
        <span className="text-[12px] text-fg-muted">
          Edited Mar 14, 2026 ·{" "}
          <a
            href="#"
            className="text-fg underline decoration-fg-dim underline-offset-4 hover:decoration-fg"
          >
            Diff
          </a>
        </span>
      }
    >
      <ul className="grid grid-cols-1 gap-y-1 sm:grid-cols-2 sm:gap-x-12">
        {POLICY_RULES.map((r) => (
          <li
            key={r.label}
            className="flex items-start justify-between gap-4 border-b border-line py-4 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
          >
            <div className="min-w-0">
              <div className="text-[14px] font-medium">{r.label}</div>
              <div className="mt-1 font-mono text-[12px] text-fg-muted">{r.value}</div>
            </div>
            <Toggle on={r.on} />
          </li>
        ))}
      </ul>
    </Section>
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
    <Section
      eyebrow="Suspicious activity"
      title="Three alerts this morning, all from one user"
      sub="Last 10 events. Full history in the audit log."
      action={
        <Link
          to="/v2/audit"
          className="rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] font-medium hover:bg-surface-2"
        >
          Audit
        </Link>
      }
    >
      <table className="w-full table-fixed">
        <thead>
          <tr className="border-b border-line">
            <th className="w-[14%] py-3 pr-4 text-left font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
              When
            </th>
            <th className="w-[22%] py-3 pr-4 text-left font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
              Who / where
            </th>
            <th className="w-[64%] py-3 text-left font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
              Event
            </th>
          </tr>
        </thead>
        <tbody>
          {SUSPICIOUS.map((s, i) => (
            <tr key={i} className="border-b border-line last:border-b-0">
              <td className="py-4 pr-4 align-top">
                <span className="font-mono text-[12px] text-fg-muted mono-num">{s.ts}</span>
              </td>
              <td className="py-4 pr-4 align-top">
                <div className="font-mono text-[13px] text-fg">{s.user}</div>
                <div className="mt-1 font-mono text-[11px] text-fg-muted mono-num">{s.ip}</div>
                <div className="mt-0.5 text-[11px] text-fg-dim">{s.geo}</div>
              </td>
              <td className="py-4 align-top">
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-[7px] size-1.5 shrink-0 rounded-full ${
                      s.level === "alert"
                        ? "bg-red"
                        : s.level === "warn"
                          ? "bg-amber"
                          : "bg-fg-dim"
                    }`}
                  />
                  <span
                    className={`text-[13px] leading-relaxed ${
                      s.level === "alert"
                        ? "text-red"
                        : s.level === "warn"
                          ? "text-amber"
                          : "text-fg-muted"
                    }`}
                  >
                    {s.body}
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}

/* =========================================================================
   DEVICE APPROVAL CALLOUT
   ========================================================================= */

function DeviceApprovalCallout() {
  return (
    <section className="border-t border-amber/30 pt-8">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
        Recommended next step
      </div>
      <div className="mt-3 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-2xl">
          <h3 className="text-[20px] font-semibold tracking-tight">
            Enable device approval to reach 8/8
          </h3>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            Require admin approval before a new device can complete sign-in. Pairs with 2FA — even
            with valid credentials and a second factor, an unrecognized device must wait for an
            admin to confirm. The last <span className="text-fg">7</span> sessions on this
            workspace originated from <span className="text-fg">3</span> distinct devices, so the
            user-facing impact is small.
          </p>
        </div>
        <button className="shrink-0 rounded-md bg-amber px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-amber/90">
          Enable device approval
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Section({
  eyebrow,
  title,
  sub,
  action,
  children,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            {eyebrow}
          </div>
          <h3 className="mt-3 text-[18px] font-semibold leading-tight tracking-tight">{title}</h3>
          {sub && (
            <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{sub}</p>
          )}
        </div>
        {action}
      </div>
      <div className="flex flex-col gap-10">{children}</div>
    </section>
  );
}

function Field({
  label,
  hint,
  action,
  children,
}: {
  label: string;
  hint?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[220px_1fr] lg:gap-12">
      <div className="flex flex-col gap-1">
        <div className="text-[14px] font-medium text-fg">{label}</div>
        {hint && <div className="text-[12px] leading-relaxed text-fg-muted">{hint}</div>}
        {action && <div className="mt-2">{action}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={`relative inline-flex h-[18px] w-[32px] shrink-0 items-center rounded-full transition-colors ${
        on ? "bg-green/30" : "bg-surface-2"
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
