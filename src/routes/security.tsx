import { createFileRoute } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/security")({
  component: SecurityPage,
});

function SecurityPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="security" />

      <PostureBanner />
      <KpiStrip />

      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <LiveAttackFeed />
        <TopPatterns />
      </div>

      <ThreatOrigins />

      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <FirewallRules />
        <BotClassification />
      </div>

      <KeyAbuseDetection />
      <AuthAnomalies />

      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Vulnerabilities />
        <AuditLog />
      </div>

      <Compliance />
    </>
  );
}

/* =========================================================================
   POSTURE BANNER
   ========================================================================= */

function PostureBanner() {
  return (
    <section className="relative mb-3 overflow-hidden rounded-xl border border-amber/30 bg-gradient-to-b from-amber/[0.04] to-surface px-5 py-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(251,191,36,0.08),transparent_50%)]" />
      <div className="relative flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2.5 rounded-md border border-amber/30 bg-amber/[0.08] px-3 py-1.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-amber" />
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-amber">Elevated</span>
        </span>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-medium text-fg">
            Scrape activity on <code className="font-mono text-xs text-amber">cdg1</code> exceeding baseline by <strong className="text-amber">22×</strong> · 89 unique IPs from{" "}
            <code className="font-mono text-xs">AS14061 DigitalOcean</code> targeting <code className="font-mono text-xs">/v1/keys.*</code>
          </div>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Auto-mitigation engaged at 09:47 UTC · firewall rule <code className="font-mono text-[10px]">wf_03kx</code> blocking · review recommended
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium hover:bg-surface-2">View incident</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.08] px-3 py-1.5 text-xs font-semibold text-amber hover:bg-amber/15">Acknowledge</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Threat score", v: "62", unit: "/100", delta: "↑ 18 vs 24h", up: false, spark: "M0,16 L10,17 L20,15 L30,16 L40,12 L50,11 L60,9 L70,7 L80,5", color: "amber" as const },
    { lbl: "Blocks · 24h", v: "34,287", delta: "↑ 22× baseline", up: false, spark: "M0,22 L10,21 L20,22 L30,20 L40,21 L50,18 L60,12 L70,8 L80,4", color: "red" as const },
    { lbl: "Auth failures", v: "847", unit: "/h", delta: "12 IPs · brute-force", up: false, spark: "M0,18 L10,17 L20,18 L30,15 L40,16 L50,14 L60,11 L70,9 L80,7", color: "amber" as const },
    { lbl: "Bot ratio", v: "31.4", unit: "%", delta: "↑ 4pp · BotID engaged", spark: "M0,16 L10,17 L20,15 L30,17 L40,14 L50,16 L60,13 L70,15 L80,12" },
    { lbl: "Active rules", v: "47", delta: "12 hot · 1 in shadow", spark: "M0,18 L20,17 L40,17 L60,15 L80,14" },
    { lbl: "Open advisories", v: "3", delta: "1 high · 2 medium", spark: "M0,18 L10,17 L20,18 L30,16 L40,17 L50,18 L60,17 L70,18 L80,17" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : "text-fg"}`}>
            {x.v}{x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.up ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "red" ? "var(--color-red)" : x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   LIVE ATTACK FEED + TOP PATTERNS
   ========================================================================= */

const FEED: Array<{ ts: string; sev: "high" | "med" | "low"; ip: string; country: string; sig: string; route: string; action: string; key?: string }> = [
  { ts: "10:42:18", sev: "high", ip: "147.182.231.4", country: "US", sig: "scrape · burst", route: "/v1/keys.verify", action: "blocked", key: "—" },
  { ts: "10:42:17", sev: "high", ip: "147.182.231.4", country: "US", sig: "scrape · burst", route: "/v1/keys.verify", action: "blocked" },
  { ts: "10:42:15", sev: "med",  ip: "203.0.113.42",  country: "DE", sig: "auth-fail · brute", route: "/v1/keys.verify", action: "ratelimited", key: "k_2pLwSm…" },
  { ts: "10:42:13", sev: "high", ip: "147.182.231.7", country: "US", sig: "scrape · burst", route: "/v1/keys.verify", action: "blocked" },
  { ts: "10:42:11", sev: "low",  ip: "84.21.18.99",   country: "GB", sig: "ua=empty",       route: "/v1/api.list",    action: "challenge" },
  { ts: "10:42:09", sev: "high", ip: "147.182.231.4", country: "US", sig: "scrape · burst", route: "/v1/keys.verify", action: "blocked" },
  { ts: "10:42:07", sev: "med",  ip: "172.105.88.12", country: "JP", sig: "path · /../",    route: "/v1/keys/..",     action: "blocked" },
  { ts: "10:42:05", sev: "high", ip: "147.182.231.9", country: "US", sig: "scrape · burst", route: "/v1/keys.verify", action: "blocked" },
  { ts: "10:42:03", sev: "med",  ip: "194.32.99.41",  country: "RU", sig: "sqli probe",     route: "/v1/keys.verify?id=1' OR 1=1", action: "blocked" },
  { ts: "10:42:00", sev: "low",  ip: "13.107.42.14",  country: "US", sig: "ua=bot-good",    route: "/v1/api.list",    action: "allowed" },
  { ts: "10:41:58", sev: "high", ip: "147.182.231.4", country: "US", sig: "scrape · burst", route: "/v1/keys.verify", action: "blocked" },
  { ts: "10:41:56", sev: "med",  ip: "203.0.113.42",  country: "DE", sig: "auth-fail · brute", route: "/v1/keys.verify", action: "ratelimited", key: "k_2pLwSm…" },
  { ts: "10:41:54", sev: "low",  ip: "8.8.4.4",       country: "—", sig: "x-fwd-for=10.*", route: "/v1/keys",        action: "blocked" },
  { ts: "10:41:52", sev: "high", ip: "147.182.231.5", country: "US", sig: "scrape · burst", route: "/v1/keys.verify", action: "blocked" },
];

function LiveAttackFeed() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-red" />
        </span>
        <span className="font-mono text-xs"><strong className="font-medium text-fg">live attack feed</strong> · all regions · 4,213 req/s · 31.4% blocked</span>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">filter: severity ≥ low</span>
      </div>
      <div className="grid grid-cols-[80px_60px_140px_40px_1fr_1fr_90px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>sev</span>
        <span>source</span>
        <span>geo</span>
        <span>signature</span>
        <span>route</span>
        <span className="text-right">action</span>
      </div>
      <div className="max-h-[420px] overflow-y-auto">
        {FEED.map((r, i) => (
          <FeedRow key={i} r={r} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing 14 of <strong className="text-fg">34,287</strong> events · last hour</span>
        <a href="#" className="text-fg-muted hover:text-fg">tail follow ON · pause</a>
      </div>
    </div>
  );
}

function FeedRow({ r }: { r: typeof FEED[number] }) {
  const sevCls = r.sev === "high" ? "text-red" : r.sev === "med" ? "text-amber" : "text-fg-muted";
  const sevDot = r.sev === "high" ? "bg-red" : r.sev === "med" ? "bg-amber" : "bg-fg-muted";
  const actCls = r.action === "blocked" ? "text-red" : r.action === "ratelimited" ? "text-amber" : r.action === "challenge" ? "text-amber" : "text-fg-muted";
  return (
    <div className="grid grid-cols-[80px_60px_140px_40px_1fr_1fr_90px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
      <span className="text-fg-dim mono-num">{r.ts}</span>
      <span className={`inline-flex items-center gap-1 ${sevCls}`}>
        <span className={`size-1 rounded-full ${sevDot}`} />
        {r.sev}
      </span>
      <span className="truncate text-fg">{r.ip}</span>
      <span className="text-fg-dim">{r.country}</span>
      <span className="truncate text-fg-muted">{r.sig}</span>
      <span className="truncate text-fg-muted">{r.route}</span>
      <span className={`text-right ${actCls}`}>{r.action}</span>
    </div>
  );
}

function TopPatterns() {
  const pats = [
    { name: "scrape · /v1/keys.* burst", count: 18432, share: 100, source: "AS14061 DigitalOcean", trend: "M0,18 L10,16 L20,14 L30,12 L40,10 L50,7 L60,5 L70,3 L80,2", red: true },
    { name: "x-forwarded-for=10.*", count: 4218, share: 23, source: "mixed", trend: "M0,16 L20,15 L40,14 L60,12 L80,11" },
    { name: "ua=empty", count: 2814, share: 15, source: "AS49981 OVH", trend: "M0,17 L20,16 L40,17 L60,15 L80,14" },
    { name: "auth-fail · burst on single key", count: 1842, share: 10, source: "203.0.113.42 (DE)", trend: "M0,18 L10,16 L20,18 L30,15 L40,16 L50,13 L60,15 L70,11 L80,9", amber: true },
    { name: "path traversal · /v1/keys/..", count: 412, share: 2, source: "172.105.88.12 (JP)", trend: "M0,18 L20,17 L40,17 L60,16 L80,16" },
    { name: "sqli probe in query", count: 287, share: 1.5, source: "194.32.99.41 (RU)", trend: "M0,18 L20,17 L40,17 L60,17 L80,16" },
    { name: "bodysize > 4MB", count: 38, share: 0.2, source: "mixed", trend: "M0,17 L20,17 L40,17 L60,17 L80,17" },
    { name: "TLS · weak cipher", count: 12, share: 0.1, source: "—", trend: "M0,17 L20,17 L40,17 L60,17 L80,17" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3 text-[13px] font-medium">
        <span>Top blocked patterns</span>
        <span className="font-mono text-[11px] font-normal text-fg-muted">last 1h</span>
      </div>
      {pats.map((p, i) => (
        <div key={i} className="border-t border-line px-4 py-2.5 hover:bg-surface-2">
          <div className="flex items-center justify-between gap-3">
            <span className="truncate font-mono text-xs text-fg">{p.name}</span>
            <span className={`mono-num text-xs font-medium ${p.red ? "text-red" : p.amber ? "text-amber" : "text-fg"}`}>{p.count.toLocaleString()}</span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${p.red ? "bg-red" : p.amber ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${p.share}%` }} />
            </span>
            <svg className="h-4 w-12" viewBox="0 0 80 22">
              <path d={p.trend} fill="none" stroke={p.red ? "var(--color-red)" : p.amber ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.2" />
            </svg>
          </div>
          <div className="mt-1 text-[10px] text-fg-dim">{p.source}</div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   THREAT ORIGINS — abstract globe-ish viz + table
   ========================================================================= */

function ThreatOrigins() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Threat origins</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Inbound block volume by country · last 24 hours</div>
        </div>
        <div className="flex gap-2 font-mono text-[11px] text-fg-muted">
          <span><strong className="text-fg">42</strong> countries</span>
          <span>·</span>
          <span><strong className="text-fg">3,118</strong> ASNs</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 px-5 py-4 lg:grid-cols-[1.5fr_1fr]">
        <WorldGrid />
        <CountryTable />
      </div>
    </section>
  );
}

