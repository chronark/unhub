import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/domains")({
  component: DomainsPage,
});

function DomainsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <KpiStrip />
      <DomainsTable />
      <CertPanel />
      <DefaultSettings />
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.1] tracking-tighter">Custom domains</h2>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="mono-num text-green">5</span> verified</span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber"><span className="mono-num">1</span> unverified</span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber"><span className="mono-num">2</span> certs expiring soon</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ DNS export</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Add domain</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Total domains", v: "6", delta: "1 wildcard · 5 specific", spark: "M0,15 L20,15 L40,14 L60,14 L80,12" },
    { lbl: "Verified", v: "5", delta: "↑ DNS verification ok", up: true, spark: "M0,12 L20,11 L40,9 L60,8 L80,6" },
    { lbl: "Active SSL", v: "5", delta: "Let's Encrypt R3", spark: "M0,8 L20,8 L40,8 L60,8 L80,8" },
    { lbl: "Cert expiring < 30d", v: "2", delta: "5d · 23d", color: "amber" as const, spark: "M0,18 L20,17 L40,16 L60,14 L80,12" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>{x.v}</div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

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

function DomainsTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Domains</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Click a pending row to view DNS records to add</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {[["All", "6", true], ["Verified", "5"], ["Pending", "1"], ["Orphan", "1"]].map(([l, n, a]) => (
              <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_110px_120px_220px_180px_120px_110px_120px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>domain</span>
        <span>type</span>
        <span>status</span>
        <span>ssl</span>
        <span>redirects</span>
        <span>verified at</span>
        <span className="text-right">primary</span>
        <span className="text-right">actions</span>
      </div>
      {DOMAINS.map((d) => <DomainRow key={d.id} d={d} />)}
    </section>
  );
}

function DomainRow({ d }: { d: Domain }) {
  const statusCls =
    d.status === "verified" ? "text-green" :
    d.status === "pending" ? "text-amber" :
    d.status === "expired" ? "text-red" :
    "text-fg-dim";
  const dotCls =
    d.status === "verified" ? "bg-green" :
    d.status === "pending" ? "bg-amber" :
    d.status === "expired" ? "bg-red" :
    "bg-fg-dim";
  const orphan = d.status === "orphaned";
  return (
    <>
      <div className={`grid grid-cols-[1fr_110px_120px_220px_180px_120px_110px_120px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${orphan ? "opacity-60" : ""}`}>
        <span className="flex min-w-0 items-center gap-2">
          <span className={`size-1.5 rounded-full ${dotCls}`} />
          <span className="truncate font-mono text-[12px] text-fg">{d.domain}</span>
          {d.primary && <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">primary</span>}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{d.type}</span>
        <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
          <span className={`size-1 rounded-full ${dotCls}`} />
          {d.status}
        </span>
        <span className="min-w-0 truncate font-mono text-[10px] text-fg-muted">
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
        <span className="truncate font-mono text-[10px] text-fg-muted">{d.redirect ?? "—"}</span>
        <span className="font-mono text-[10px] text-fg-dim">{d.verifiedAt}</span>
        <span className="text-right">
          <button className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${d.primary ? "bg-fg" : "bg-line-strong"}`}>
            <span className={`inline-block size-3 rounded-full bg-canvas transition-transform ${d.primary ? "translate-x-3.5" : "translate-x-0.5"}`} />
          </button>
        </span>
        <span className="flex items-center justify-end gap-1">
          <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">⧉</button>
          <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">⚙</button>
          <button className="rounded border border-red/30 bg-red/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-red hover:bg-red/15">×</button>
        </span>
      </div>
      {d.expanded && d.status === "pending" && <PendingDnsExpand />}
    </>
  );
}

function PendingDnsExpand() {
  return (
    <div className="border-t border-line bg-surface-2 px-5 py-4">
      <div className="mb-3 flex items-center gap-2 text-[11px] text-fg-muted">
        <span className="font-mono text-[10px] uppercase tracking-wider text-amber">verification required</span>
        <span className="text-fg-dim">·</span>
        <span>Add the records below at your DNS provider, then click verify. Propagation typically takes &lt; 60s but can take up to 48h.</span>
      </div>

      <div className="overflow-hidden rounded-md border border-line bg-surface">
        <div className="grid grid-cols-[80px_220px_140px_1fr_80px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>type</span>
          <span>name / host</span>
          <span>ttl</span>
          <span>value</span>
          <span className="text-right">priority</span>
          <span className="text-right">copy</span>
        </div>
        {[
          { type: "CNAME", host: "staging.fireworks-ai.com", ttl: "300", val: "edge.unkey.dev.", prio: "—", desc: "ownership & routing" },
          { type: "TXT", host: "_unkey.staging.fireworks-ai.com", ttl: "300", val: "unkey-verify=2pLwSm9aQ4nMxBr4mKfJa6BvqRBeAsN", prio: "—", desc: "ownership challenge" },
          { type: "CAA", host: "staging.fireworks-ai.com", ttl: "300", val: "0 issue \"letsencrypt.org\"", prio: "—", desc: "permit ACME issuer" },
          { type: "MX", host: "staging.fireworks-ai.com", ttl: "300", val: "mail.fireworks-ai.com", prio: "10", desc: "optional · only if email is needed" },
        ].map((r, i) => (
          <div key={i} className="grid grid-cols-[80px_220px_140px_1fr_80px_70px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] first:border-t-0">
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-center font-mono text-[10px] uppercase tracking-wider text-fg">{r.type}</span>
            <span className="truncate text-fg">{r.host}</span>
            <span className="text-fg-muted">{r.ttl}</span>
            <span className="min-w-0 truncate">
              <span className="text-fg">{r.val}</span>
              <span className="ml-2 text-[10px] text-fg-dim">· {r.desc}</span>
            </span>
            <span className="mono-num text-right text-[11px] text-fg-muted">{r.prio}</span>
            <span className="text-right">
              <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:text-fg">⧉ copy</button>
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-3">
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">Verify now</button>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-fg-muted">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber/60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-amber" />
          </span>
          checking… last attempt 12s ago · cname not yet propagated
        </span>
        <button className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">Skip · keep pending</button>
      </div>
    </div>
  );
}

function CertPanel() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-2">
          <h3 className="text-[13px] font-medium">Certificate · api.unkey.com</h3>
          <span className="rounded-full border border-green/30 bg-green/[0.05] px-2 py-px font-mono text-[10px] text-green">valid</span>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Download chain</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Force renewal</button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">issuer</div>
          <div className="mt-1 font-mono text-[12px] text-fg">Let's Encrypt R3</div>
          <div className="mt-0.5 text-[11px] text-fg-muted">DST Root CA X3 → ISRG Root X1 → R3</div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-[11px]">
            <KV k="serial" v="04:8B:2F:18:9A:1E:7C:42:FE:9D:A1:88" mono />
            <KV k="signature alg" v="SHA256-RSA" mono />
            <KV k="key" v="RSA 2048" mono />
            <KV k="not before" v="Feb 6, 2026" mono />
            <KV k="not after" v="May 7, 2026" mono />
            <KV k="auto-renewal" v="enabled · −30d before expiry" mono />
          </div>

          <div className="mt-4">
            <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">SHA-256 fingerprint</div>
            <pre className="overflow-x-auto rounded border border-line bg-surface-2 p-2.5 font-mono text-[10px] leading-relaxed text-fg">
{`A1:B2:C3:D4:E5:F6:78:90:12:34:56:78:9A:BC:DE:F0
12:34:56:78:9A:BC:DE:F0:A1:B2:C3:D4:E5:F6:78:90`}
            </pre>
          </div>
        </div>
        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">subject alternative names</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["api.unkey.com", "*.preview.unkey.app", "edge.unkey.com", "v1.api.unkey.com"].map((s) => (
              <span key={s} className="rounded border border-line-strong bg-surface-2 px-2 py-px font-mono text-[11px] text-fg">{s}</span>
            ))}
          </div>

          <div className="mt-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">renewal history</div>
          <div className="mt-2 overflow-hidden rounded border border-line bg-surface-2">
            {[
              { ts: "Feb 6, 2026", action: "issued · ACME order success", tone: "ok" as const },
              { ts: "Nov 6, 2025", action: "renewed automatically · 30d before", tone: "ok" as const },
              { ts: "Aug 7, 2025", action: "renewed automatically", tone: "ok" as const },
              { ts: "Jul 19, 2025", action: "rate-limited by ACME · backed off 2h", tone: "warn" as const },
              { ts: "May 9, 2025", action: "issued · initial provisioning", tone: "ok" as const },
            ].map((h, i) => {
              const tone = h.tone === "ok" ? "text-green" : "text-amber";
              const dot = h.tone === "ok" ? "bg-green" : "bg-amber";
              return (
                <div key={i} className="grid grid-cols-[120px_1fr_70px] items-center gap-3 border-t border-line px-3 py-1.5 font-mono text-[11px] first:border-t-0">
                  <span className="text-fg-dim">{h.ts}</span>
                  <span className="truncate text-fg-muted">{h.action}</span>
                  <span className={`inline-flex items-center justify-end gap-1.5 text-[10px] uppercase ${tone}`}>
                    <span className={`size-1 rounded-full ${dot}`} />
                    {h.tone}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded border border-line bg-surface-2 px-3 py-2.5 text-[11px] text-fg-muted">
            <div className="flex items-center justify-between">
              <span>OCSP stapling</span>
              <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[10px] text-green">enabled</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between">
              <span>CT log entries</span>
              <span className="font-mono text-fg">2 (Argon, Xenon)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DefaultSettings() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Default domain settings</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Applied to every verified domain unless overridden</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Edit</button>
      </div>
      <div className="divide-y divide-line">
        <SettingRow
          title="Redirect www → apex"
          desc="Permanently redirect www.* to the apex with HTTP 308."
          on
          extra={<span className="font-mono text-[10px] text-fg-dim">last applied 22d ago</span>}
        />
        <SettingRow
          title="Force HTTPS"
          desc="Reject plaintext requests. HTTP/1.1 + HTTP/2 endpoints respond with 308 → https://."
          on
          extra={<span className="font-mono text-[10px] text-fg-dim">no exceptions</span>}
        />
        <SettingRow
          title="HSTS preload"
          desc="Send Strict-Transport-Security with includeSubDomains and preload."
          on
          extra={<span className="font-mono text-[10px] text-fg-dim">max-age=63072000 · preloaded ✓</span>}
        />
        <SettingRow
          title="Block crawlers"
          desc="Reject requests with User-Agent matching common scrapers."
          on={false}
          extra={<span className="font-mono text-[10px] text-fg-dim">disabled</span>}
        />
        <SettingRow
          title="ACME challenge port"
          desc="HTTP-01 vs TLS-ALPN-01 challenge. TLS-ALPN-01 keeps port 80 closed."
          on
          extra={<span className="font-mono text-[10px] text-fg-dim">tls-alpn-01</span>}
        />
      </div>
    </section>
  );
}

function SettingRow({ title, desc, on, extra }: { title: string; desc: string; on: boolean; extra?: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[44px_1fr_220px] items-center gap-4 px-5 py-3.5">
      <button className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${on ? "bg-fg" : "bg-line-strong"}`}>
        <span className={`inline-block size-3 rounded-full bg-canvas transition-transform ${on ? "translate-x-3.5" : "translate-x-0.5"}`} />
      </button>
      <div className="min-w-0">
        <div className="text-[12px] font-medium text-fg">{title}</div>
        <div className="mt-0.5 truncate text-[11px] text-fg-muted">{desc}</div>
      </div>
      <div className="text-right">{extra}</div>
    </div>
  );
}

function KV({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="text-fg-muted">{k}</span>
      <span className={mono ? "truncate font-mono text-[11px] text-fg" : "text-fg"}>{v}</span>
    </div>
  );
}
