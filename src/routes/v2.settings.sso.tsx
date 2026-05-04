import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/sso")({
  component: SsoPage,
});

function SsoPage() {
  return (
    <div className="flex min-w-0 flex-col gap-16 pb-24">
      <Header />
      <Insight />
      <Section
        eyebrow="Identity provider"
        title="Okta"
        description="Tenant, enforcement and provisioning behaviour for new sign-ins."
      >
        <ProviderBlock />
      </Section>

      <Section
        eyebrow="Endpoints"
        title="SAML metadata"
        description="Service-provider values for your IdP, plus the IdP values we trust in return."
      >
        <SamlMetadata />
      </Section>

      <Section
        eyebrow="Access policy"
        title="Restrictions"
        description="Where SSO logins are accepted from and how long sessions stay valid."
      >
        <Restrictions />
      </Section>

      <Section
        eyebrow="Provisioning"
        title="SCIM"
        description="Auto-create, update and deactivate users and map Okta groups to Unkey roles."
      >
        <ScimSection />
      </Section>

      <Section
        eyebrow="Activity"
        title="Recent SSO logins"
        description="Last 10 events from auth.unkey.com — full history lives in the audit log."
      >
        <RecentLogins />
      </Section>

      <Section
        eyebrow="Diagnostics"
        title="Test SSO"
        description="Validate the SAML round-trip without granting a session."
      >
        <TestSso />
      </Section>
    </div>
  );
}

function Header() {
  return (
    <section className="flex flex-col gap-6">
      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
        Settings · Authentication
      </div>
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <h1 className="text-[26px] font-semibold leading-[1.1] tracking-tight text-fg">
            SSO &amp; SAML
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            Federate workspace access through your identity provider. Users sign in with
            their corporate account; provisioning and roles flow from Okta.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2">
            Download metadata XML
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Test SSO
          </button>
        </div>
      </div>
    </section>
  );
}

function Insight() {
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      <Stat
        label="Status"
        value="Healthy"
        tone="green"
        sub="all checks passing · 7 tests in a row"
      />
      <Stat label="Provider" value="Okta" sub="chronark.okta.com · since Feb 14, 2026" />
      <Stat label="Users via SCIM" value="8 / 8" sub="last sync 38s ago" mono />
      <Stat
        label="Force-SSO"
        value="Off"
        tone="amber"
        sub="password login still permitted"
      />
    </section>
  );
}

function Stat({
  label,
  value,
  sub,
  tone,
  mono,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "green" | "amber";
  mono?: boolean;
}) {
  const valueColor =
    tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div className="flex flex-col gap-3 bg-surface px-6 py-6">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        {label}
      </div>
      <div
        className={`text-[24px] font-semibold leading-none tracking-tight ${valueColor} ${
          mono ? "mono-num font-mono" : ""
        }`}
      >
        {value}
      </div>
      <div className="text-[13px] text-fg-muted">{sub}</div>
    </div>
  );
}

function Section({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr] lg:gap-16">
      <div className="flex flex-col gap-3">
        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
          {eyebrow}
        </div>
        <h2 className="text-[18px] font-semibold leading-tight tracking-tight text-fg">
          {title}
        </h2>
        <p className="text-[13px] leading-relaxed text-fg-muted">{description}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function ProviderBlock() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span
            className="grid size-12 shrink-0 place-items-center rounded-lg font-mono text-[18px] font-semibold text-white"
            style={{ background: "#007DC1" }}
          >
            O
          </span>
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-[16px] font-medium text-fg">Okta</h3>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-green">
                <span className="size-1.5 rounded-full bg-green" />
                configured
              </span>
            </div>
            <div className="mt-1.5 font-mono text-[13px] text-fg-muted">
              chronark.okta.com
            </div>
          </div>
        </div>
        <button className="shrink-0 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg hover:bg-surface-2">
          Reconfigure
        </button>
      </div>

      <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
        <KeyValue label="Domain" value="chronark.com" mono />
        <ToggleRow
          title="Force-SSO"
          desc="Block password login"
          on={false}
          warn
        />
        <ToggleRow
          title="JIT provisioning"
          desc="Auto-create users on login"
          on
        />
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Default role for new users
          </div>
          <select className="mt-3 w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-[14px] text-fg">
            <option>viewer</option>
            <option>developer</option>
            <option>admin</option>
            <option>billing</option>
          </select>
          <div className="mt-2 text-[13px] text-fg-muted">
            Applied to JIT-provisioned users only.
          </div>
        </div>
      </div>
    </div>
  );
}

