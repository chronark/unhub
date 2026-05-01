import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/sso")({
  component: SsoPage,
});

function SsoPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <StatusCard />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SamlMetadata />
        <Restrictions />
      </div>
      <ScimSection />
      <RecentLogins />
      <TestSso />
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.1] tracking-tighter">SSO &amp; SAML</h2>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span>Configured with <span className="text-fg">Okta</span></span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">8</span> users provisioned via SCIM</span>
          <span className="text-fg-dim">·</span>
          <span>domain <code className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[10px] text-fg">chronark.com</code></span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Metadata XML</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Test SSO</button>
      </div>
    </section>
  );
}

function StatusCard() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-start justify-between gap-4 px-5 py-4">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-md font-mono text-[16px] font-semibold text-white" style={{ background: "#007DC1" }}>O</span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[14px] font-medium text-fg">Okta</h3>
              <span className="inline-flex items-center gap-1 rounded-full border border-green/30 bg-green/[0.05] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
                <span className="size-1 rounded-full bg-green" />
                configured
              </span>
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-fg-muted">tenant chronark.okta.com · enabled Feb 14, 2026</div>
          </div>
        </div>
        <button className="shrink-0 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Reconfigure</button>
      </div>

      <div className="grid grid-cols-1 divide-line border-t border-line lg:grid-cols-4 lg:divide-x">
        <Row title="Domain restrictions" value="chronark.com" mono />
        <Toggle title="Force-SSO" desc="Block password login" on={false} warn />
        <Toggle title="JIT provisioning" desc="Auto-create on login" on />
        <div className="px-5 py-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">default role · new users</div>
          <select className="mt-1.5 w-full rounded-md border border-line-strong bg-surface px-2 py-1.5 text-[12px] text-fg">
            <option>viewer</option>
            <option>developer</option>
            <option>admin</option>
            <option>billing</option>
          </select>
          <div className="mt-1 font-mono text-[10px] text-fg-dim">applied to JIT-provisioned users only</div>
        </div>
      </div>
    </section>
  );
}

function Row({ title, value, mono }: { title: string; value: string; mono?: boolean }) {
  return (
    <div className="px-5 py-3.5">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{title}</div>
      <div className={`mt-1 ${mono ? "font-mono text-[12px] text-fg" : "text-[12px] text-fg"}`}>{value}</div>
    </div>
  );
}

