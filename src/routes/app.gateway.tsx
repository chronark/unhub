import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/gateway")({
  component: GatewayPage,
});

function GatewayPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <LiveDecisionsFeed />
      <ActiveRules />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <PolicyEditor />
        <TopPatterns />
      </div>
      <RegionDistribution />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Gateway</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Gateway</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <span className="font-mono">
            <strong className="text-fg mono-num">3,847</strong>
            <span className="text-fg-dim"> req/s deciding</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-green mono-num">94.2%</span>
            <span className="text-fg-dim"> allowed</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-amber mono-num">3.1%</span>
            <span className="text-fg-dim"> challenged</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-red mono-num">2.7%</span>
            <span className="text-fg-dim"> blocked</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export rules</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New rule</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Decisions · 24h", v: "318", unit: "M", delta: "↑ 6.4% vs prev", up: true, spark: "M0,22 L8,21 L16,18 L24,17 L32,15 L40,13 L48,11 L56,10 L64,8 L72,7 L80,5" },
    { lbl: "Allowed", v: "94.2", unit: "%", delta: "299.6M req", spark: "M0,16 L20,15 L40,16 L60,15 L80,15", color: "green" as const },
    { lbl: "Challenged", v: "3.1", unit: "%", delta: "9.86M · 61% solved", spark: "M0,18 L20,17 L40,15 L60,14 L80,13", color: "amber" as const },
    { lbl: "Blocked", v: "8.59", unit: "M", delta: "2.7% of total", spark: "M0,22 L20,18 L40,14 L60,9 L80,4", color: "red" as const },
    { lbl: "Match latency p99", v: "1.2", unit: "ms", delta: "edge-evaluated", spark: "M0,17 L20,17 L40,16 L60,17 L80,16" },
    { lbl: "Active rules", v: "23", delta: "4 hot · 2 in shadow", spark: "M0,18 L20,17 L40,17 L60,16 L80,15" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg"}`}>
            {x.v}{x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "red" ? "var(--color-red)" : x.color === "amber" ? "var(--color-amber)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"}
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   LIVE DECISIONS FEED
   ========================================================================= */

const FEED: Array<{
  ts: string;
  sev: "high" | "med" | "low" | "ok";
  ip: string;
  geo: string;
  rule: string | null;
  route: string;
  action: "allow" | "challenge" | "block" | "ratelimit";
  added: string;
  identity?: string;
}> = [
  { ts: "10:42:18.412", sev: "high", ip: "147.182.231.4", geo: "🇺🇸 iad1", rule: "wf_03kx · burst on /v1/keys.*", route: "POST /v1/keys.verify", action: "block", added: "+0.4ms" },
  { ts: "10:42:18.398", sev: "ok",   ip: "73.42.18.221",  geo: "🇺🇸 iad1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "fireworks-ai" },
  { ts: "10:42:18.371", sev: "high", ip: "147.182.231.4", geo: "🇺🇸 iad1", rule: "wf_03kx · burst on /v1/keys.*", route: "POST /v1/keys.verify", action: "block", added: "+0.4ms" },
  { ts: "10:42:18.344", sev: "ok",   ip: "82.18.114.9",   geo: "🇬🇧 lhr1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "cal.com" },
  { ts: "10:42:18.321", sev: "med",  ip: "203.0.113.42",  geo: "🇩🇪 cdg1", rule: "wf_017c · brute auth on key", route: "POST /v1/keys.verify", action: "ratelimit", added: "+0.6ms", identity: "midday" },
  { ts: "10:42:18.298", sev: "ok",   ip: "13.107.42.14",  geo: "🇺🇸 iad1", rule: null, route: "GET /v1/api.list", action: "allow", added: "+0.2ms", identity: "mintlify" },
  { ts: "10:42:18.271", sev: "low",  ip: "84.21.18.99",   geo: "🇬🇧 lhr1", rule: "wf_022b · empty user-agent", route: "POST /v1/keys.verify", action: "challenge", added: "+1.1ms" },
  { ts: "10:42:18.244", sev: "high", ip: "147.182.231.7", geo: "🇺🇸 iad1", rule: "wf_03kx · burst on /v1/keys.*", route: "POST /v1/keys.verify", action: "block", added: "+0.4ms" },
  { ts: "10:42:18.218", sev: "ok",   ip: "104.28.42.91",  geo: "🇸🇬 sin1", rule: null, route: "POST /v1/ratelimit/limit", action: "allow", added: "+0.3ms", identity: "dub" },
  { ts: "10:42:18.198", sev: "med",  ip: "172.105.88.12", geo: "🇯🇵 sin1", rule: "wf_012d · path traversal", route: "GET /v1/keys/..", action: "block", added: "+0.5ms" },
  { ts: "10:42:18.171", sev: "ok",   ip: "62.149.18.4",   geo: "🇮🇹 cdg1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "papermark" },
  { ts: "10:42:18.144", sev: "high", ip: "147.182.231.9", geo: "🇺🇸 iad1", rule: "wf_03kx · burst on /v1/keys.*", route: "POST /v1/keys.verify", action: "block", added: "+0.4ms" },
  { ts: "10:42:18.118", sev: "med",  ip: "194.32.99.41",  geo: "🇷🇺 cdg1", rule: "wf_009e · sqli probe in query", route: "POST /v1/keys.verify", action: "block", added: "+0.7ms" },
  { ts: "10:42:18.091", sev: "ok",   ip: "189.4.18.221",  geo: "🇧🇷 gru1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "formbricks" },
  { ts: "10:42:18.064", sev: "low",  ip: "8.8.4.4",       geo: "🇺🇸 iad1", rule: "wf_018a · x-forwarded-for=10.*", route: "POST /v1/keys.verify", action: "block", added: "+0.3ms" },
  { ts: "10:42:18.041", sev: "ok",   ip: "117.220.18.42", geo: "🇮🇳 bom1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "fireworks-ai" },
  { ts: "10:42:18.018", sev: "high", ip: "147.182.231.4", geo: "🇺🇸 iad1", rule: "wf_03kx · burst on /v1/keys.*", route: "POST /v1/keys.verify", action: "block", added: "+0.4ms" },
  { ts: "10:42:17.991", sev: "ok",   ip: "73.42.18.221",  geo: "🇺🇸 iad1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "fireworks-ai" },
];

function LiveDecisionsFeed() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="font-mono text-xs">
          <strong className="font-medium text-fg">live decisions</strong>{" "}
          <span className="text-fg-muted">· edge-evaluated · </span>
          <span className="mono-num text-fg">3,847</span>
          <span className="text-fg-muted"> req/s</span>
        </span>
        <div className="ml-auto flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded-full border border-green/30 bg-green/[0.04] px-2 py-px text-green">allow 94.2%</span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2 py-px text-amber">challenge 3.1%</span>
          <span className="rounded-full border border-red/30 bg-red/[0.04] px-2 py-px text-red">block 2.7%</span>
          <Link to="/app/logs" className="ml-2 text-fg-muted hover:text-fg">Open in logs →</Link>
        </div>
      </div>
      <div className="grid grid-cols-[120px_50px_140px_90px_1fr_220px_80px_70px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>sev</span>
        <span>source</span>
        <span>geo</span>
        <span>matched rule · route</span>
        <span>identity / context</span>
        <span className="text-right">action</span>
        <span className="text-right">added</span>
      </div>
      <div className="max-h-[420px] overflow-y-auto">
        {FEED.map((r, i) => (
          <FeedRow key={i} r={r} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing 18 of <strong className="text-fg mono-num">318,420,184</strong> decisions · last 24h</span>
        <span className="font-mono text-fg-dim">tail follow ON · ⏸ pause</span>
      </div>
    </section>
  );
}

function FeedRow({ r }: { r: (typeof FEED)[number] }) {
  const sevCls = r.sev === "high" ? "text-red" : r.sev === "med" ? "text-amber" : r.sev === "low" ? "text-fg-muted" : "text-fg-dim";
  const sevDot = r.sev === "high" ? "bg-red" : r.sev === "med" ? "bg-amber" : r.sev === "low" ? "bg-fg-muted" : "bg-fg-dim";
  const actCls = r.action === "block" ? "text-red" : r.action === "ratelimit" ? "text-amber" : r.action === "challenge" ? "text-amber" : "text-green";
  return (
    <div className="grid grid-cols-[120px_50px_140px_90px_1fr_220px_80px_70px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
      <span className="text-fg-dim mono-num">{r.ts}</span>
      <span className={`inline-flex items-center gap-1 text-[10px] ${sevCls}`}>
        <span className={`size-1 rounded-full ${sevDot}`} />
        {r.sev}
      </span>
      <span className="truncate text-fg mono-num">{r.ip}</span>
      <span className="text-fg-dim">{r.geo}</span>
      <span className="min-w-0 truncate">
        {r.rule ? (
          <span className={r.action === "block" ? "text-red" : "text-amber"}>{r.rule}</span>
        ) : (
          <span className="text-fg-dim">— no rule</span>
        )}
        <span className="ml-2 text-fg-muted">{r.route}</span>
      </span>
      <span className="truncate text-fg-muted">{r.identity ? r.identity : <span className="text-fg-dim">anonymous</span>}</span>
      <span className={`text-right ${actCls}`}>{r.action}</span>
      <span className="text-right text-fg-dim mono-num">{r.added}</span>
    </div>
  );
}

/* =========================================================================
   ACTIVE RULES
   ========================================================================= */

const RULES: Array<{
  id: string;
  name: string;
  scope: string;
  action: string;
  hits: number;
  last: string;
  state: "hot" | "active" | "shadow";
  trend: string;
}> = [
  { id: "wf_03kx", name: "Burst on /v1/keys.*", scope: "match.path ~ /^\\/v1\\/keys/ AND rate > 200/min", action: "block", hits: 18432, last: "now", state: "hot", trend: "M0,18 L20,15 L40,11 L60,6 L80,2" },
  { id: "wf_017c", name: "Brute auth on single key", scope: "fail_count_per_key > 10 in 1m", action: "ratelimit 10/m", hits: 1842, last: "1m", state: "hot", trend: "M0,18 L20,16 L40,18 L60,14 L80,8" },
  { id: "wf_018a", name: "Forwarded private CIDR", scope: "header(x-forwarded-for) ~ /^10\\./", action: "block", hits: 4218, last: "1m", state: "active", trend: "M0,16 L20,15 L40,14 L60,12 L80,11" },
  { id: "wf_022b", name: "Empty user-agent", scope: "ua = '' AND request.method != OPTIONS", action: "challenge", hits: 2814, last: "8m", state: "active", trend: "M0,17 L20,16 L40,17 L60,15 L80,14" },
  { id: "wf_012d", name: "Path traversal", scope: "path ~ /(\\.{2}|%2e%2e)/", action: "block", hits: 412, last: "12m", state: "active", trend: "M0,18 L20,17 L40,17 L60,16 L80,16" },
  { id: "wf_009e", name: "SQLi probe in query", scope: "query ~ /(union\\s+select|or\\s+1=1)/i", action: "block", hits: 287, last: "8m", state: "active", trend: "M0,18 L20,17 L40,17 L60,17 L80,16" },
  { id: "wf_005f", name: "Body > 4MB", scope: "request.body.size > 4194304", action: "block", hits: 38, last: "44m", state: "active", trend: "M0,17 L40,17 L80,17" },
  { id: "wf_002s", name: "Geo: sanctioned regions", scope: "geo.country IN ['XX', 'YY']", action: "block", hits: 0, last: "—", state: "shadow", trend: "M0,17 L80,17" },
  { id: "wf_001s", name: "ASN reputation < 30", scope: "ip.asn.reputation < 30 AND identity = null", action: "challenge", hits: 0, last: "—", state: "shadow", trend: "M0,17 L80,17" },
];

function ActiveRules() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Active rules</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            23 rules · 2 hot · 2 in shadow mode · evaluated edge-side in p99 1.2ms
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
            {[["all", "23", true], ["hot", "2"], ["shadow", "2"], ["disabled", "4"]].map(([l, n, a]) => (
              <a
                key={l as string}
                href="#"
                className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
              >
                {l}
                <span className="text-fg-dim">{n}</span>
              </a>
            ))}
          </div>
          <a href="#" className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">+ New rule</a>
        </div>
      </div>
      <div className="grid grid-cols-[80px_1fr_110px_70px_60px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span>
        <span>rule · scope</span>
        <span>action</span>
        <span className="text-right">hits/h</span>
        <span className="text-right">trend</span>
        <span className="text-right">last</span>
      </div>
      {RULES.map((r) => {
        const hot = r.state === "hot";
        const shadow = r.state === "shadow";
        return (
          <div key={r.id} className="border-t border-line px-4 py-2.5 hover:bg-surface-2">
            <div className="grid grid-cols-[80px_1fr_110px_70px_60px_60px] items-center gap-3 text-xs">
              <span className="font-mono text-[10px] text-fg-dim">{r.id}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {hot && <span className="size-1 rounded-full bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.6)]" />}
                  {!hot && !shadow && <span className="size-1 rounded-full bg-fg-muted" />}
                  {shadow && <span className="size-1 rounded-full bg-fg-dim ring-1 ring-fg-dim/50" />}
                  <span className={`truncate ${shadow ? "text-fg-dim" : "text-fg"}`}>{r.name}</span>
                  {shadow && <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">shadow</span>}
                  {hot && <span className="font-mono text-[9px] uppercase tracking-wider text-red">on fire</span>}
                </div>
              </div>
              <span
                className={`font-mono text-[11px] ${
                  r.action === "block" ? "text-red" : r.action.startsWith("ratelimit") ? "text-amber" : r.action === "challenge" ? "text-amber" : "text-fg-muted"
                }`}
              >
                {r.action}
              </span>
              <span className={`mono-num text-right ${hot ? "text-red" : shadow ? "text-fg-dim" : "text-fg"}`}>{r.hits.toLocaleString()}</span>
              <svg className="ml-auto h-4 w-12" viewBox="0 0 80 22">
                <path d={r.trend} fill="none" stroke={hot ? "var(--color-red)" : shadow ? "var(--color-fg-dim)" : "var(--color-fg-muted)"} strokeWidth="1.2" />
              </svg>
              <span className="text-right font-mono text-[10px] text-fg-dim">{r.last}</span>
            </div>
            <div className="mt-1.5 truncate font-mono text-[10px] text-fg-dim">└ {r.scope}</div>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>
          showing all 9 of 23 rules · <a href="#" className="text-fg-muted hover:text-fg">show inactive</a>
        </span>
        <a href="#" className="text-fg-muted hover:text-fg">audit log →</a>
      </div>
    </section>
  );
}

/* =========================================================================
   POLICY EDITOR
   ========================================================================= */

function PolicyEditor() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="min-w-0">
          <h3 className="text-[13px] font-medium">Policy editor — wf_03kx</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Edited <span className="text-fg-muted">26m ago</span> by <span className="text-fg">chronark</span> · auto-applied to 4 regions · revision <code className="font-mono text-[10px] text-fg-dim">r_412</code>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">↻ Diff</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">⇄ Dry-run</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Deploy</button>
        </div>
      </div>

      {/* split: visual tree + raw */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr]">
        {/* VISUAL TREE */}
        <div className="border-b border-line p-4 lg:border-b-0 lg:border-r">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">conditions · all of</div>
          <div className="space-y-1.5">
            <PolicyNode kind="when" left="match.path" op="~" right={"/^\\/v1\\/keys/"} />
            <PolicyNode kind="and" left="rate(source.ip)" op=">" right="200/min" hot />
            <PolicyNode kind="and" left="ua.is_known_browser" op="=" right="false" />
            <PolicyNode kind="and-group" label="any of">
              <PolicyNode kind="when" indent left="ip.asn" op="IN" right="['AS14061', 'AS49981']" />
              <PolicyNode kind="or" indent left="ip.reputation" op="<" right="40" />
            </PolicyNode>
          </div>

          <div className="mt-5 mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">effects</div>
          <div className="space-y-1.5">
            <EffectNode label="action" value="block" tone="red" />
            <EffectNode label="ttl" value="response.cache(0s)" />
            <EffectNode label="emit" value="audit · slack#sec-alerts · pagerduty(P3)" />
            <EffectNode label="response" value="429 · { error: 'rate_exceeded', rule_id: 'wf_03kx' }" />
          </div>
        </div>

        {/* RAW POLICY YAML/EXPR */}
        <div className="bg-surface-2/50">
          <div className="flex items-center gap-2 border-b border-line px-4 py-2 text-[10px]">
            <button className="rounded border border-fg/40 bg-surface px-2 py-0.5 font-mono text-fg">policy.yaml</button>
            <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-fg-muted hover:text-fg">policy.json</button>
            <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-fg-muted hover:text-fg">expr</button>
            <span className="ml-auto font-mono text-[10px] text-fg-dim">52 lines · 1.2KB</span>
          </div>
          <pre className="overflow-x-auto px-4 py-3 font-mono text-[11px] leading-relaxed">
{`id: wf_03kx
name: "Burst on /v1/keys.*"
description: |
  Auto-engaged scrape mitigation for the keys.verify endpoint.
  Hits with rate > 200/min from suspicious ASNs are blocked.
state: hot
mode: enforce          `}<span className="text-fg-dim"># or: shadow, dry-run</span>{`
priority: 100

`}<span className="text-cyan">when</span>{`:
  all_of:
    - match: { path: "^/v1/keys/" }
    - `}<span className="text-amber">rate</span>{`:
        of: source.ip
        threshold: 200/min     `}<span className="text-red"># tripped</span>{`
    - ua.is_known_browser: false
    - any_of:
        - ip.asn:        { in: ["AS14061", "AS49981"] }
        - ip.reputation: { lt: 40 }

`}<span className="text-cyan">then</span>{`:
  action: `}<span className="text-red">block</span>{`
  emit:
    - audit
    - slack: "#sec-alerts"
    - pagerduty: { severity: P3 }
  response:
    status: 429
    body:
      error: "rate_exceeded"
      rule_id: "wf_03kx"
`}
          </pre>
        </div>
      </div>

      {/* DRY-RUN PREVIEW STRIP */}
      <div className="border-t border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">dry-run · last 1h</span>
          <span className="font-mono text-xs">
            <span className="mono-num text-red">18,432</span>
            <span className="ml-1 text-fg-muted">would block</span>
          </span>
          <span className="text-fg-dim">·</span>
          <span className="font-mono text-xs">
            <span className="mono-num text-fg">412</span>
            <span className="ml-1 text-fg-muted">false-positive estimate</span>
          </span>
          <span className="text-fg-dim">·</span>
          <span className="font-mono text-xs">
            <span className="mono-num text-amber">2.2%</span>
            <span className="ml-1 text-fg-muted">delta vs prev rev</span>
          </span>
          <a href="#" className="ml-auto text-[11px] text-fg-muted hover:text-fg">Replay decisions →</a>
        </div>
      </div>
    </div>
  );
}

function PolicyNode({
  kind,
  left,
  op,
  right,
  hot,
  indent,
  label,
  children,
}: {
  kind: "when" | "and" | "or" | "and-group";
  left?: string;
  op?: string;
  right?: string;
  hot?: boolean;
  indent?: boolean;
  label?: string;
  children?: React.ReactNode;
}) {
  if (kind === "and-group") {
    return (
      <div className="rounded-md border border-line bg-surface-2/40 p-2">
        <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-muted">and</span>
          <span className="text-fg-muted">{label}</span>
        </div>
        <div className="space-y-1.5">{children}</div>
      </div>
    );
  }
  const k =
    kind === "when" ? { lbl: "when", cls: "border-cyan/30 bg-cyan/[0.05] text-cyan" } : kind === "or" ? { lbl: "or", cls: "border-line-strong bg-surface-2 text-fg-muted" } : { lbl: "and", cls: "border-line-strong bg-surface-2 text-fg-muted" };
  return (
    <div className={`flex items-center gap-2 rounded-md border px-2 py-1.5 font-mono text-[11px] ${hot ? "border-red/30 bg-red/[0.04]" : "border-line bg-surface-2/40"} ${indent ? "ml-2" : ""}`}>
      <span className={`rounded border px-1.5 py-px text-[9px] uppercase tracking-wider ${k.cls}`}>{k.lbl}</span>
      <span className="text-fg">{left}</span>
      <span className="text-fg-dim">{op}</span>
      <span className={hot ? "text-red" : "text-amber"}>{right}</span>
      {hot && <span className="ml-auto rounded border border-red/30 bg-red/[0.06] px-1.5 py-px text-[9px] uppercase tracking-wider text-red">tripped</span>}
    </div>
  );
}

function EffectNode({ label, value, tone }: { label: string; value: string; tone?: "red" | "amber" | "green" }) {
  const cls = tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="flex items-center gap-2 rounded-md border border-line bg-surface-2/40 px-2 py-1.5 font-mono text-[11px]">
      <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-muted">{label}</span>
      <span className={`truncate ${cls}`}>{value}</span>
    </div>
  );
}

/* =========================================================================
   TOP MATCHED PATTERNS
   ========================================================================= */

function TopPatterns() {
  const pats = [
    { name: "burst · /v1/keys.* > 200/min", count: 18432, share: 100, source: "wf_03kx", trend: "M0,18 L10,16 L20,14 L30,12 L40,10 L50,7 L60,5 L70,3 L80,2", red: true },
    { name: "x-forwarded-for=10.*", count: 4218, share: 23, source: "wf_018a", trend: "M0,16 L20,15 L40,14 L60,12 L80,11" },
    { name: "ua=empty", count: 2814, share: 15, source: "wf_022b", trend: "M0,17 L20,16 L40,17 L60,15 L80,14" },
    { name: "auth-fail · burst on key", count: 1842, share: 10, source: "wf_017c", trend: "M0,18 L20,16 L40,18 L60,14 L80,8", amber: true },
    { name: "path traversal · /v1/keys/..", count: 412, share: 2.2, source: "wf_012d", trend: "M0,18 L20,17 L40,17 L60,16 L80,16" },
    { name: "sqli probe in query", count: 287, share: 1.5, source: "wf_009e", trend: "M0,18 L20,17 L40,17 L60,17 L80,16" },
    { name: "body > 4MB", count: 38, share: 0.2, source: "wf_005f", trend: "M0,17 L20,17 L40,17 L60,17 L80,17" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Top matched patterns</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 1h · workspace-scoped</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">All →</a>
      </div>
      {pats.map((p, i) => (
        <div key={i} className="border-t border-line px-4 py-2.5 hover:bg-surface-2">
          <div className="flex items-center justify-between gap-3">
            <span className="truncate font-mono text-xs text-fg">
              <span className="mr-2 text-fg-dim">#{i + 1}</span>
              {p.name}
            </span>
            <span className={`mono-num text-xs font-medium ${p.red ? "text-red" : p.amber ? "text-amber" : "text-fg"}`}>{p.count.toLocaleString()}</span>
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${p.red ? "bg-red" : p.amber ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${p.share}%` }} />
            </span>
            <svg className="h-4 w-12" viewBox="0 0 80 22">
              <path d={p.trend} fill="none" stroke={p.red ? "var(--color-red)" : p.amber ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.2" />
            </svg>
          </div>
          <div className="mt-1 flex items-center gap-2 font-mono text-[10px] text-fg-dim">
            <span>matched by</span>
            <code className="text-fg-muted">{p.source}</code>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   PER-REGION DECISION DISTRIBUTION
   ========================================================================= */

function RegionDistribution() {
  const regions = [
    { id: "iad1", label: "Washington · IAD", reqs: "1,842/s", allow: 92.4, challenge: 3.8, block: 3.8, lat: "0.9ms", hot: true },
    { id: "lhr1", label: "London · LHR", reqs: "847/s", allow: 96.1, challenge: 2.4, block: 1.5, lat: "1.1ms" },
    { id: "cdg1", label: "Paris · CDG", reqs: "412/s", allow: 88.2, challenge: 4.6, block: 7.2, lat: "1.4ms", warn: true },
    { id: "bom1", label: "Mumbai · BOM", reqs: "318/s", allow: 97.4, challenge: 1.8, block: 0.8, lat: "1.0ms" },
    { id: "sin1", label: "Singapore · SIN", reqs: "212/s", allow: 95.8, challenge: 2.2, block: 2.0, lat: "1.2ms" },
    { id: "gru1", label: "São Paulo · GRU", reqs: "116/s", allow: 98.4, challenge: 1.0, block: 0.6, lat: "1.3ms" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Per-region decision distribution</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">All edges evaluating workspace policy · last 5m</div>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">
          6 regions · <span className="text-fg">3,847/s</span> aggregate
        </span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
        {regions.map((r) => (
          <div key={r.id} className="bg-surface px-5 py-4 hover:bg-surface-2">
            <div className="flex items-center gap-2">
              {r.hot && <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />}
              {r.warn && <span className="size-1.5 rounded-full bg-amber ring-3 ring-amber/15" />}
              {!r.hot && !r.warn && <span className="size-1.5 rounded-full bg-fg-muted" />}
              <span className="font-mono text-[12px] font-medium uppercase tracking-wider">{r.id}</span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">{r.label}</span>
            </div>

            {/* stacked decision bar */}
            <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-surface-2">
              <span style={{ width: `${r.allow}%` }} className="bg-green" />
              <span style={{ width: `${r.challenge}%` }} className="bg-amber" />
              <span style={{ width: `${r.block}%` }} className="bg-red" />
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-2 font-mono text-[10px]">
              <div>
                <span className="text-fg-dim">allow</span>
                <div className="mono-num text-[12px] text-green">{r.allow}%</div>
              </div>
              <div>
                <span className="text-fg-dim">chl</span>
                <div className="mono-num text-[12px] text-amber">{r.challenge}%</div>
              </div>
              <div>
                <span className="text-fg-dim">block</span>
                <div className={`mono-num text-[12px] ${r.warn ? "text-red" : "text-fg-muted"}`}>{r.block}%</div>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2 font-mono text-[10px] text-fg-muted">
              <span className="mono-num text-fg">{r.reqs}</span>
              <span className="text-fg-dim">match p99 · <span className="text-fg-muted mono-num">{r.lat}</span></span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>
          <span className="text-amber">cdg1</span> deviating: block-rate 2.6× workspace median · <a href="#" className="hover:text-fg">investigate →</a>
        </span>
        <Link to="/app/logs" className="text-fg-muted hover:text-fg">filter logs by region →</Link>
      </div>
    </section>
  );
}