function KeyValue({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        {label}
      </div>
      <div
        className={`mt-3 text-[16px] text-fg ${mono ? "mono-num font-mono text-[15px]" : ""}`}
      >
        {value}
      </div>
    </div>
  );
}

function ToggleRow({
  title,
  desc,
  on,
  warn,
}: {
  title: string;
  desc: string;
  on: boolean;
  warn?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-6">
      <div className="min-w-0">
        <div className="text-[14px] font-medium text-fg">{title}</div>
        <div className="mt-1 text-[13px] text-fg-muted">
          {desc}
          {warn && !on && <span className="ml-1.5 text-amber">· recommended on</span>}
        </div>
      </div>
      <button
        className={`relative mt-1 inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          on ? "bg-fg" : "bg-line-strong"
        }`}
      >
        <span
          className={`inline-block size-4 rounded-full bg-canvas transition-transform ${
            on ? "translate-x-4" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function SamlMetadata() {
  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Service provider · Unkey
          </div>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[12px] text-fg hover:bg-surface-2">
            Re-upload IDP metadata
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <Copyable k="entity ID" v="urn:auth:unkey:ws_8nR2TqWfPa9d" />
          <Copyable k="ACS URL" v="https://auth.unkey.com/saml/ws_8nR2TqWfPa9d/acs" />
          <Copyable k="SLS URL" v="https://auth.unkey.com/saml/ws_8nR2TqWfPa9d/sls" />
          <Copyable
            k="name id format"
            v="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"
          />
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Identity provider · Okta
        </div>
        <div className="flex flex-col gap-2">
          <Copyable k="entity ID" v="http://www.okta.com/exk5fG9aZxNqL2pVm" />
          <Copyable
            k="SSO URL"
            v="https://chronark.okta.com/app/saml/sso/exk5fG9aZxNqL2pVm"
          />
          <Copyable
            k="cert SHA-256"
            v="A1:B2:C3:D4:E5:F6:78:90:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:A1:B2:C3:D4:E5:F6:78:90"
          />
          <Copyable k="signing cert" v="X.509 · valid until Apr 22, 2027" />
        </div>
        <div className="flex items-center gap-2 pt-1">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[12px] text-fg hover:bg-surface-2">
            Download metadata XML
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[12px] text-fg hover:bg-surface-2">
            Copy URL
          </button>
          <span className="ml-auto font-mono text-[11px] text-fg-dim">
            last updated 14d ago
          </span>
        </div>
      </div>
    </div>
  );
}

function Copyable({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-line bg-surface px-3 py-2.5">
      <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        {k}
      </span>
      <code className="min-w-0 flex-1 truncate font-mono text-[13px] text-fg">{v}</code>
      <button
        className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted hover:text-fg"
        title="Copy"
      >
        copy
      </button>
    </div>
  );
}

function Restrictions() {
  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Domains allowed
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {["chronark.com", "unkey.com", "unkeyed.dev"].map((d) => (
            <span
              key={d}
              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[13px] text-fg"
            >
              {d}
            </span>
          ))}
          <button className="rounded-md border border-dashed border-line-strong px-2.5 py-1 font-mono text-[12px] text-fg-dim hover:text-fg">
            + add domain
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            IP allowlist · SSO endpoint
          </div>
          <button className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted hover:text-fg">
            + add CIDR
          </button>
        </div>
        <div className="flex flex-col">
          {[
            { ip: "10.0.0.0/8", label: "corp-vpn" },
            { ip: "73.42.18.0/24", label: "office-iad" },
            { ip: "203.0.113.0/29", label: "remote-eng" },
          ].map((r, i) => (
            <div
              key={r.ip}
              className={`flex items-center justify-between py-3 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span className="mono-num font-mono text-[14px] text-fg">{r.ip}</span>
              <span className="font-mono text-[12px] text-fg-dim">{r.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Session lifetime
          </div>
          <div className="mt-3 mono-num font-mono text-[24px] font-semibold leading-none tracking-tight text-fg">
            8h
          </div>
          <div className="mt-2 text-[13px] text-fg-muted">
            Re-authenticate on idle &gt; 30m
          </div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Step-up MFA
          </div>
          <div className="mt-3 text-[18px] font-medium leading-tight text-fg">
            Required for billing
          </div>
          <div className="mt-2 text-[13px] text-fg-muted">webauthn or okta-verify</div>
        </div>
      </div>
    </div>
  );
}

function ScimSection() {
  return (
    <div className="flex flex-col gap-12">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-green">
          <span className="size-1.5 rounded-full bg-green" />
          syncing · last 38s ago
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[12px] text-fg hover:bg-surface-2">
          View setup guide
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Connection
        </div>
        <div className="flex flex-col gap-2">
          <Copyable k="SCIM URL" v="https://auth.unkey.com/scim/v2/ws_8nR2TqWfPa9d" />
          <div className="flex items-center gap-3 rounded-md border border-line bg-surface px-3 py-2.5">
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
              bearer
            </span>
            <code className="min-w-0 flex-1 truncate font-mono text-[13px] text-fg">
              scim_8nR2…••••••••••••••••••••
            </code>
            <button className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted hover:text-fg">
              reveal
            </button>
            <button className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted hover:text-fg">
              copy
            </button>
            <button className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-amber hover:text-fg">
              rotate
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-x-8 gap-y-2">
        <SyncStat label="Last sync" value="38s" suffix="ago" />
        <SyncStat label="Users synced" value="8 / 8" />
        <SyncStat label="Groups synced" value="4" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Recent sync log
        </div>
        <div className="flex flex-col">
          {[
            {
              ts: "10:42:18",
              action: "user.update · andreas@chronark.com → role=admin",
              tone: "ok" as const,
            },
            {
              ts: "10:38:22",
              action: "user.create · max@chronark.com (group=engineering)",
              tone: "ok" as const,
            },
            {
              ts: "10:31:04",
              action: "group.update · on-call → +2 members",
              tone: "ok" as const,
            },
            {
              ts: "10:14:11",
              action: "user.deactivate · jess@chronark.com",
              tone: "ok" as const,
            },
            {
              ts: "09:58:42",
              action: "schema.warn · enterprise extension missing department",
              tone: "warn" as const,
            },
          ].map((l, i) => {
            const tone = l.tone === "ok" ? "text-fg-muted" : "text-amber";
            const dot = l.tone === "ok" ? "bg-fg-dim" : "bg-amber";
            return (
              <div
                key={i}
                className={`grid grid-cols-[80px_1fr_70px] items-center gap-4 py-3 font-mono text-[13px] ${
                  i > 0 ? "border-t border-line" : ""
                }`}
              >
                <span className="text-fg-dim">{l.ts}</span>
                <span className={`truncate ${tone}`}>{l.action}</span>
                <span
                  className={`inline-flex items-center justify-end gap-1.5 text-[11px] uppercase tracking-[0.14em] ${tone}`}
                >
                  <span className={`size-1.5 rounded-full ${dot}`} />
                  {l.tone}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Group → role mapping
          </div>
          <span className="font-mono text-[11px] text-fg-dim">
            12 users mapped across 4 groups
          </span>
        </div>
        <div className="flex flex-col">
          {[
            { g: "okta-admins", r: "admin", n: 2 },
            { g: "engineering", r: "developer", n: 5 },
            { g: "on-call", r: "incident-responder", n: 4 },
            { g: "finance", r: "billing", n: 1 },
          ].map((m, i) => (
            <div
              key={m.g}
              className={`grid grid-cols-[1fr_24px_1fr_40px] items-center gap-4 py-3 font-mono text-[14px] ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="text-fg">{m.g}</span>
                <span className="font-mono text-[11px] text-fg-dim">{m.n}</span>
              </span>
              <span className="text-center text-fg-dim">→</span>
              <span className="text-fg">{m.r}</span>
              <span className="text-right">
                <button className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim hover:text-red">
                  remove
                </button>
              </span>
            </div>
          ))}
        </div>

        <div className="mt-2 flex flex-col gap-3 rounded-md border border-line bg-surface p-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Add new mapping
          </div>
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <select className="flex-1 rounded-md border border-line-strong bg-canvas px-3 py-2 text-[13px] text-fg">
              <option>select okta group…</option>
              <option>support</option>
              <option>data-eng</option>
              <option>contractors</option>
            </select>
            <span className="hidden font-mono text-[13px] text-fg-dim sm:inline">→</span>
            <select className="flex-1 rounded-md border border-line-strong bg-canvas px-3 py-2 text-[13px] text-fg">
              <option>viewer</option>
              <option>developer</option>
              <option>admin</option>
              <option>billing</option>
            </select>
            <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
              Add mapping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SyncStat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: string;
  suffix?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        {label}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="mono-num font-mono text-[20px] font-semibold leading-none tracking-tight text-fg">
          {value}
        </span>
        {suffix && (
          <span className="font-mono text-[12px] text-fg-dim">{suffix}</span>
        )}
      </div>
    </div>
  );
}

type Login = {
  ts: string;
  user: string;
  idp: string;
  ip: string;
  geo: string;
  status: "success" | "mfa-failed" | "expired-session" | "denied";
};

const LOGINS: Login[] = [
  {
    ts: "10:42:18",
    user: "andreas@chronark.com",
    idp: "okta",
    ip: "73.42.18.221",
    geo: "Munich, DE",
    status: "success",
  },
  {
    ts: "10:38:11",
    user: "max@chronark.com",
    idp: "okta",
    ip: "194.99.12.9",
    geo: "Berlin, DE",
    status: "success",
  },
  {
    ts: "10:32:48",
    user: "alex@chronark.com",
    idp: "okta",
    ip: "13.52.18.0",
    geo: "San Francisco, US",
    status: "success",
  },
  {
    ts: "10:18:22",
    user: "intern@chronark.com",
    idp: "okta",
    ip: "82.114.21.4",
    geo: "Vienna, AT",
    status: "mfa-failed",
  },
  {
    ts: "09:58:14",
    user: "jess@chronark.com",
    idp: "okta",
    ip: "73.42.18.221",
    geo: "Munich, DE",
    status: "expired-session",
  },
  {
    ts: "09:42:18",
    user: "andreas@chronark.com",
    idp: "okta",
    ip: "73.42.18.221",
    geo: "Munich, DE",
    status: "success",
  },
  {
    ts: "09:21:08",
    user: "lukas@chronark.com",
    idp: "okta",
    ip: "62.18.4.18",
    geo: "Vienna, AT",
    status: "success",
  },
  {
    ts: "08:48:11",
    user: "former@chronark.com",
    idp: "okta",
    ip: "203.0.113.4",
    geo: "—",
    status: "denied",
  },
  {
    ts: "08:14:42",
    user: "ops@chronark.com",
    idp: "okta",
    ip: "10.0.4.18",
    geo: "vpn-corp",
    status: "success",
  },
  {
    ts: "07:42:08",
    user: "data@chronark.com",
    idp: "okta",
    ip: "13.52.18.4",
    geo: "San Francisco, US",
    status: "success",
  },
];

function RecentLogins() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Last 10 events
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[12px] text-fg hover:bg-surface-2">
          Open audit log →
        </button>
      </div>
      <div className="grid grid-cols-[88px_1fr_140px_120px] items-center gap-4 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        <span>time</span>
        <span>user · ip · geo</span>
        <span>idp</span>
        <span className="text-right">status</span>
      </div>
      {LOGINS.map((l, i) => {
        const tone =
          l.status === "success"
            ? "text-green"
            : l.status === "expired-session"
              ? "text-fg-dim"
              : l.status === "mfa-failed"
                ? "text-amber"
                : "text-red";
        const dot =
          l.status === "success"
            ? "bg-green"
            : l.status === "expired-session"
              ? "bg-fg-dim"
              : l.status === "mfa-failed"
                ? "bg-amber"
                : "bg-red";
        return (
          <div
            key={i}
            className={`grid grid-cols-[88px_1fr_140px_120px] items-center gap-4 py-4 ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <span className="mono-num font-mono text-[13px] text-fg-dim">{l.ts}</span>
            <div className="min-w-0">
              <div className="truncate font-mono text-[14px] text-fg">{l.user}</div>
              <div className="mt-1 truncate font-mono text-[12px] text-fg-dim">
                {l.ip} · {l.geo}
              </div>
            </div>
            <span className="font-mono text-[13px] text-fg-muted">{l.idp}</span>
            <span
              className={`inline-flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] ${tone}`}
            >
              <span className={`size-1.5 rounded-full ${dot}`} />
              {l.status}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function TestSso() {
  const checks: [string, string, string][] = [
    ["Authentication response valid", "ok", "issuer matched, status:Success"],
    ["Signature verified", "ok", "RSA-SHA256 against IdP cert"],
    ["User attributes parsed", "ok", "email, name.firstName, groups"],
    ["NameID format expected", "ok", "emailAddress"],
    ["Time skew", "ok", "0.4s · within 5 min skew"],
    ["Audience restriction", "ok", "matches SP entity ID"],
  ];
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-green">
          All checks passed · last test 2m ago
        </div>
        <p className="text-[16px] leading-relaxed text-fg">
          Your IdP configuration is healthy. The last 7 tests succeeded; a synthetic
          monitor re-runs this round-trip every 24 hours.
        </p>
        <button className="self-start rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Run test now
        </button>
      </div>

      <div className="grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2">
        {checks.map(([t, s, d]) => (
          <div key={t} className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-green">
              <span className="size-1.5 rounded-full bg-green" />
              {t}
            </div>
            <div className="text-[13px] text-fg-muted">{d}</div>
            <div className="font-mono text-[11px] text-fg-dim">status · {s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