function Toggle({ title, desc, on, warn }: { title: string; desc: string; on: boolean; warn?: boolean }) {
  return (
    <div className="flex items-center justify-between px-5 py-3.5">
      <div className="min-w-0">
        <div className="text-[12px] font-medium text-fg">{title}</div>
        <div className="mt-0.5 text-[11px] text-fg-muted">
          {desc}
          {warn && !on && <span className="ml-1.5 text-amber">· recommended on</span>}
        </div>
      </div>
      <button className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${on ? "bg-fg" : "bg-line-strong"}`}>
        <span className={`inline-block size-3 rounded-full bg-canvas transition-transform ${on ? "translate-x-3.5" : "translate-x-0.5"}`} />
      </button>
    </div>
  );
}

function SamlMetadata() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <h3 className="text-[13px] font-medium">SAML metadata</h3>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Re-upload IDP metadata</button>
      </div>

      <div className="border-b border-line p-5">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">service provider · Unkey</div>
        <div className="mt-2 flex flex-col gap-1.5 text-[11px]">
          <Copyable k="entity ID" v="urn:auth:unkey:ws_8nR2TqWfPa9d" />
          <Copyable k="ACS URL" v="https://auth.unkey.com/saml/ws_8nR2TqWfPa9d/acs" />
          <Copyable k="SLS URL" v="https://auth.unkey.com/saml/ws_8nR2TqWfPa9d/sls" />
          <Copyable k="name id format" v="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" />
        </div>
      </div>

      <div className="p-5">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">identity provider · Okta</div>
        <div className="mt-2 flex flex-col gap-1.5 text-[11px]">
          <Copyable k="entity ID" v="http://www.okta.com/exk5fG9aZxNqL2pVm" />
          <Copyable k="SSO URL" v="https://chronark.okta.com/app/saml/sso/exk5fG9aZxNqL2pVm" />
          <Copyable k="cert SHA-256" v="A1:B2:C3:D4:E5:F6:78:90:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:A1:B2:C3:D4:E5:F6:78:90" />
          <Copyable k="signing cert" v="X.509 · valid until Apr 22, 2027" />
        </div>
        <div className="mt-3 flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Download metadata XML</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⧉ Copy URL</button>
          <span className="ml-auto font-mono text-[10px] text-fg-dim">last updated 14d ago</span>
        </div>
      </div>
    </section>
  );
}

function Copyable({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center gap-2 rounded border border-line bg-surface-2 px-2.5 py-1.5">
      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-fg-dim">{k}</span>
      <code className="min-w-0 flex-1 truncate font-mono text-[11px] text-fg">{v}</code>
      <button className="shrink-0 text-fg-muted hover:text-fg" title="Copy">⧉</button>
    </div>
  );
}

function Restrictions() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <h3 className="text-[13px] font-medium">Restrictions</h3>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Edit</button>
      </div>
      <div className="p-5">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">domains allowed</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["chronark.com", "unkey.com", "unkeyed.dev"].map((d) => (
            <span key={d} className="rounded border border-line-strong bg-surface-2 px-2 py-px font-mono text-[11px] text-fg">{d}</span>
          ))}
          <button className="rounded border border-dashed border-line-strong px-2 py-px font-mono text-[10px] text-fg-dim hover:text-fg">+ add</button>
        </div>

        <div className="mt-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">IP allowlist · SSO endpoint</div>
        <div className="mt-2 flex flex-col gap-1 rounded border border-line bg-surface-2 p-2 font-mono text-[11px]">
          <div className="flex items-center justify-between"><span className="text-fg">10.0.0.0/8</span><span className="text-[10px] text-fg-dim">corp-vpn</span></div>
          <div className="flex items-center justify-between"><span className="text-fg">73.42.18.0/24</span><span className="text-[10px] text-fg-dim">office-iad</span></div>
          <div className="flex items-center justify-between"><span className="text-fg">203.0.113.0/29</span><span className="text-[10px] text-fg-dim">remote-eng</span></div>
          <button className="mt-1 self-start rounded border border-dashed border-line-strong px-2 py-px font-mono text-[10px] text-fg-dim hover:text-fg">+ add CIDR</button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-[11px]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">session lifetime</div>
            <div className="mt-1 font-mono text-[12px] text-fg">8h</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">re-authenticate on idle &gt; 30m</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">step-up MFA</div>
            <div className="mt-1 font-mono text-[12px] text-fg">required for billing</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">webauthn or okta-verify</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScimSection() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">SCIM provisioning</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Auto-create, update and deactivate users from Okta</div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-green/30 bg-green/[0.05] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
          <span className="size-1 rounded-full bg-green" />
          syncing
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="flex flex-col gap-1.5 text-[11px]">
            <Copyable k="SCIM URL" v="https://auth.unkey.com/scim/v2/ws_8nR2TqWfPa9d" />
            <div className="flex items-center gap-2 rounded border border-line bg-surface-2 px-2.5 py-1.5">
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-fg-dim">bearer</span>
              <code className="min-w-0 flex-1 truncate font-mono text-[11px] text-fg">scim_8nR2…••••••••••••••••••••</code>
              <button className="text-fg-muted hover:text-fg" title="Reveal">👁</button>
              <button className="text-fg-muted hover:text-fg" title="Copy">⧉</button>
              <span className="text-fg-dim">·</span>
              <button className="font-mono text-[10px] uppercase tracking-wider text-amber hover:text-fg">Rotate</button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 text-[11px]">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">last sync</div>
              <div className="mt-1 font-mono text-[12px] text-fg">38s ago</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">users synced</div>
              <div className="mt-1 font-mono text-[12px] text-fg">8 / 8</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">groups synced</div>
              <div className="mt-1 font-mono text-[12px] text-fg">4</div>
            </div>
          </div>

          <div className="mt-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">recent sync log</div>
          <div className="mt-2 overflow-hidden rounded border border-line bg-surface-2">
            {[
              { ts: "10:42:18", action: "user.update · andreas@chronark.com → role=admin", tone: "ok" as const },
              { ts: "10:38:22", action: "user.create · max@chronark.com (group=engineering)", tone: "ok" as const },
              { ts: "10:31:04", action: "group.update · on-call → +2 members", tone: "ok" as const },
              { ts: "10:14:11", action: "user.deactivate · jess@chronark.com", tone: "ok" as const },
              { ts: "09:58:42", action: "schema.warn · enterprise extension missing department", tone: "warn" as const },
            ].map((l, i) => {
              const tone = l.tone === "ok" ? "text-fg-muted" : "text-amber";
              const dot = l.tone === "ok" ? "bg-fg-muted" : "bg-amber";
              return (
                <div key={i} className="grid grid-cols-[80px_1fr_50px] items-center gap-2 border-t border-line px-3 py-1.5 font-mono text-[11px] first:border-t-0">
                  <span className="text-fg-dim">{l.ts}</span>
                  <span className={`truncate ${tone}`}>{l.action}</span>
                  <span className={`inline-flex items-center justify-end gap-1 text-[10px] ${tone}`}>
                    <span className={`size-1 rounded-full ${dot}`} />
                    {l.tone}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">group → role mapping</div>
            <button className="rounded-md border border-line-strong bg-surface px-2 py-0.5 text-[11px] hover:bg-surface-2">+ Add mapping</button>
          </div>
          <div className="mt-2 overflow-hidden rounded border border-line">
            <div className="grid grid-cols-[1fr_60px_1fr_60px] gap-2 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
              <span>okta group</span>
              <span></span>
              <span>unkey role</span>
              <span className="text-right">remove</span>
            </div>
            {[
              { g: "okta-admins", r: "admin", n: 2 },
              { g: "engineering", r: "developer", n: 5 },
              { g: "on-call", r: "incident-responder", n: 4 },
              { g: "finance", r: "billing", n: 1 },
            ].map((m) => (
              <div key={m.g} className="grid grid-cols-[1fr_60px_1fr_60px] items-center gap-2 border-t border-line px-3 py-2 font-mono text-[11px] first:border-t-0">
                <span className="flex items-center gap-1.5">
                  <span className="text-fg">{m.g}</span>
                  <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-[9px] text-fg-dim">{m.n}</span>
                </span>
                <span className="text-center text-fg-dim">→</span>
                <span className="text-fg">{m.r}</span>
                <span className="text-right">
                  <button className="text-fg-dim hover:text-red">×</button>
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded border border-line bg-surface-2 p-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">add new mapping</div>
            <div className="mt-2 flex items-center gap-2">
              <select className="flex-1 rounded-md border border-line-strong bg-surface px-2 py-1 text-[11px]">
                <option>select okta group…</option>
                <option>support</option>
                <option>data-eng</option>
                <option>contractors</option>
              </select>
              <span className="font-mono text-[11px] text-fg-dim">→</span>
              <select className="flex-1 rounded-md border border-line-strong bg-surface px-2 py-1 text-[11px]">
                <option>viewer</option>
                <option>developer</option>
                <option>admin</option>
                <option>billing</option>
              </select>
              <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas hover:bg-fg/90">Add</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type Login = { ts: string; user: string; idp: string; ip: string; geo: string; status: "success" | "mfa-failed" | "expired-session" | "denied" };

const LOGINS: Login[] = [
  { ts: "10:42:18", user: "andreas@chronark.com", idp: "okta", ip: "73.42.18.221", geo: "Munich, DE", status: "success" },
  { ts: "10:38:11", user: "max@chronark.com", idp: "okta", ip: "194.99.12.9", geo: "Berlin, DE", status: "success" },
  { ts: "10:32:48", user: "alex@chronark.com", idp: "okta", ip: "13.52.18.0", geo: "San Francisco, US", status: "success" },
  { ts: "10:18:22", user: "intern@chronark.com", idp: "okta", ip: "82.114.21.4", geo: "Vienna, AT", status: "mfa-failed" },
  { ts: "09:58:14", user: "jess@chronark.com", idp: "okta", ip: "73.42.18.221", geo: "Munich, DE", status: "expired-session" },
  { ts: "09:42:18", user: "andreas@chronark.com", idp: "okta", ip: "73.42.18.221", geo: "Munich, DE", status: "success" },
  { ts: "09:21:08", user: "lukas@chronark.com", idp: "okta", ip: "62.18.4.18", geo: "Vienna, AT", status: "success" },
  { ts: "08:48:11", user: "former@chronark.com", idp: "okta", ip: "203.0.113.4", geo: "—", status: "denied" },
  { ts: "08:14:42", user: "ops@chronark.com", idp: "okta", ip: "10.0.4.18", geo: "vpn-corp", status: "success" },
  { ts: "07:42:08", user: "data@chronark.com", idp: "okta", ip: "13.52.18.4", geo: "San Francisco, US", status: "success" },
];

function RecentLogins() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Recent SSO logins</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 10 events · sourced from auth.unkey.com</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Open audit log →</button>
      </div>
      <div className="grid grid-cols-[100px_1fr_80px_140px_160px_120px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>user</span>
        <span>idp</span>
        <span>ip</span>
        <span>geo</span>
        <span className="text-right">status</span>
      </div>
      {LOGINS.map((l, i) => {
        const tone =
          l.status === "success" ? "text-green" :
          l.status === "expired-session" ? "text-fg-dim" :
          l.status === "mfa-failed" ? "text-amber" :
          "text-red";
        const dot =
          l.status === "success" ? "bg-green" :
          l.status === "expired-session" ? "bg-fg-dim" :
          l.status === "mfa-failed" ? "bg-amber" :
          "bg-red";
        return (
          <div key={i} className="grid grid-cols-[100px_1fr_80px_140px_160px_120px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2">
            <span className="mono-num font-mono text-[10px] text-fg-dim">{l.ts}</span>
            <span className="truncate font-mono text-[11px] text-fg">{l.user}</span>
            <span className="font-mono text-[11px] text-fg-muted">{l.idp}</span>
            <span className="font-mono text-[11px] text-fg-muted">{l.ip}</span>
            <span className="truncate text-[11px] text-fg-muted">{l.geo}</span>
            <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${tone}`}>
              <span className={`size-1 rounded-full ${dot}`} />
              {l.status}
            </span>
          </div>
        );
      })}
    </section>
  );
}

function TestSso() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Test SSO</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Validate the SAML round-trip without granting a session</div>
        </div>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">Run test</button>
      </div>
      <div className="p-5">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">last test · 2m ago</div>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["Authentication response valid", "ok", "issuer matched, status:Success"],
            ["Signature verified", "ok", "RSA-SHA256 against IdP cert"],
            ["User attributes parsed", "ok", "email, name.firstName, groups"],
            ["NameID format expected", "ok", "emailAddress"],
            ["Time skew", "ok", "0.4s · within 5 min skew"],
            ["Audience restriction", "ok", "matches SP entity ID"],
          ].map(([t, s, d]) => (
            <div key={t} className="rounded border border-green/30 bg-green/[0.04] px-3 py-2 text-[11px]">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-green">
                <span className="size-1 rounded-full bg-green" />
                {t}
              </div>
              <div className="mt-1 truncate font-mono text-[10px] text-fg-muted">{d}<span className="text-fg-dim"> · {s}</span></div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[10px] text-fg-muted">
          <span className="text-green">✓</span> All checks passed — your IdP configuration is healthy.
          Last 7 tests succeeded · auto-runs every 24h via synthetic monitor.
        </div>
      </div>
    </section>
  );
}
