import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/dns")({
  component: DnsPage,
});

function DnsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <KpiStrip />
      <ZonesList />
      <ZoneDetail />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
        <QueryAnalytics />
        <HealthChecks />
      </div>
      <BulkActions />
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">DNS</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">DNS</h1>
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">authoritative</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="mono-num text-fg">5</span> zones</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num">142</span> records</span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber"><span className="mono-num">4</span> propagating</span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber"><span className="mono-num">1</span> stale TTL</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export zone</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤴ Import bind</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Add record</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Zones", v: "5", delta: "1 wildcard delegated", spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
    { lbl: "Records", v: "142", delta: "+8 last 7d", up: true, spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Propagation", v: "97%", delta: "4 propagating", color: "amber" as const, spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "Queries 24h", v: "8.4 M", delta: "↑ 4% vs prev", up: true, spark: "M0,18 L20,15 L40,12 L60,10 L80,7" },
    { lbl: "Failed lookups", v: "284", delta: "0.003% rate", spark: "M0,16 L20,16 L40,16 L60,15 L80,15" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>{x.v}</div>
          <div className={`mono-num mt-0.5 text-[10px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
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

function ZonesList() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Zones</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Click a zone to view records · 5 zones registered to chronark</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ New zone</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5">
        {ZONES.map((z, i) => <ZoneCard key={z.name} z={z} last={i === ZONES.length - 1} />)}
      </div>
    </section>
  );
}

function ZoneCard({ z, last }: { z: Zone; last: boolean }) {
  const statusCls =
    z.status === "healthy" ? "text-green" :
    z.status === "propagating" ? "text-amber" :
    "text-amber";
  const dotCls =
    z.status === "healthy" ? "bg-green" :
    z.status === "propagating" ? "bg-amber" :
    "bg-amber";
  return (
    <div className={`p-4 ${!last ? "border-b border-line lg:border-b-0 lg:border-r" : ""} ${z.selected ? "bg-surface-2" : ""}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[12px] font-semibold text-fg">{z.name}</span>
        {z.selected && <span className="rounded border border-fg/40 bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg">view</span>}
      </div>
      <div className="mt-2 flex items-center gap-1.5">
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        <span className={`font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>{z.status}</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-y-1.5 text-[10px]">
        <span className="font-mono uppercase tracking-wider text-fg-dim">records</span>
        <span className="mono-num text-right text-fg">{z.records}</span>
        <span className="font-mono uppercase tracking-wider text-fg-dim">dnssec</span>
        <span className={`text-right font-mono uppercase tracking-wider ${z.dnssec ? "text-green" : "text-fg-dim"}`}>{z.dnssec ? "signed" : "off"}</span>
      </div>
      {z.note && <div className="mt-2 truncate font-mono text-[9px] text-fg-muted">{z.note}</div>}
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
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-2">
          <h3 className="text-[13px] font-medium">unkey.com</h3>
          <span className="rounded-full border border-green/30 bg-green/[0.05] px-2 py-px font-mono text-[10px] text-green">healthy</span>
          <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted">DNSSEC signed</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Refresh</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ Test resolver</button>
        </div>
      </div>

      <Authority />

      <div className="border-t border-line">
        <div className="flex items-center justify-between px-5 py-3">
          <h4 className="text-[12px] font-medium">Records · {RECS.length}</h4>
          <div className="flex items-center gap-2">
            <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
              {[["All", "22", true], ["A/AAAA", "2"], ["CNAME", "5"], ["MX", "2"], ["TXT", "5"], ["CAA", "2"]].map(([l, n, a]) => (
                <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                  {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
                </a>
              ))}
            </div>
            <div className="flex max-w-[260px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
              filter records
            </div>
          </div>
        </div>
        <div className="grid grid-cols-[60px_140px_1fr_70px_50px_120px_110px_70px_80px] gap-3 border-y border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>type</span>
          <span>name</span>
          <span>value</span>
          <span className="text-right">ttl</span>
          <span className="text-right">prio</span>
          <span>status</span>
          <span>source</span>
          <span className="text-right">age</span>
          <span className="text-right">actions</span>
        </div>
        {RECS.map((r, i) => <RecRow key={i} r={r} />)}
      </div>
    </section>
  );
}

function Authority() {
  return (
    <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[260px_1fr_260px]">
      <div className="bg-surface p-5">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">authority</div>
        <div className="mt-2 font-mono text-[11px] leading-relaxed text-fg">
          <div>ns1.unkey-dns.com</div>
          <div>ns2.unkey-dns.com</div>
          <div>ns3.unkey-dns.com</div>
          <div>ns4.unkey-dns.com</div>
        </div>
      </div>
      <div className="bg-surface p-5">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">SOA</div>
        <div className="mt-2 font-mono text-[11px] leading-relaxed">
          <div className="text-fg-muted">primary <span className="text-fg">ns1.unkey-dns.com</span></div>
          <div className="text-fg-muted">contact <span className="text-fg">dns.unkey.com</span></div>
          <div className="mt-1 grid grid-cols-3 gap-2 text-[10px]">
            <div><span className="text-fg-dim">serial</span> <span className="mono-num text-fg">2026050102</span></div>
            <div><span className="text-fg-dim">refresh</span> <span className="mono-num text-fg">7200</span></div>
            <div><span className="text-fg-dim">retry</span> <span className="mono-num text-fg">3600</span></div>
            <div><span className="text-fg-dim">expire</span> <span className="mono-num text-fg">1209600</span></div>
            <div><span className="text-fg-dim">minimum</span> <span className="mono-num text-fg">300</span></div>
            <div><span className="text-fg-dim">updated</span> <span className="mono-num text-fg">12h</span></div>
          </div>
        </div>
      </div>
      <div className="bg-surface p-5">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">DNSSEC</div>
        <div className="mt-2 flex items-center gap-2">
          <span className="size-2 rounded-full bg-green" />
          <span className="font-mono text-[11px] text-green">signed · validated</span>
        </div>
        <div className="mt-2 font-mono text-[10px] text-fg-muted">
          <div>algorithm <span className="text-fg">ECDSAP256SHA256 (13)</span></div>
          <div>key tag <span className="text-fg mono-num">52341</span></div>
          <div>DS at parent <span className="text-green">ok</span></div>
        </div>
      </div>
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
    TXT: "border-fg-dim/40 bg-surface-2 text-fg-muted",
    NS: "border-green/30 bg-green/[0.06] text-green",
    SOA: "border-amber/30 bg-amber/[0.06] text-amber",
    CAA: "border-line-strong bg-surface-2 text-fg",
    SRV: "border-line-strong bg-surface-2 text-fg",
  };
  return (
    <div className={`grid grid-cols-[60px_140px_1fr_70px_50px_120px_110px_70px_80px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2 ${r.status === "error" ? "bg-red/[0.02]" : ""}`}>
      <span className={`inline-flex justify-center rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${typeCls[r.type]}`}>{r.type}</span>
      <span className="truncate font-mono text-[11px] text-fg">{r.name}</span>
      <span className="min-w-0 truncate font-mono text-[10px] text-fg-muted">
        <span className="text-fg">{r.value}</span>
        {r.errMsg && <span className="ml-2 text-red">· {r.errMsg}</span>}
      </span>
      <span className="mono-num text-right font-mono text-[10px] text-fg-muted">{r.ttl}</span>
      <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{r.prio ?? "—"}</span>
      <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1 rounded-full ${dotCls}`} />
        {r.status}
      </span>
      <span className="font-mono text-[10px] text-fg-muted">{r.source}</span>
      <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{r.age}</span>
      <span className="flex items-center justify-end gap-1">
        <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">⧉</button>
        <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">edit</button>
      </span>
    </div>
  );
}

function QueryAnalytics() {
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
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Query analytics</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 24h · all zones · resolver-side</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
          {[["1h"], ["24h", "1"], ["7d"]].map(([l, a]) => (
            <a key={l} href="#" className={`rounded px-2 py-1 text-[11px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{l}</a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">queries by type</div>
          <div className="flex flex-col gap-2">
            {types.map((t) => {
              const pct = (t.v / total) * 100;
              return (
                <div key={t.t} className="grid grid-cols-[60px_1fr_80px] items-center gap-2 text-[11px]">
                  <span className="font-mono text-[11px] text-fg">{t.t}</span>
                  <span className="h-2.5 rounded-full bg-surface-2">
                    <span className="block h-full rounded-full" style={{ width: `${pct}%`, background: t.color }} />
                  </span>
                  <span className="mono-num text-right font-mono text-[10px] text-fg-muted">
                    {(t.v / 1000).toFixed(1)}k
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-3 border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
            <div className="flex justify-between"><span>total queries 24h</span><span className="mono-num text-fg">{(total / 1_000_000).toFixed(2)}M</span></div>
            <div className="mt-0.5 flex justify-between"><span>cache hit rate</span><span className="mono-num text-green">94.2%</span></div>
            <div className="mt-0.5 flex justify-between"><span>edge resolvers</span><span className="mono-num text-fg">12 anycast</span></div>
          </div>
        </div>

        <div className="p-5">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">top queried records</div>
          <div className="overflow-hidden rounded-md border border-line bg-surface-2">
            {topQueried.map((q, i) => (
              <div key={q.name} className={`grid grid-cols-[1fr_60px_70px] items-center gap-2 px-3 py-2 ${i > 0 ? "border-t border-line" : ""} font-mono text-[11px]`}>
                <span className="truncate text-fg">{q.name}</span>
                <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-center font-mono text-[10px] text-fg-muted">{q.t}</span>
                <span className="mono-num text-right text-fg-muted">{q.q}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-md border border-amber/30 bg-amber/[0.04] px-3 py-2 text-[11px] text-amber">
            <div className="flex items-center gap-1.5 font-medium">
              <span className="size-1.5 rounded-full bg-amber" />
              <span className="font-mono uppercase tracking-wider text-[10px]">failed lookups · 284</span>
            </div>
            <div className="mt-1 font-mono text-[10px] text-fg-muted">
              top NXDOMAIN: <span className="text-fg">_dmarc.legacy.chronark.dev</span> (142x)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HealthChecks() {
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
    <aside className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Health checks</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Re-evaluated every 5 min</div>
        </div>
        <span className="font-mono text-[10px] text-fg-muted">8/10 ok</span>
      </div>
      <div className="divide-y divide-line">
        {checks.map((c) => {
          const tone = c.status === "ok" ? "text-green" : c.status === "warn" ? "text-amber" : "text-red";
          const dot = c.status === "ok" ? "bg-green" : c.status === "warn" ? "bg-amber" : "bg-red";
          return (
            <div key={c.name} className="flex items-start gap-2 px-4 py-2.5">
              <span className={`mt-1 size-1.5 shrink-0 rounded-full ${dot}`} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-mono text-[11px] text-fg">{c.name}</span>
                  <span className={`ml-auto shrink-0 font-mono text-[9px] uppercase tracking-wider ${tone}`}>{c.status}</span>
                </div>
                <div className="mt-0.5 truncate text-[10px] text-fg-muted">{c.detail}</div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

function BulkActions() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Bulk &amp; tools</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Audit, validate, and migrate zones safely</div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4">
        {[
          { i: "⤴", t: "Import zone file", d: "Paste a BIND-format zone or AXFR transfer · diff before apply" },
          { i: "⤓", t: "Export zone", d: "BIND, JSON, or Terraform · includes DNSSEC keys (encrypted)" },
          { i: "✓", t: "Validate records", d: "Resolve every record · check syntax, chain, and authority" },
          { i: "↗", t: "Test from external resolver", d: "Cloudflare, Google, Quad9 · compare to authority" },
        ].map((a, i) => (
          <button key={a.t} className={`flex items-start gap-3 p-5 text-left hover:bg-surface-2 ${i < 3 ? "border-b border-line lg:border-b-0 lg:border-r" : ""}`}>
            <span className="grid size-8 shrink-0 place-items-center rounded-md border border-line-strong bg-surface-2 font-mono text-[14px] text-fg">{a.i}</span>
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-medium text-fg">{a.t}</div>
              <div className="mt-0.5 text-[11px] text-fg-muted">{a.d}</div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
