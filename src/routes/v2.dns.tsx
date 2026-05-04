import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/dns")({
  component: DnsPage,
});

function DnsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-16 pb-24">
      <Header />
      <Hero />
      <Zones />
      <ZoneDetail />
      <Analytics />
      <Health />
      <Tools />
    </div>
  );
}

function Header() {
  return (
    <section className="pt-2">
      <div className="mb-3 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">DNS</span>
      </div>
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">DNS</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Authoritative across <span className="text-fg">5 zones</span> and <span className="text-fg">142 records</span>. Mostly healthy, with one DKIM record failing verification.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Export zone</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Import bind</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Add record</button>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section>
      <Eyebrow>Last 24 hours</Eyebrow>
      <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="mono-num text-[48px] font-semibold leading-none tracking-tighter text-fg">8.4M</div>
          <div className="mt-3 text-[14px] text-fg-muted">queries served from <span className="text-fg">12 anycast resolvers</span></div>
          <div className="mt-2 flex items-center gap-3 text-[13px]">
            <span className="text-green mono-num">+4%</span>
            <span className="text-fg-dim">vs previous 24h</span>
            <span className="text-fg-dim">·</span>
            <span className="text-fg-muted">cache hit <span className="mono-num text-green">94.2%</span></span>
          </div>
        </div>
        <div className="border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="mono-num text-[32px] font-semibold leading-none tracking-tighter text-amber">97%</div>
          <div className="mt-3 text-[14px] text-fg-muted">propagation across authoritative servers</div>
          <div className="mt-2 text-[13px] text-amber"><span className="mono-num">4</span> records still propagating</div>
        </div>
        <div className="border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="mono-num text-[32px] font-semibold leading-none tracking-tighter text-fg">284</div>
          <div className="mt-3 text-[14px] text-fg-muted">failed lookups (NXDOMAIN, SERVFAIL)</div>
          <div className="mt-2 text-[13px] text-fg-muted"><span className="mono-num text-fg">0.003%</span> of total volume</div>
        </div>
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-fg-muted">{children}</div>;
}

type Zone = {
  name: string;
  records: number;
  status: "healthy" | "propagating" | "warning";
  dnssec: boolean;
  delegation: string;
  primary?: boolean;
  selected?: boolean;
  note?: string;
};

const ZONES: Zone[] = [
  { name: "unkey.com", records: 38, status: "healthy", dnssec: true, delegation: "ns1.unkey-dns.com", primary: true, selected: true },
  { name: "unkey.app", records: 64, status: "propagating", dnssec: true, delegation: "ns1.unkey-dns.com", note: "wildcard delegated · 4 propagating" },
  { name: "chronark.dev", records: 22, status: "healthy", dnssec: true, delegation: "ns1.unkey-dns.com" },
  { name: "fireworks-stage.unkey.app", records: 12, status: "healthy", dnssec: false, delegation: "via parent", note: "custom domain · subzone" },
  { name: "legacy.chronark.dev", records: 6, status: "warning", dnssec: false, delegation: "ns1.unkey-dns.com", note: "stale TTL on apex" },
];

function Zones() {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Zones</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">5 zones registered</h2>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">New zone</button>
      </div>
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        {ZONES.map((z, i) => (
          <ZoneRow key={z.name} z={z} first={i === 0} />
        ))}
      </div>
    </section>
  );
}

