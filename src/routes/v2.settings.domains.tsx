import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/domains")({
  component: DomainsPage,
});

function DomainsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-12">
      <Header />
      <Hero />
      <DomainsSection />
      <CertSection />
      <DefaultsSection />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Header                                                                    */
/* -------------------------------------------------------------------------- */

function Header() {
  return (
    <section className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          Settings · Domains
        </div>
        <h1 className="mt-3 text-[28px] font-semibold leading-[1.05] tracking-tighter">
          Custom domains
        </h1>
        <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
          Bring your own apex, subdomain, or wildcard. Unkey handles verification, SSL provisioning,
          and automatic renewal.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          DNS export
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Add domain
        </button>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero stat                                                                 */
/* -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section>
      <Eyebrow>Overview</Eyebrow>
      <div className="mt-5 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="text-[13px] text-fg-muted">Verified domains</div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="mono-num text-[56px] font-semibold leading-none tracking-tighter text-fg">
              5
            </span>
            <span className="mono-num text-[18px] font-medium tracking-tight text-fg-muted">
              / 6 total
            </span>
          </div>
          <div className="mt-4 flex items-center gap-2 text-[13px] text-fg-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-amber" />
              <span className="text-amber">2 certs</span> expire within 30 days
            </span>
            <span className="text-fg-dim">·</span>
            <span>1 pending verification</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8 self-end">
          <Stat label="Active SSL" value="5" sub="Let's Encrypt R3" />
          <Stat label="Wildcard" value="1" sub="*.preview.unkey.app" />
          <Stat label="Orphaned" value="1" sub="Cleanup recommended" tone="dim" />
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "dim";
}) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">{label}</div>
      <div
        className={`mono-num mt-2 text-[24px] font-semibold tracking-tighter ${tone === "dim" ? "text-fg-muted" : "text-fg"}`}
      >
        {value}
      </div>
      <div className="mt-1 text-[12px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Domains table                                                             */
/* -------------------------------------------------------------------------- */

type Domain = {
  id: string;
  domain: string;
  type: "apex" | "subdomain" | "wildcard";
  status: "verified" | "pending" | "expired" | "orphaned";
  ssl: { issuer: string; expires: string; warn?: boolean } | null;
  redirect?: string;
  verifiedAt: string;
  primary?: boolean;
  expanded?: boolean;
};

const DOMAINS: Domain[] = [
  { id: "d1", domain: "api.unkey.com", type: "subdomain", status: "verified", ssl: { issuer: "Let's Encrypt R3", expires: "in 84d" }, verifiedAt: "Mar 12, 2026", primary: true },
  { id: "d2", domain: "app.unkey.com", type: "subdomain", status: "verified", ssl: { issuer: "Let's Encrypt R3", expires: "in 76d" }, redirect: "→ app.unkey.dev (legacy)", verifiedAt: "Mar 12, 2026" },
  { id: "d3", domain: "*.preview.unkey.app", type: "wildcard", status: "verified", ssl: { issuer: "Let's Encrypt R3", expires: "in 23d", warn: true }, verifiedAt: "Mar 14, 2026" },
  { id: "d4", domain: "staging.fireworks-ai.com", type: "subdomain", status: "pending", ssl: null, verifiedAt: "—", expanded: true },
  { id: "d5", domain: "legacy.chronark.dev", type: "apex", status: "verified", ssl: { issuer: "Let's Encrypt R3", expires: "in 5d", warn: true }, verifiedAt: "Jan 4, 2026" },
  { id: "d6", domain: "test.deprecated.io", type: "apex", status: "orphaned", ssl: { issuer: "Let's Encrypt R3", expires: "expired 12d ago" }, verifiedAt: "Aug 22, 2025" },
];

function DomainsSection() {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Domains</Eyebrow>
          <h2 className="mt-3 text-[18px] font-medium tracking-tight">All connected domains</h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            Click a pending row to view DNS records.
          </p>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
          {[
            ["All", "6", true],
            ["Verified", "5"],
            ["Pending", "1"],
            ["Orphan", "1"],
          ].map(([l, n, a]) => (
            <a
              key={l as string}
              href="#"
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l}
              <span className="font-mono text-[10px] text-fg-dim">{n}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_120px_220px_180px_120px_140px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
          <span>Domain</span>
          <span>Status</span>
          <span>SSL</span>
          <span>Redirect</span>
          <span>Verified</span>
          <span className="text-right">Actions</span>
        </div>
        {DOMAINS.map((d, i) => (
          <DomainRow key={d.id} d={d} last={i === DOMAINS.length - 1} />
        ))}
      </div>
    </section>
  );
}

function DomainRow({ d, last }: { d: Domain; last: boolean }) {
  const statusCls =
    d.status === "verified"
      ? "text-green"
      : d.status === "pending"
        ? "text-amber"
        : d.status === "expired"
          ? "text-red"
          : "text-fg-dim";
  const dotCls =
    d.status === "verified"
      ? "bg-green"
      : d.status === "pending"
        ? "bg-amber"
        : d.status === "expired"
          ? "bg-red"
          : "bg-fg-dim";
  const orphan = d.status === "orphaned";
  return (
    <>
      <div
        className={`grid grid-cols-[1.6fr_120px_220px_180px_120px_140px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2 ${orphan ? "opacity-60" : ""} ${last && !d.expanded ? "" : ""}`}
      >
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="flex min-w-0 items-center gap-2">
            <span className="truncate font-mono text-[13px] text-fg">{d.domain}</span>
            {d.primary && (
              <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-[0.12em] text-fg-muted">
                Primary
              </span>
            )}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-dim">
            {d.type}
          </span>
        </span>

        <span
          className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] ${statusCls}`}
        >
          <span className={`size-1.5 rounded-full ${dotCls}`} />
          {d.status}
        </span>

        <span className="min-w-0 truncate font-mono text-[11px] text-fg-muted">
          {d.ssl ? (
            <>
              <span className="text-fg">{d.ssl.issuer}</span>
              <span className="text-fg-dim"> · </span>
              <span className={d.ssl.warn ? "text-amber" : "text-fg-muted"}>{d.ssl.expires}</span>
            </>
          ) : (
            <span className="text-fg-dim">— pending verification</span>
          )}
        </span>

        <span className="truncate font-mono text-[11px] text-fg-muted">{d.redirect ?? "—"}</span>
        <span className="font-mono text-[11px] text-fg-dim">{d.verifiedAt}</span>

        <span className="flex items-center justify-end gap-1.5">
          <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-fg-muted hover:text-fg">
            Copy
          </button>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-fg-muted hover:text-fg">
            Edit
          </button>
          <button className="rounded border border-red/30 bg-red/[0.04] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-red hover:bg-red/15">
            Del
          </button>
        </span>
      </div>
      {d.expanded && d.status === "pending" && <PendingDnsExpand />}
    </>
  );
}

function PendingDnsExpand() {
  return (
    <div className="border-t border-line bg-surface-2 px-6 py-6">
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
          Verification required
        </span>
      </div>
      <p className="mt-2 max-w-2xl text-[13px] text-fg-muted">
        Add the records below at your DNS provider, then click verify. Propagation typically takes
        under a minute but can take up to 48 hours.
      </p>

      <div className="mt-5 overflow-hidden rounded-md border border-line bg-surface">
        <div className="grid grid-cols-[80px_240px_80px_1fr_80px] gap-4 border-b border-line px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-muted">
          <span>Type</span>
          <span>Host</span>
          <span>TTL</span>
          <span>Value</span>
          <span className="text-right">Copy</span>
        </div>
        {[
          { type: "CNAME", host: "staging.fireworks-ai.com", ttl: "300", val: "edge.unkey.dev.", desc: "ownership & routing" },
          { type: "TXT", host: "_unkey.staging.fireworks-ai.com", ttl: "300", val: "unkey-verify=2pLwSm9aQ4nMxBr4mKfJa6BvqRBeAsN", desc: "ownership challenge" },
          { type: "CAA", host: "staging.fireworks-ai.com", ttl: "300", val: "0 issue \"letsencrypt.org\"", desc: "permit ACME issuer" },
          { type: "MX", host: "staging.fireworks-ai.com", ttl: "300", val: "mail.fireworks-ai.com", desc: "optional · only if email is needed" },
        ].map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-[80px_240px_80px_1fr_80px] items-center gap-4 border-t border-line px-5 py-3 font-mono text-[12px] first:border-t-0"
          >
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-center font-mono text-[10px] uppercase tracking-[0.12em] text-fg">
              {r.type}
            </span>
            <span className="truncate text-fg">{r.host}</span>
            <span className="text-fg-muted">{r.ttl}</span>
            <span className="min-w-0 truncate">
              <span className="text-fg">{r.val}</span>
              <span className="ml-2 text-[10px] text-fg-dim">· {r.desc}</span>
            </span>
            <span className="text-right">
              <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-fg-muted hover:text-fg">
                Copy
              </button>
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Verify now
        </button>
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-fg-muted">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber/60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-amber" />
          </span>
          Checking · last attempt 12s ago · CNAME not yet propagated
        </span>
        <button className="ml-auto font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted hover:text-fg">
          Skip — keep pending
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Certificate                                                               */
/* -------------------------------------------------------------------------- */

function CertSection() {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Certificate</Eyebrow>
          <h2 className="mt-3 flex items-center gap-3 text-[18px] font-medium tracking-tight">
            api.unkey.com
            <span className="rounded-full border border-green/30 bg-green/[0.05] px-2 py-px font-mono text-[10px] uppercase tracking-[0.12em] text-green">
              Valid
            </span>
          </h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            Issued Feb 6, 2026 · expires May 7, 2026 · auto-renews 30 days early.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
            Download chain
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
            Force renewal
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <div>
            <Eyebrow size="sm">Issuer</Eyebrow>
            <div className="mt-2 font-mono text-[14px] text-fg">Let's Encrypt R3</div>
            <div className="mt-1 text-[12px] text-fg-muted">
              DST Root CA X3 → ISRG Root X1 → R3
            </div>
          </div>

          <div>
            <Eyebrow size="sm">Details</Eyebrow>
            <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 text-[13px]">
              <KV k="Serial" v="04:8B:2F:18:9A:1E:7C:42:FE:9D:A1:88" />
              <KV k="Signature alg" v="SHA256-RSA" />
              <KV k="Key" v="RSA 2048" />
              <KV k="Not before" v="Feb 6, 2026" />
              <KV k="Not after" v="May 7, 2026" />
              <KV k="Auto-renewal" v="−30d before expiry" />
            </div>
          </div>

          <div>
            <Eyebrow size="sm">SHA-256 fingerprint</Eyebrow>
            <pre className="mt-3 overflow-x-auto rounded-md border border-line bg-surface-2 p-3 font-mono text-[11px] leading-relaxed text-fg">
{`A1:B2:C3:D4:E5:F6:78:90:12:34:56:78:9A:BC:DE:F0
12:34:56:78:9A:BC:DE:F0:A1:B2:C3:D4:E5:F6:78:90`}
            </pre>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div>
            <Eyebrow size="sm">Subject alternative names</Eyebrow>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["api.unkey.com", "*.preview.unkey.app", "edge.unkey.com", "v1.api.unkey.com"].map(
                (s) => (
                  <span
                    key={s}
                    className="rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[12px] text-fg"
                  >
                    {s}
                  </span>
                ),
              )}
            </div>
          </div>

          <div>
            <Eyebrow size="sm">Renewal history</Eyebrow>
            <div className="mt-3 overflow-hidden rounded-md border border-line bg-surface">
              {[
                { ts: "Feb 6, 2026", action: "Issued · ACME order success", tone: "ok" as const },
                { ts: "Nov 6, 2025", action: "Renewed automatically · 30d early", tone: "ok" as const },
                { ts: "Aug 7, 2025", action: "Renewed automatically", tone: "ok" as const },
                { ts: "Jul 19, 2025", action: "Rate-limited by ACME · backed off 2h", tone: "warn" as const },
                { ts: "May 9, 2025", action: "Issued · initial provisioning", tone: "ok" as const },
              ].map((h, i) => {
                const tone = h.tone === "ok" ? "text-green" : "text-amber";
                const dot = h.tone === "ok" ? "bg-green" : "bg-amber";
                return (
                  <div
                    key={i}
                    className="grid grid-cols-[110px_1fr_60px] items-center gap-4 border-t border-line px-4 py-3 font-mono text-[12px] first:border-t-0"
                  >
                    <span className="text-fg-dim">{h.ts}</span>
                    <span className="truncate text-fg-muted">{h.action}</span>
                    <span
                      className={`inline-flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-[0.12em] ${tone}`}
                    >
                      <span className={`size-1.5 rounded-full ${dot}`} />
                      {h.tone}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-md border border-line bg-surface-2 px-4 py-3 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-fg-muted">OCSP stapling</span>
              <span className="rounded border border-green/30 bg-green/[0.05] px-2 py-px font-mono text-[10px] uppercase tracking-[0.12em] text-green">
                Enabled
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-fg-muted">CT log entries</span>
              <span className="font-mono text-[12px] text-fg">2 (Argon, Xenon)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Defaults                                                                  */
/* -------------------------------------------------------------------------- */

function DefaultsSection() {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Defaults</Eyebrow>
          <h2 className="mt-3 text-[18px] font-medium tracking-tight">Default domain settings</h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            Applied to every verified domain unless overridden.
          </p>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
          Edit
        </button>
      </div>

      <div className="mt-6 divide-y divide-line rounded-xl border border-line bg-surface">
        <SettingRow
          title="Redirect www → apex"
          desc="Permanently redirect www.* to the apex with HTTP 308."
          on
          extra="Last applied 22d ago"
        />
        <SettingRow
          title="Force HTTPS"
          desc="Reject plaintext requests. HTTP/1.1 + HTTP/2 endpoints respond with 308 → https://."
          on
          extra="No exceptions"
        />
        <SettingRow
          title="HSTS preload"
          desc="Send Strict-Transport-Security with includeSubDomains and preload."
          on
          extra="max-age=63072000 · preloaded"
        />
        <SettingRow
          title="Block crawlers"
          desc="Reject requests with User-Agent matching common scrapers."
          on={false}
          extra="Disabled"
        />
        <SettingRow
          title="ACME challenge port"
          desc="HTTP-01 vs TLS-ALPN-01 challenge. TLS-ALPN-01 keeps port 80 closed."
          on
          extra="tls-alpn-01"
        />
      </div>
    </section>
  );
}

function SettingRow({
  title,
  desc,
  on,
  extra,
}: {
  title: string;
  desc: string;
  on: boolean;
  extra?: string;
}) {
  return (
    <div className="grid grid-cols-[44px_1fr_220px] items-center gap-6 px-6 py-5">
      <button
        className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${on ? "bg-fg" : "bg-line-strong"}`}
      >
        <span
          className={`inline-block size-3 rounded-full bg-canvas transition-transform ${on ? "translate-x-3.5" : "translate-x-0.5"}`}
        />
      </button>
      <div className="min-w-0">
        <div className="text-[14px] font-medium text-fg">{title}</div>
        <div className="mt-1 text-[13px] leading-relaxed text-fg-muted">{desc}</div>
      </div>
      <div className="text-right font-mono text-[11px] text-fg-dim">{extra}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Primitives                                                                */
/* -------------------------------------------------------------------------- */

function Eyebrow({ children, size = "md" }: { children: React.ReactNode; size?: "md" | "sm" }) {
  const cls =
    size === "sm"
      ? "text-[10px] tracking-[0.16em]"
      : "text-[11px] tracking-[0.16em]";
  return (
    <div className={`font-mono uppercase text-fg-muted ${cls}`}>{children}</div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="text-[12px] text-fg-muted">{k}</span>
      <span className="truncate font-mono text-[12px] text-fg">{v}</span>
    </div>
  );
}