function WorldGrid() {
  // 18×9 dot grid with hot regions
  const cells: Array<{ x: number; y: number; level: number }> = [];
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 18; x++) {
      // approximate landmass shape
      const inLand =
        (y >= 1 && y <= 3 && x >= 2 && x <= 7) || // N. America
        (y >= 4 && y <= 5 && x >= 4 && x <= 5) || // S. America
        (y >= 1 && y <= 3 && x >= 8 && x <= 10) || // Europe
        (y >= 2 && y <= 5 && x >= 9 && x <= 12) || // Africa
        (y >= 1 && y <= 4 && x >= 11 && x <= 16) || // Asia
        (y === 6 && x >= 14 && x <= 15); // Australia
      if (!inLand) continue;
      const r = Math.abs(Math.sin(x * 12.9 + y * 78.2) * 43758.5) % 1;
      cells.push({ x, y, level: r > 0.85 ? 4 : r > 0.65 ? 3 : r > 0.4 ? 2 : 1 });
    }
  }
  // hotspots: NYC, LDN, FRA, BOM, SAO, SYD area
  const hot = [
    { x: 5, y: 2, label: "iad", arc: true },
    { x: 9, y: 2, label: "lhr" },
    { x: 11, y: 3, label: "bom" },
    { x: 5, y: 5, label: "gru" },
    { x: 16, y: 6, label: "syd" },
  ];
  return (
    <div className="relative">
      <div className="rounded-xl border border-line bg-surface-2 p-4">
        <svg viewBox="0 0 360 180" className="w-full">
          {cells.map((c, i) => {
            const cls = c.level >= 4 ? "fill-fg-muted" : c.level === 3 ? "fill-fg-dim" : "fill-fg-dim/60";
            return <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r="1.6" className={cls} />;
          })}
          {/* attack origin pulses */}
          {hot.map((h, i) => (
            <g key={i}>
              {h.arc && (
                <path d={`M${h.x * 20 + 8},${h.y * 20 + 8} Q 100,80 ${5 * 20 + 8},${2 * 20 + 8}`} stroke="var(--color-red)" strokeWidth="0.5" fill="none" opacity="0.4" />
              )}
              <circle cx={h.x * 20 + 8} cy={h.y * 20 + 8} r="6" fill="var(--color-red)" opacity="0.18" />
              <circle cx={h.x * 20 + 8} cy={h.y * 20 + 8} r="3" fill="var(--color-red)" opacity="0.45" />
              <circle cx={h.x * 20 + 8} cy={h.y * 20 + 8} r="1.4" fill="var(--color-red)" />
              <text x={h.x * 20 + 14} y={h.y * 20 + 11} className="font-mono fill-fg-muted" fontSize="7">{h.label}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap gap-3.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-red" />active block</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-fg-muted" />normal traffic</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-fg-dim" />low traffic</span>
        <span className="ml-auto text-fg-dim">grid · approximate · last 1h</span>
      </div>
    </div>
  );
}

function CountryTable() {
  const rows = [
    { c: "🇺🇸", country: "United States", asn: "AS14061 DigitalOcean", count: 19842, share: 78, red: true },
    { c: "🇩🇪", country: "Germany", asn: "AS24940 Hetzner", count: 4218, share: 16 },
    { c: "🇯🇵", country: "Japan", asn: "AS2516 KDDI", count: 1814, share: 7 },
    { c: "🇷🇺", country: "Russia", asn: "AS9009 M247", count: 1287, share: 5, amber: true },
    { c: "🇬🇧", country: "United Kingdom", asn: "AS16276 OVH", count: 942, share: 3 },
    { c: "🇨🇳", country: "China", asn: "AS4134 Chinanet", count: 612, share: 2 },
    { c: "🇧🇷", country: "Brazil", asn: "AS28573 Claro", count: 287, share: 1 },
    { c: "🇮🇳", country: "India", asn: "AS9498 Bharti Airtel", count: 142, share: 0.5 },
  ];
  return (
    <div>
      <div className="mb-2 grid grid-cols-[20px_1fr_60px_50px] gap-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span /><span>country · top asn</span><span className="text-right">blocks</span><span />
      </div>
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-[20px_1fr_60px_50px] items-center gap-3 border-t border-line py-2 text-xs hover:bg-surface-2 first:border-t-0">
          <span className="text-base">{r.c}</span>
          <div className="min-w-0">
            <div className="truncate text-fg">{r.country}</div>
            <div className="truncate font-mono text-[10px] text-fg-dim">{r.asn}</div>
          </div>
          <span className={`mono-num text-right ${r.red ? "text-red" : r.amber ? "text-amber" : "text-fg-muted"}`}>{r.count.toLocaleString()}</span>
          <span className="h-1 overflow-hidden rounded bg-surface-2">
            <span className={`block h-full ${r.red ? "bg-red" : r.amber ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${r.share}%` }} />
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   FIREWALL RULES + BOT CLASSIFICATION
   ========================================================================= */

function FirewallRules() {
  const rules = [
    { id: "wf_03kx", name: "Burst on /v1/keys.*", action: "block", hits: 18432, last: "now", state: "hot", trend: "M0,16 L20,14 L40,10 L60,6 L80,2", scope: "match.path ~ /^\\/v1\\/keys/ AND rate > 200/min" },
    { id: "wf_018a", name: "x-forwarded-for=10.*", action: "block", hits: 4218, last: "1m", state: "active", trend: "M0,16 L20,15 L40,14 L60,12 L80,11", scope: "header(x-forwarded-for) ~ /^10\\./" },
    { id: "wf_022b", name: "Empty user-agent", action: "challenge", hits: 2814, last: "8m", state: "active", trend: "M0,17 L20,16 L40,17 L60,15 L80,14", scope: "ua = '' AND request.method != OPTIONS" },
    { id: "wf_017c", name: "Brute auth on single key", action: "ratelimit 10/m", hits: 1842, last: "1m", state: "hot", trend: "M0,18 L20,16 L40,18 L60,14 L80,8", scope: "fail_count_per_key > 10 in 1m" },
    { id: "wf_012d", name: "Path traversal", action: "block", hits: 412, last: "12m", state: "active", trend: "M0,18 L20,17 L40,17 L60,16 L80,16", scope: "path ~ /(\\.{2}|%2e%2e)/" },
    { id: "wf_009e", name: "SQLi probe in query", action: "block", hits: 287, last: "8m", state: "active", trend: "M0,18 L20,17 L40,17 L60,17 L80,16", scope: "query ~ /(union\\s+select|or\\s+1=1)/i" },
    { id: "wf_005f", name: "Body > 4MB", action: "block", hits: 38, last: "44m", state: "active", trend: "M0,17 L40,17 L80,17", scope: "request.body.size > 4194304" },
    { id: "wf_001x", name: "Geo: sanctioned regions", action: "block", hits: 0, last: "—", state: "shadow", trend: "M0,17 L80,17", scope: "geo.country IN ['XX', 'YY']" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Firewall rules</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">47 active · 12 hot · 1 in shadow mode</div>
        </div>
        <div className="flex gap-2">
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">Audit</a>
          <a href="#" className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">+ New rule</a>
        </div>
      </div>
      <div className="grid grid-cols-[80px_1fr_90px_70px_60px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span><span>rule</span><span>action</span><span className="text-right">hits/h</span><span className="text-right">trend</span><span className="text-right">last</span>
      </div>
      {rules.map((r) => {
        const hot = r.state === "hot";
        const shadow = r.state === "shadow";
        return (
          <div key={r.id} className="border-t border-line px-4 py-2.5 hover:bg-surface-2">
            <div className="grid grid-cols-[80px_1fr_90px_70px_60px_60px] items-center gap-3 text-xs">
              <span className="font-mono text-[10px] text-fg-dim">{r.id}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {hot && <span className="size-1 rounded-full bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.6)]" />}
                  {!hot && !shadow && <span className="size-1 rounded-full bg-fg-muted" />}
                  {shadow && <span className="size-1 rounded-full bg-fg-dim ring-1 ring-fg-dim/50" />}
                  <span className={`truncate ${shadow ? "text-fg-dim" : "text-fg"}`}>{r.name}</span>
                  {shadow && <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">shadow</span>}
                </div>
              </div>
              <span className={`font-mono text-[11px] ${r.action === "block" ? "text-red" : r.action === "challenge" ? "text-amber" : "text-fg-muted"}`}>{r.action}</span>
              <span className={`mono-num text-right ${hot ? "text-red" : "text-fg"}`}>{r.hits.toLocaleString()}</span>
              <svg className="h-4 w-12 ml-auto" viewBox="0 0 80 22">
                <path d={r.trend} fill="none" stroke={hot ? "var(--color-red)" : "var(--color-fg-dim)"} strokeWidth="1.2" />
              </svg>
              <span className="text-right font-mono text-[10px] text-fg-dim">{r.last}</span>
            </div>
            <div className="mt-1.5 truncate font-mono text-[10px] text-fg-dim">└ {r.scope}</div>
          </div>
        );
      })}
    </div>
  );
}

function BotClassification() {
  const segs = [
    { label: "Verified browser", pct: 47.2, color: "var(--color-fg)", desc: "passed JS challenge + TLS fingerprint" },
    { label: "API client (verified)", pct: 21.4, color: "#b8b8be", desc: "signed with workspace key" },
    { label: "Search bot (allowed)", pct: 4.8, color: "var(--color-fg-muted)", desc: "Googlebot, Bingbot, …" },
    { label: "Bot · suspicious", pct: 5.2, color: "var(--color-amber)", desc: "headless Chrome, missing headers" },
    { label: "Bot · malicious", pct: 21.4, color: "var(--color-red)", desc: "scrape, scan, brute" },
  ];
  let cum = 0;
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Bot vs human classification</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">14.2M requests · last 24h · powered by Unkey BotID</div>
      </div>
      <div className="px-5 py-5">
        <div className="flex h-3 overflow-hidden rounded-full bg-surface-2">
          {segs.map((s, i) => {
            cum += s.pct;
            return <div key={i} style={{ width: `${s.pct}%`, background: s.color }} />;
          })}
        </div>
        <div className="mt-4 flex flex-col gap-2.5">
          {segs.map((s, i) => (
            <div key={i} className="grid grid-cols-[12px_1fr_60px] items-center gap-3 text-xs">
              <span className="size-2 rounded-sm" style={{ background: s.color }} />
              <div className="min-w-0">
                <div className="truncate text-fg">{s.label}</div>
                <div className="truncate text-[10px] text-fg-muted">{s.desc}</div>
              </div>
              <span className="mono-num text-right font-mono text-[11px] text-fg">{s.pct}%</span>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
          <Stat lbl="Challenges issued" val="2.1k" sub="/ hour" />
          <Stat lbl="Solve rate" val="61%" sub="median 1.4s" />
          <Stat lbl="False positives" val="0.04%" sub="reported" />
        </div>
      </div>
    </div>
  );
}

function Stat({ lbl, val, sub, color }: { lbl: string; val: string; sub: string; color?: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className={`mono-num text-base font-semibold ${color ?? ""}`}>{val}<span className="ml-1 text-[10px] font-normal text-fg-muted">{sub}</span></div>
    </div>
  );
}

/* =========================================================================
   API KEY ABUSE
   ========================================================================= */

function KeyAbuseDetection() {
  const rows = [
    { key: "k_2pLwSm9aQ4nM…", customer: "fireworks-ai", reason: "brute-force from 12 IPs · 847 fails/h", risk: 91, action: "auto-ratelimited", since: "26m" },
    { key: "k_7zJmRb1xYqWp…", customer: "midday", reason: "leaked in public gist · github/abc123/notes.md", risk: 88, action: "rotate required", since: "1h", external: true },
    { key: "k_3xQv9LpZ8nFx…", customer: "cal.com", reason: "shared across 3 unique TLS fingerprints", risk: 64, action: "review", since: "3h" },
    { key: "k_dashboard_int", customer: "internal", reason: "anomalous burst · 12× baseline", risk: 42, action: "monitoring", since: "8m" },
    { key: "k_5xVnPlKj4tBh…", customer: "dub", reason: "geo-impossible · DE→JP in 4m", risk: 78, action: "challenge", since: "12m" },
    { key: "k_8nR2TqWfPa9d…", customer: "papermark", reason: "user-agent fingerprint changed mid-session", risk: 36, action: "monitoring", since: "22m" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Key abuse detection</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Behavioral signals across 14M req · last 24h</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Tuning →</a>
      </div>
      <div className="grid grid-cols-[180px_120px_1fr_70px_120px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>key</span><span>workspace</span><span>signal</span><span className="text-right">risk</span><span>action</span><span className="text-right">since</span>
      </div>
      {rows.map((r, i) => {
        const tone = r.risk >= 80 ? "red" : r.risk >= 50 ? "amber" : "fg-muted";
        return (
          <div key={i} className="grid grid-cols-[180px_120px_1fr_70px_120px_60px] items-center gap-3 border-t border-line px-5 py-2.5 text-xs hover:bg-surface-2">
            <span className="truncate font-mono text-[11px] text-fg">{r.key}</span>
            <span className="truncate text-fg-muted">{r.customer}</span>
            <span className="truncate text-fg-muted">
              {r.reason}
              {r.external && <span className="ml-2 rounded border border-red/30 bg-red/[0.04] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">external leak</span>}
            </span>
            <span className={`text-right font-mono text-[12px] font-semibold text-${tone}`}>{r.risk}</span>
            <span className="font-mono text-[11px] text-fg-muted">{r.action}</span>
            <span className="text-right font-mono text-[10px] text-fg-dim">{r.since}</span>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   AUTH ANOMALIES
   ========================================================================= */

function AuthAnomalies() {
  const cards = [
    { lbl: "Failed verifications", v: "12,418", sub: "/24h · ↑ 412% baseline", spark: "M0,18 L10,16 L20,17 L30,14 L40,12 L50,9 L60,6 L70,4 L80,2", red: true },
    { lbl: "Distinct attacker IPs", v: "147", sub: "12 with > 100 attempts", spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
    { lbl: "Geo-impossible", v: "23", sub: "logins flagged", spark: "M0,18 L20,17 L40,16 L60,15 L80,14" },
    { lbl: "Session hijack signals", v: "4", sub: "TLS fingerprint mismatch", spark: "M0,18 L40,17 L80,16", amber: true },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Authentication anomalies</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Across all key-verify endpoints · last 24 hours</div>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.lbl} className="relative bg-surface px-5 py-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{c.lbl}</div>
            <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tighter ${c.red ? "text-red" : c.amber ? "text-amber" : "text-fg"}`}>{c.v}</div>
            <div className="mt-1 text-[11px] text-fg-muted">{c.sub}</div>
            <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22">
              <path d={c.spark} fill="none" stroke={c.red ? "var(--color-red)" : c.amber ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" />
            </svg>
          </div>
        ))}
      </div>
      <div className="border-t border-line px-5 py-4">
        <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Top attackers · last 1h</div>
        <div className="grid grid-cols-1 gap-1.5 lg:grid-cols-2">
          {[
            { ip: "203.0.113.42", country: "🇩🇪 DE", asn: "AS24940 Hetzner", attempts: 847, keys: 412, span: "26m", risk: 91 },
            { ip: "147.182.231.4", country: "🇺🇸 US", asn: "AS14061 DigitalOcean", attempts: 624, keys: 1, span: "11m", risk: 78 },
            { ip: "194.32.99.41", country: "🇷🇺 RU", asn: "AS9009 M247", attempts: 318, keys: 84, span: "47m", risk: 88 },
            { ip: "172.105.88.12", country: "🇯🇵 JP", asn: "AS2516 KDDI", attempts: 287, keys: 12, span: "1h", risk: 64 },
          ].map((r, i) => {
            const tone = r.risk >= 80 ? "red" : r.risk >= 50 ? "amber" : "fg-muted";
            return (
              <div key={i} className="grid grid-cols-[140px_60px_1fr_60px_60px_50px] items-center gap-2 border-t border-line py-2 text-xs first:border-t-0">
                <span className="truncate font-mono text-[11px] text-fg">{r.ip}</span>
                <span className="text-[11px] text-fg-muted">{r.country}</span>
                <span className="truncate font-mono text-[10px] text-fg-dim">{r.asn}</span>
                <span className="mono-num text-right text-[11px] text-fg">{r.attempts}</span>
                <span className="mono-num text-right text-[10px] text-fg-muted">{r.keys} keys</span>
                <span className={`mono-num text-right text-[11px] font-semibold text-${tone}`}>{r.risk}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   VULNERABILITIES + AUDIT LOG (two-up)
   ========================================================================= */

function Vulnerabilities() {
  const advisories = [
    { id: "GHSA-vh72-4mp4-7gvx", sev: "high", pkg: "h2 (rust)", cur: "0.4.6", fix: "0.4.7", desc: "DoS via stream reset spam (CVE-2024-52001)", route: "svc/gateway", age: "3 days" },
    { id: "GHSA-32cf-9q5w-fc34", sev: "med", pkg: "@opentelemetry/sdk-node", cur: "0.55.1", fix: "0.55.2", desc: "Memory leak in spans with circular refs", route: "web/dashboard", age: "1 week" },
    { id: "GHSA-r9hp-22qg-cw28", sev: "med", pkg: "go-jose", cur: "v4.0.4", fix: "v4.0.5", desc: "JWT confusion — alg=none not strictly rejected", route: "internal/auth", age: "2 weeks" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Open advisories</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Dependency security · 1 high · 2 medium</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Dependabot →</a>
      </div>
      {advisories.map((a) => {
        const tone = a.sev === "high" ? "red" : a.sev === "med" ? "amber" : "fg-muted";
        return (
          <div key={a.id} className="border-t border-line px-5 py-3 hover:bg-surface-2">
            <div className="flex items-center gap-2.5">
              <span className={`pill border-${tone}/30 bg-${tone}/[0.05] text-${tone} font-mono text-[9px] uppercase tracking-wider`}>{a.sev}</span>
              <span className="font-mono text-[11px] text-fg">{a.pkg}</span>
              <span className="font-mono text-[11px] text-fg-dim">{a.cur} → <span className="text-green">{a.fix}</span></span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">{a.age}</span>
            </div>
            <div className="mt-1.5 text-[12px] text-fg-muted">{a.desc}</div>
            <div className="mt-1 flex items-center gap-2 font-mono text-[10px] text-fg-dim">
              <span>{a.id}</span>·<span>affects {a.route}</span>
            </div>
          </div>
        );
      })}
      <div className="border-t border-line bg-surface-2 px-5 py-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-fg-muted">Patched in last 30d: <strong className="text-fg">14</strong> · auto-merge enabled</span>
          <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Settings →</a>
        </div>
      </div>
    </div>
  );
}

function AuditLog() {
  const events = [
    { ts: "10:38:14", who: "chronark", act: "promoted", target: "v2.0.132", env: "production", icon: "promote" },
    { ts: "09:47:02", who: "system", act: "engaged auto-mitigation", target: "wf_03kx", env: "all regions", icon: "shield", red: true },
    { ts: "09:41:18", who: "perkinsjr", act: "rotated", target: "k_7zJmRb1xYqWp…", env: "midday workspace", icon: "key" },
    { ts: "08:22:41", who: "Flo4604", act: "added rule", target: "wf_03kx · burst on /v1/keys.*", env: "—", icon: "plus" },
    { ts: "07:14:06", who: "system", act: "auto-detected leak", target: "k_7zJmRb1xYqWp…", env: "github.com/abc123", icon: "alert", amber: true },
    { ts: "yesterday", who: "chronark", act: "revoked", target: "k_old_test_key_xx", env: "internal", icon: "revoke" },
    { ts: "yesterday", who: "ogzhanolguncu", act: "edited rule", target: "wf_017c · brute auth", env: "—", icon: "edit" },
    { ts: "2d ago", who: "system", act: "rolled certificate", target: "*.unkey.app", env: "Let's Encrypt", icon: "cert", green: true },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Audit log</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Admin and system actions · last 48h</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Export →</a>
      </div>
      <div className="px-5">
        {events.map((e, i) => (
          <div key={i} className="grid grid-cols-[68px_18px_1fr] gap-3 border-t border-line py-2.5 text-xs first:border-t-0">
            <span className="font-mono text-[10px] text-fg-dim mono-num pt-0.5">{e.ts}</span>
            <span className={`grid size-[18px] place-items-center rounded-full border ${e.red ? "border-red/40 bg-red/10 text-red" : e.amber ? "border-amber/40 bg-amber/10 text-amber" : e.green ? "border-green/40 bg-green/10 text-green" : "border-line-strong bg-surface-2 text-fg-muted"}`}>
              <AuditIcon kind={e.icon} />
            </span>
            <div className="min-w-0">
              <span className="font-medium text-fg">{e.who}</span>{" "}
              <span className="text-fg-muted">{e.act}</span>{" "}
              <span className="font-mono text-[11px] text-fg">{e.target}</span>
              {e.env !== "—" && <span className="ml-1 text-[11px] text-fg-dim">· {e.env}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AuditIcon({ kind }: { kind: string }) {
  const common = { width: "10", height: "10", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  switch (kind) {
    case "shield":
      return <svg {...common}><path d="M7.467.133a1.748 1.748 0 0 1 1.066 0l5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667Z" /></svg>;
    case "key":
      return <svg {...common}><path d="M10.5 0a5.5 5.5 0 0 0-5.39 6.598l-4.844 4.844A1.75 1.75 0 0 0 0 12.336V14.5C0 14.776.224 15 .5 15H4a.75.75 0 0 0 .75-.75V13h1.25a.75.75 0 0 0 .75-.75V11h1.25c.483 0 .926-.196 1.245-.515l1.44-1.44A5.5 5.5 0 1 0 10.5 0Z" /></svg>;
    case "plus":
      return <svg {...common}><path d="M7.75 2a.75.75 0 0 1 .75.75V7h4.25a.75.75 0 0 1 0 1.5H8.5v4.25a.75.75 0 0 1-1.5 0V8.5H2.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z" /></svg>;
    case "alert":
      return <svg {...common}><path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767ZM8 5c.535 0 .954.462.9.995l-.35 3.507a.553.553 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5Zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" /></svg>;
    case "promote":
      return <svg {...common}><path d="M5 .75a.75.75 0 0 1 .75.75v6.69l3.22-3.22a.75.75 0 0 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.22 3.22V1.5A.75.75 0 0 1 5 .75ZM2 12a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 2 12Z" /></svg>;
    case "revoke":
      return <svg {...common}><path d="M3.75 7.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z" /></svg>;
    case "edit":
      return <svg {...common}><path d="M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.756l8.61-8.61Z" /></svg>;
    case "cert":
      return <svg {...common}><path d="M3.75 1.5a.25.25 0 0 0-.25.25v11.5c0 .138.112.25.25.25h6.5a.75.75 0 0 1 0 1.5h-6.5A1.75 1.75 0 0 1 2 13.25V1.75C2 .784 2.784 0 3.75 0h5.586c.464 0 .909.184 1.237.513l2.914 2.914A1.75 1.75 0 0 1 14 4.664v.586a.75.75 0 0 1-1.5 0v-.586a.25.25 0 0 0-.073-.176L9.513 1.573a.25.25 0 0 0-.177-.073H3.75Z" /></svg>;
    default:
      return <svg {...common}><circle cx="8" cy="8" r="3" /></svg>;
  }
}

/* =========================================================================
   COMPLIANCE
   ========================================================================= */

function Compliance() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Compliance & posture</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Continuous evidence collection · last verified just now</div>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-6">
        <Posture name="SOC 2 Type II" status="ok" detail="audit window 2026-04-30" />
        <Posture name="HIPAA" status="ok" detail="BAA in place · 14 controls" />
        <Posture name="GDPR" status="ok" detail="DPAs · 23 sub-processors" />
        <Posture name="ISO 27001" status="progress" detail="stage 2 in May 2026" />
        <Posture name="PCI DSS" status="na" detail="not in scope" />
        <Posture name="SBOM" status="ok" detail="generated each release" />
      </div>
      <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-3">
        <CertCard host="api.unkey.com" issuer="Let's Encrypt R3" expires="58 days" auto />
        <CertCard host="*.unkey.app" issuer="Let's Encrypt R3" expires="62 days" auto />
        <CertCard host="dashboard.unkey.com" issuer="Cloudflare Origin CA" expires="11 months" />
      </div>
    </section>
  );
}

function Posture({ name, status, detail }: { name: string; status: "ok" | "progress" | "na"; detail: string }) {
  const tone = status === "ok" ? "green" : status === "progress" ? "amber" : "fg-muted";
  return (
    <div className="bg-surface px-4 py-3.5">
      <div className="flex items-center gap-1.5">
        <span className={`size-1.5 rounded-full bg-${tone}`} />
        <span className="text-[12px] font-medium text-fg">{name}</span>
      </div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        {status === "ok" ? "compliant" : status === "progress" ? "in progress" : "n/a"}
      </div>
      <div className="mt-1 text-[11px] text-fg-muted">{detail}</div>
    </div>
  );
}

function CertCard({ host, issuer, expires, auto }: { host: string; issuer: string; expires: string; auto?: boolean }) {
  return (
    <div className="bg-surface px-5 py-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-fg">{host}</span>
        {auto && <span className="font-mono text-[9px] uppercase tracking-wider text-green">auto-renew</span>}
      </div>
      <div className="mt-1.5 text-[11px] text-fg-muted">{issuer}</div>
      <div className="mt-2.5 flex items-center gap-2">
        <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
          <span className="block h-full bg-fg-muted" style={{ width: "20%" }} />
        </span>
        <span className="font-mono text-[10px] text-fg-dim">expires in {expires}</span>
      </div>
    </div>
  );
}