function ZoneRow({ z, first }: { z: Zone; first: boolean }) {
  const statusCls =
    z.status === "healthy" ? "text-green" :
    z.status === "propagating" ? "text-amber" :
    "text-amber";
  const dotCls =
    z.status === "healthy" ? "bg-green" :
    z.status === "propagating" ? "bg-amber" :
    "bg-amber";
  return (
    <div className={`grid grid-cols-[1fr_auto_auto_auto] items-center gap-6 px-6 py-5 ${z.selected ? "bg-surface-2" : ""} ${!first ? "border-t border-line" : ""}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <span className="truncate font-mono text-[14px] font-semibold text-fg">{z.name}</span>
          {z.primary && <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">primary</span>}
        </div>
        {z.note && <div className="mt-1.5 truncate text-[12px] text-fg-muted">{z.note}</div>}
      </div>
      <div className="hidden text-right md:block">
        <div className="mono-num text-[18px] font-semibold tracking-tight text-fg">{z.records}</div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">records</div>
      </div>
      <div className="hidden w-24 text-right md:block">
        <div className={`font-mono text-[11px] uppercase tracking-wider ${z.dnssec ? "text-green" : "text-fg-dim"}`}>{z.dnssec ? "signed" : "off"}</div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">dnssec</div>
      </div>
      <div className="flex items-center gap-2">
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        <span className={`font-mono text-[11px] uppercase tracking-wider ${statusCls}`}>{z.status}</span>
      </div>
    </div>
  );
}

type Rec = {
  type: "A" | "AAAA" | "CNAME" | "MX" | "TXT" | "NS" | "SOA" | "CAA" | "SRV";
  name: string;
  value: string;
  ttl: number;
  status: "propagated" | "propagating" | "error";
  source: "manual" | "auto" | "vercel" | "stripe" | "improvmx" | "google" | "github" | "letsencrypt";
  age: string;
  prio?: string;
  errMsg?: string;
};

const RECS: Rec[] = [
  { type: "SOA", name: "@", value: "ns1.unkey-dns.com. dns.unkey.com. 2026050102 7200 3600 1209600 300", ttl: 3600, status: "propagated", source: "auto", age: "12h" },
  { type: "NS", name: "@", value: "ns1.unkey-dns.com.", ttl: 86400, status: "propagated", source: "auto", age: "84d" },
  { type: "NS", name: "@", value: "ns2.unkey-dns.com.", ttl: 86400, status: "propagated", source: "auto", age: "84d" },
  { type: "NS", name: "@", value: "ns3.unkey-dns.com.", ttl: 86400, status: "propagated", source: "auto", age: "84d" },
  { type: "NS", name: "@", value: "ns4.unkey-dns.com.", ttl: 86400, status: "propagated", source: "auto", age: "84d" },
  { type: "A", name: "@", value: "76.76.21.21", ttl: 300, status: "propagated", source: "vercel", age: "84d" },
  { type: "AAAA", name: "@", value: "2606:4700:7::a29f:1515", ttl: 300, status: "propagated", source: "vercel", age: "84d" },
  { type: "CNAME", name: "app", value: "cname.vercel-dns.com.", ttl: 60, status: "propagated", source: "vercel", age: "32d" },
  { type: "CNAME", name: "api", value: "unkey-edge.fly.dev.", ttl: 60, status: "propagated", source: "manual", age: "84d" },
  { type: "CNAME", name: "www", value: "unkey.com.", ttl: 300, status: "propagated", source: "manual", age: "120d" },
  { type: "CNAME", name: "docs", value: "cname.vercel-dns.com.", ttl: 60, status: "propagating", source: "vercel", age: "12m" },
  { type: "CNAME", name: "edge", value: "unkey-edge.fly.dev.", ttl: 60, status: "propagated", source: "manual", age: "47d" },
  { type: "MX", name: "@", value: "mx1.improvmx.com.", ttl: 300, status: "propagated", source: "improvmx", age: "84d", prio: "1" },
  { type: "MX", name: "@", value: "mx2.improvmx.com.", ttl: 300, status: "propagated", source: "improvmx", age: "84d", prio: "5" },
  { type: "TXT", name: "@", value: "v=spf1 include:_spf.google.com include:_spf.improvmx.com ~all", ttl: 3600, status: "propagated", source: "google", age: "84d" },
  { type: "TXT", name: "_dmarc", value: "v=DMARC1; p=reject; rua=mailto:dmarc@unkey.com", ttl: 3600, status: "propagated", source: "manual", age: "47d" },
  { type: "TXT", name: "google._domainkey", value: "v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBA…", ttl: 3600, status: "error", source: "google", age: "12d", errMsg: "DKIM key length 1024 < 2048 · failing verification" },
  { type: "TXT", name: "_stripe", value: "stripe-verification=sk_4mKfJa6Bv2Lh8Yn9w", ttl: 3600, status: "propagated", source: "stripe", age: "62d" },
  { type: "TXT", name: "_github-pages", value: "github-pages-challenge=8a9bc12f4d", ttl: 3600, status: "propagated", source: "github", age: "84d" },
  { type: "CAA", name: "@", value: "0 issue \"letsencrypt.org\"", ttl: 3600, status: "propagated", source: "letsencrypt", age: "84d" },
  { type: "CAA", name: "@", value: "0 issuewild \"letsencrypt.org\"", ttl: 3600, status: "propagated", source: "letsencrypt", age: "84d" },
  { type: "SRV", name: "_minio._tcp", value: "0 5 9000 minio-iad1.unkey.com.", ttl: 60, status: "propagated", source: "manual", age: "21d" },
];

function ZoneDetail() {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Selected zone</Eyebrow>
          <div className="mt-2 flex items-center gap-3">
            <h2 className="font-mono text-[24px] font-semibold tracking-tight">unkey.com</h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-green/30 bg-green/[0.05] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-green">
              <span className="size-1.5 rounded-full bg-green" /> healthy
            </span>
            <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">DNSSEC signed</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Refresh</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Test resolver</button>
        </div>
      </div>

      <Authority />

      <div className="mt-10">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow>Records</Eyebrow>
            <h3 className="mt-2 text-[18px] font-semibold tracking-tight">{RECS.length} records in unkey.com</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
              {[["All", "22", true], ["A/AAAA", "2"], ["CNAME", "5"], ["MX", "2"], ["TXT", "5"], ["CAA", "2"]].map(([l, n, a]) => (
                <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                  {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <RecordsTable />
      </div>
    </section>
  );
}

function Authority() {
  return (
    <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div>
        <Eyebrow>Authority</Eyebrow>
        <div className="mt-3 font-mono text-[13px] leading-[1.7] text-fg">
          <div>ns1.unkey-dns.com</div>
          <div>ns2.unkey-dns.com</div>
          <div>ns3.unkey-dns.com</div>
          <div>ns4.unkey-dns.com</div>
        </div>
      </div>
      <div>
        <Eyebrow>SOA</Eyebrow>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[13px]">
          <dt className="text-fg-dim">primary</dt><dd className="font-mono text-fg">ns1.unkey-dns.com</dd>
          <dt className="text-fg-dim">contact</dt><dd className="font-mono text-fg">dns.unkey.com</dd>
          <dt className="text-fg-dim">serial</dt><dd className="mono-num font-mono text-fg">2026050102</dd>
          <dt className="text-fg-dim">refresh</dt><dd className="mono-num font-mono text-fg">7200</dd>
          <dt className="text-fg-dim">expire</dt><dd className="mono-num font-mono text-fg">1209600</dd>
          <dt className="text-fg-dim">updated</dt><dd className="mono-num font-mono text-fg">12h ago</dd>
        </dl>
      </div>
      <div>
        <Eyebrow>DNSSEC</Eyebrow>
        <div className="mt-3 flex items-center gap-2">
          <span className="size-2 rounded-full bg-green" />
          <span className="font-mono text-[13px] text-green">signed · validated</span>
        </div>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[13px]">
          <dt className="text-fg-dim">algorithm</dt><dd className="font-mono text-fg">ECDSAP256SHA256 (13)</dd>
          <dt className="text-fg-dim">key tag</dt><dd className="mono-num font-mono text-fg">52341</dd>
          <dt className="text-fg-dim">DS at parent</dt><dd className="font-mono text-green">ok</dd>
        </dl>
      </div>
    </div>
  );
}

function RecordsTable() {
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[60px_140px_1fr_80px_110px_70px] gap-4 px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>type</span>
        <span>name</span>
        <span>value</span>
        <span className="text-right">ttl</span>
        <span>status</span>
        <span className="text-right">age</span>
      </div>
      {RECS.map((r, i) => (
        <RecRow key={i} r={r} />
      ))}
    </div>
  );
}

function RecRow({ r }: { r: Rec }) {
  const statusCls =
    r.status === "propagated" ? "text-green" :
    r.status === "propagating" ? "text-amber" :
    "text-red";
  const dotCls =
    r.status === "propagated" ? "bg-green" :
    r.status === "propagating" ? "bg-amber" :
    "bg-red";
  const typeCls: Record<Rec["type"], string> = {
    A: "border-cyan/30 bg-cyan/[0.06] text-cyan",
    AAAA: "border-cyan/30 bg-cyan/[0.06] text-cyan",
    CNAME: "border-blue/30 bg-blue/[0.06] text-blue",
    MX: "border-purple/30 bg-purple/[0.06] text-purple",
    TXT: "border-line-strong bg-surface-2 text-fg-muted",
    NS: "border-green/30 bg-green/[0.06] text-green",
    SOA: "border-amber/30 bg-amber/[0.06] text-amber",
    CAA: "border-line-strong bg-surface-2 text-fg",
    SRV: "border-line-strong bg-surface-2 text-fg",
  };
  return (
    <div className={`grid grid-cols-[60px_140px_1fr_80px_110px_70px] items-center gap-4 border-t border-line px-6 py-3.5 text-[13px] hover:bg-surface-2 ${r.status === "error" ? "bg-red/[0.02]" : ""}`}>
      <span className={`inline-flex justify-center rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${typeCls[r.type]}`}>{r.type}</span>
      <span className="truncate font-mono text-[12px] text-fg">{r.name}</span>
      <div className="min-w-0">
        <div className="truncate font-mono text-[12px] text-fg">{r.value}</div>
        {r.errMsg && <div className="mt-1 font-mono text-[11px] text-red">{r.errMsg}</div>}
        {r.prio && <div className="mt-0.5 font-mono text-[10px] text-fg-dim">priority {r.prio} · source {r.source}</div>}
        {!r.prio && <div className="mt-0.5 font-mono text-[10px] text-fg-dim">source {r.source}</div>}
      </div>
      <span className="mono-num text-right font-mono text-[12px] text-fg-muted">{r.ttl}</span>
      <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        {r.status}
      </span>
      <span className="mono-num text-right font-mono text-[12px] text-fg-dim">{r.age}</span>
    </div>
  );
}

function Analytics() {
  const types = [
    { t: "A", v: 4_212_000, color: "var(--color-cyan)" },
    { t: "AAAA", v: 1_842_000, color: "var(--color-cyan)" },
    { t: "CNAME", v: 1_412_000, color: "var(--color-blue)" },
    { t: "MX", v: 412_000, color: "var(--color-purple)" },
    { t: "TXT", v: 284_000, color: "var(--color-fg-muted)" },
    { t: "NS", v: 142_000, color: "var(--color-green)" },
    { t: "CAA", v: 84_000, color: "var(--color-amber)" },
  ];
  const total = types.reduce((a, b) => a + b.v, 0);
  const topQueried = [
    { name: "api.unkey.com", t: "CNAME", q: "1.84M" },
    { name: "app.unkey.com", t: "CNAME", q: "1.21M" },
    { name: "unkey.com", t: "A", q: "847k" },
    { name: "*.preview.unkey.app", t: "CNAME", q: "412k" },
    { name: "_dmarc.unkey.com", t: "TXT", q: "284k" },
    { name: "edge.unkey.com", t: "CNAME", q: "142k" },
  ];

  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Query analytics</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">Resolver-side traffic</h2>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
          {[["1h"], ["24h", "1"], ["7d"]].map(([l, a]) => (
            <a key={l} href="#" className={`rounded px-2 py-1 text-[11px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{l}</a>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>Queries by record type</Eyebrow>
          <div className="mt-4 flex flex-col gap-3">
            {types.map((t) => {
              const pct = (t.v / total) * 100;
              return (
                <div key={t.t} className="grid grid-cols-[60px_1fr_80px] items-center gap-3 text-[12px]">
                  <span className="font-mono text-[12px] text-fg">{t.t}</span>
                  <span className="h-1.5 rounded-full bg-surface-2">
                    <span className="block h-full rounded-full" style={{ width: `${pct}%`, background: t.color }} />
                  </span>
                  <span className="mono-num text-right font-mono text-[11px] text-fg-muted">
                    {(t.v / 1000).toFixed(1)}k
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <Eyebrow>Top queried records</Eyebrow>
          <div className="mt-4 flex flex-col">
            {topQueried.map((q, i) => (
              <div key={q.name} className={`flex items-center justify-between gap-3 py-2.5 ${i > 0 ? "border-t border-line" : ""}`}>
                <span className="truncate font-mono text-[13px] text-fg">{q.name}</span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{q.t}</span>
                  <span className="mono-num font-mono text-[12px] text-fg-muted">{q.q}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-xl border border-amber/30 bg-amber/[0.04] px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-amber" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-amber">Failed lookups</span>
        </div>
        <div className="mt-2 flex items-baseline gap-3">
          <span className="mono-num text-[24px] font-semibold tracking-tight text-amber">284</span>
          <span className="text-[13px] text-fg-muted">NXDOMAIN/SERVFAIL across all zones</span>
        </div>
        <div className="mt-2 font-mono text-[12px] text-fg-muted">
          top NXDOMAIN <span className="text-fg">_dmarc.legacy.chronark.dev</span> (142x)
        </div>
      </div>
    </section>
  );
}

function Health() {
  const checks: { name: string; status: "ok" | "warn" | "bad"; detail: string }[] = [
    { name: "SOA serial sync", status: "ok", detail: "all 4 NS agree on 2026050102" },
    { name: "DNSSEC chain", status: "ok", detail: "DS at parent matches DNSKEY" },
    { name: "CAA correctness", status: "ok", detail: "letsencrypt.org issue + issuewild" },
    { name: "DKIM 2048-bit", status: "bad", detail: "google._domainkey is 1024-bit · upgrade" },
    { name: "DMARC policy", status: "ok", detail: "p=reject · rua reachable" },
    { name: "SPF flatten", status: "warn", detail: "9/10 lookups · flatten before adding" },
    { name: "MX reachable", status: "ok", detail: "mx1, mx2 respond on :25 < 200ms" },
    { name: "TTL hygiene", status: "warn", detail: "1 record at TTL 86400 (legacy.chronark.dev apex)" },
    { name: "wildcard tls hostname match", status: "ok", detail: "*.unkey.app served by wildcard cert" },
    { name: "negative caching", status: "ok", detail: "minimum TTL 300s · within RFC 2308" },
  ];

  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Health checks</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">8 of 10 passing</h2>
          <p className="mt-1 text-[13px] text-fg-muted">Re-evaluated every 5 minutes.</p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-1 md:grid-cols-2">
        {checks.map((c) => {
          const tone = c.status === "ok" ? "text-green" : c.status === "warn" ? "text-amber" : "text-red";
          const dot = c.status === "ok" ? "bg-green" : c.status === "warn" ? "bg-amber" : "bg-red";
          return (
            <div key={c.name} className="flex items-start gap-3 border-t border-line py-3.5">
              <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${dot}`} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <span className="truncate font-mono text-[13px] text-fg">{c.name}</span>
                  <span className={`ml-auto shrink-0 font-mono text-[10px] uppercase tracking-wider ${tone}`}>{c.status}</span>
                </div>
                <div className="mt-1 truncate text-[12px] text-fg-muted">{c.detail}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Tools() {
  const items = [
    { t: "Import zone file", d: "Paste a BIND-format zone or AXFR transfer · diff before apply" },
    { t: "Export zone", d: "BIND, JSON, or Terraform · includes DNSSEC keys (encrypted)" },
    { t: "Validate records", d: "Resolve every record · check syntax, chain, and authority" },
    { t: "Test from external resolver", d: "Cloudflare, Google, Quad9 · compare to authority" },
  ];
  return (
    <section>
      <Eyebrow>Bulk &amp; tools</Eyebrow>
      <h2 className="mt-2 text-[20px] font-semibold tracking-tight">Audit, validate, migrate</h2>
      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
        {items.map((a) => (
          <button key={a.t} className="flex flex-col items-start gap-1.5 rounded-xl border border-line bg-surface px-5 py-5 text-left hover:bg-surface-2">
            <div className="text-[14px] font-semibold text-fg">{a.t}</div>
            <div className="text-[12px] leading-relaxed text-fg-muted">{a.d}</div>
          </button>
        ))}
      </div>
    </section>
  );
}
