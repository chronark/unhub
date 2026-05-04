import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/gateway")({
  component: GatewayPage,
});

function GatewayPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-2 pb-24">
      <Header />
      <Hero />
      <Section eyebrow="Live decisions" title="Edge stream">
        <LiveDecisionsFeed />
      </Section>
      <Section eyebrow="Rules" title="Active policies">
        <ActiveRules />
      </Section>
      <Section eyebrow="Policy" title="wf_03kx — Burst on /v1/keys.*">
        <PolicyEditor />
      </Section>
      <Section eyebrow="Patterns" title="Top matched patterns">
        <TopPatterns />
      </Section>
      <Section eyebrow="Regions" title="Per-region distribution">
        <RegionDistribution />
      </Section>
    </div>
  );
}

/* =========================================================================
   LAYOUT PRIMITIVES
   ========================================================================= */

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16">
      <div className="mb-5">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{eyebrow}</div>
        <h2 className="mt-1 text-[18px] font-medium tracking-tight text-fg">{title}</h2>
      </div>
      {children}
    </section>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-10 pb-2">
      <div className="mb-4 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Gateway</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div>
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">Gateway</h1>
          <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-fg-muted">
            Edge-evaluated rules deciding every request before it reaches your API.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Export rules
          </button>
          <button className="rounded-md bg-fg px-3.5 py-2 text-[13px] font-medium text-canvas hover:bg-fg/90">
            New rule
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO
   ========================================================================= */

function Hero() {
  return (
    <section className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr]">
        {/* Primary insight */}
        <div className="px-8 py-8 lg:px-10 lg:py-10">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-green" />
            </span>
            Currently deciding
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="mono-num text-[56px] font-semibold leading-none tracking-tight text-fg">3,847</span>
            <span className="text-[16px] text-fg-muted">req/s</span>
          </div>
          <p className="mt-4 max-w-[480px] text-[15px] leading-relaxed text-fg-muted">
            Across 6 regions, evaluated edge-side at <span className="mono-num text-fg">1.2ms</span> p99.
            Workspace healthy.
          </p>
          <div className="mt-8 flex items-center gap-8 border-t border-line pt-6 text-[13px]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Allowed</div>
              <div className="mt-1.5 mono-num text-[20px] font-medium text-green">94.2%</div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Challenged</div>
              <div className="mt-1.5 mono-num text-[20px] font-medium text-amber">3.1%</div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Blocked</div>
              <div className="mt-1.5 mono-num text-[20px] font-medium text-red">2.7%</div>
            </div>
          </div>
        </div>

        {/* Supporting context */}
        <div className="border-t border-line bg-surface-2/40 px-8 py-8 lg:border-l lg:border-t-0 lg:px-10 lg:py-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Last 24 hours</div>
          <div className="mt-5 space-y-5">
            <HeroRow label="Decisions" value="318M" delta="+6.4% vs prev" up />
            <HeroRow label="Allowed" value="299.6M" sub="94.2% of total" />
            <HeroRow label="Challenged" value="9.86M" sub="61% solved" tone="amber" />
            <HeroRow label="Blocked" value="8.59M" sub="2.7% of total" tone="red" />
            <HeroRow label="Active rules" value="23" sub="2 hot · 2 in shadow" />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroRow({
  label,
  value,
  sub,
  delta,
  up,
  tone,
}: {
  label: string;
  value: string;
  sub?: string;
  delta?: string;
  up?: boolean;
  tone?: "amber" | "red";
}) {
  const valCls = tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-[13px] text-fg-muted">{label}</span>
      <div className="flex items-baseline gap-2">
        {sub && <span className="text-[12px] text-fg-dim">{sub}</span>}
        {delta && (
          <span className={`mono-num text-[12px] ${up ? "text-green" : "text-fg-muted"}`}>{delta}</span>
        )}
        <span className={`mono-num text-[18px] font-medium ${valCls}`}>{value}</span>
      </div>
    </div>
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
  { ts: "10:42:18.412", sev: "high", ip: "147.182.231.4", geo: "iad1", rule: "wf_03kx · burst on /v1/keys.*", route: "POST /v1/keys.verify", action: "block", added: "+0.4ms" },
  { ts: "10:42:18.398", sev: "ok",   ip: "73.42.18.221",  geo: "iad1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "fireworks-ai" },
  { ts: "10:42:18.371", sev: "high", ip: "147.182.231.4", geo: "iad1", rule: "wf_03kx · burst on /v1/keys.*", route: "POST /v1/keys.verify", action: "block", added: "+0.4ms" },
  { ts: "10:42:18.344", sev: "ok",   ip: "82.18.114.9",   geo: "lhr1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "cal.com" },
  { ts: "10:42:18.321", sev: "med",  ip: "203.0.113.42",  geo: "cdg1", rule: "wf_017c · brute auth on key", route: "POST /v1/keys.verify", action: "ratelimit", added: "+0.6ms", identity: "midday" },
  { ts: "10:42:18.298", sev: "ok",   ip: "13.107.42.14",  geo: "iad1", rule: null, route: "GET /v1/api.list", action: "allow", added: "+0.2ms", identity: "mintlify" },
  { ts: "10:42:18.271", sev: "low",  ip: "84.21.18.99",   geo: "lhr1", rule: "wf_022b · empty user-agent", route: "POST /v1/keys.verify", action: "challenge", added: "+1.1ms" },
  { ts: "10:42:18.244", sev: "high", ip: "147.182.231.7", geo: "iad1", rule: "wf_03kx · burst on /v1/keys.*", route: "POST /v1/keys.verify", action: "block", added: "+0.4ms" },
  { ts: "10:42:18.218", sev: "ok",   ip: "104.28.42.91",  geo: "sin1", rule: null, route: "POST /v1/ratelimit/limit", action: "allow", added: "+0.3ms", identity: "dub" },
  { ts: "10:42:18.198", sev: "med",  ip: "172.105.88.12", geo: "sin1", rule: "wf_012d · path traversal", route: "GET /v1/keys/..", action: "block", added: "+0.5ms" },
  { ts: "10:42:18.171", sev: "ok",   ip: "62.149.18.4",   geo: "cdg1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "papermark" },
  { ts: "10:42:18.144", sev: "high", ip: "147.182.231.9", geo: "iad1", rule: "wf_03kx · burst on /v1/keys.*", route: "POST /v1/keys.verify", action: "block", added: "+0.4ms" },
  { ts: "10:42:18.118", sev: "med",  ip: "194.32.99.41",  geo: "cdg1", rule: "wf_009e · sqli probe in query", route: "POST /v1/keys.verify", action: "block", added: "+0.7ms" },
  { ts: "10:42:18.091", sev: "ok",   ip: "189.4.18.221",  geo: "gru1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "formbricks" },
  { ts: "10:42:18.064", sev: "low",  ip: "8.8.4.4",       geo: "iad1", rule: "wf_018a · x-forwarded-for=10.*", route: "POST /v1/keys.verify", action: "block", added: "+0.3ms" },
  { ts: "10:42:18.041", sev: "ok",   ip: "117.220.18.42", geo: "bom1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "fireworks-ai" },
  { ts: "10:42:18.018", sev: "high", ip: "147.182.231.4", geo: "iad1", rule: "wf_03kx · burst on /v1/keys.*", route: "POST /v1/keys.verify", action: "block", added: "+0.4ms" },
  { ts: "10:42:17.991", sev: "ok",   ip: "73.42.18.221",  geo: "iad1", rule: null, route: "POST /v1/keys.verify", action: "allow", added: "+0.2ms", identity: "fireworks-ai" },
];

function LiveDecisionsFeed() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
          <span className="text-[13px] text-fg-muted">
            <span className="mono-num text-fg">3,847</span> req/s — tail follow on
          </span>
        </div>
        <Link to="/v2/logs" className="text-[12px] text-fg-muted hover:text-fg">
          Open in logs →
        </Link>
      </div>
      <div className="grid grid-cols-[110px_120px_1fr_140px_80px] gap-4 border-t border-line bg-surface-2/30 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
        <span>time</span>
        <span>source</span>
        <span>rule · route</span>
        <span>identity</span>
        <span className="text-right">action</span>
      </div>
      <div className="max-h-[480px] overflow-y-auto">
        {FEED.map((r, i) => (
          <FeedRow key={i} r={r} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
        <span>
          18 of <span className="mono-num text-fg">318,420,184</span> decisions · last 24h
        </span>
        <span className="text-fg-dim">pause</span>
      </div>
    </div>
  );
}

function FeedRow({ r }: { r: (typeof FEED)[number] }) {
  const actCls =
    r.action === "block"
      ? "text-red"
      : r.action === "ratelimit"
        ? "text-amber"
        : r.action === "challenge"
          ? "text-amber"
          : "text-green";
  return (
    <div className="grid grid-cols-[110px_120px_1fr_140px_80px] items-center gap-4 border-t border-line/60 px-6 py-3 font-mono text-[12px] hover:bg-surface-2/50">
      <span className="mono-num text-fg-dim">{r.ts}</span>
      <span className="truncate">
        <span className="mono-num text-fg">{r.ip}</span>
        <span className="ml-2 text-fg-dim">{r.geo}</span>
      </span>
      <span className="min-w-0 truncate">
        {r.rule ? (
          <span className={r.action === "block" ? "text-red" : "text-amber"}>{r.rule}</span>
        ) : (
          <span className="text-fg-dim">—</span>
        )}
        <span className="ml-2 text-fg-muted">{r.route}</span>
      </span>
      <span className="truncate text-fg-muted">
        {r.identity ? r.identity : <span className="text-fg-dim">anonymous</span>}
      </span>
      <span className={`text-right ${actCls}`}>
        {r.action}
        <span className="ml-2 mono-num text-fg-dim">{r.added}</span>
      </span>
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
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
        <div className="text-[13px] text-fg-muted">
          <span className="mono-num text-fg">23</span> rules · <span className="mono-num text-red">2</span> hot · <span className="mono-num text-fg-dim">2</span> in shadow
        </div>
        <div className="flex items-center gap-1 rounded-md border border-line p-[3px] font-mono text-[11px]">
          {[
            ["all", "23", true],
            ["hot", "2"],
            ["shadow", "2"],
            ["disabled", "4"],
          ].map(([l, n, a]) => (
            <a
              key={l as string}
              href="#"
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l}
              <span className="text-fg-dim">{n}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-[90px_1fr_120px_90px_70px] gap-4 border-t border-line bg-surface-2/30 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
        <span>id</span>
        <span>rule</span>
        <span>action</span>
        <span className="text-right">hits/h</span>
        <span className="text-right">last</span>
      </div>
      {RULES.map((r) => {
        const hot = r.state === "hot";
        const shadow = r.state === "shadow";
        return (
          <div key={r.id} className="border-t border-line/60 px-6 py-4 hover:bg-surface-2/50">
            <div className="grid grid-cols-[90px_1fr_120px_90px_70px] items-center gap-4">
              <span className="font-mono text-[12px] text-fg-dim">{r.id}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {hot && <span className="size-1.5 rounded-full bg-red [box-shadow:0_0_5px_rgba(248,113,113,0.6)]" />}
                  {!hot && !shadow && <span className="size-1.5 rounded-full bg-fg-muted" />}
                  {shadow && <span className="size-1.5 rounded-full bg-fg-dim ring-1 ring-fg-dim/40" />}
                  <span className={`truncate text-[14px] ${shadow ? "text-fg-dim" : "text-fg"}`}>
                    {r.name}
                  </span>
                  {shadow && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-dim">
                      shadow
                    </span>
                  )}
                  {hot && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-red">
                      on fire
                    </span>
                  )}
                </div>
                <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">{r.scope}</div>
              </div>
              <span
                className={`font-mono text-[12px] ${
                  r.action === "block"
                    ? "text-red"
                    : r.action.startsWith("ratelimit")
                      ? "text-amber"
                      : r.action === "challenge"
                        ? "text-amber"
                        : "text-fg-muted"
                }`}
              >
                {r.action}
              </span>
              <div className="flex items-center justify-end gap-2">
                <svg className="h-4 w-10" viewBox="0 0 80 22">
                  <path
                    d={r.trend}
                    fill="none"
                    stroke={hot ? "var(--color-red)" : shadow ? "var(--color-fg-dim)" : "var(--color-fg-muted)"}
                    strokeWidth="1.2"
                  />
                </svg>
                <span className={`mono-num text-[13px] ${hot ? "text-red" : shadow ? "text-fg-dim" : "text-fg"}`}>
                  {r.hits.toLocaleString()}
                </span>
              </div>
              <span className="text-right font-mono text-[11px] text-fg-dim">{r.last}</span>
            </div>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
        <span>
          all 9 of 23 rules ·{" "}
          <a href="#" className="hover:text-fg">show inactive</a>
        </span>
        <a href="#" className="hover:text-fg">audit log →</a>
      </div>
    </div>
  );
}

/* =========================================================================
   POLICY EDITOR
   ========================================================================= */

function PolicyEditor() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
        <div className="text-[13px] text-fg-muted">
          Edited 26m ago by <span className="text-fg">chronark</span> · revision{" "}
          <code className="font-mono text-[12px] text-fg-dim">r_412</code> · auto-applied to 4 regions
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
            Diff
          </button>
          <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
            Dry-run
          </button>
          <button className="rounded-md bg-fg px-3 py-1.5 text-[12px] font-medium text-canvas">
            Deploy
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 border-t border-line lg:grid-cols-[1fr_1.1fr]">
        {/* VISUAL TREE */}
        <div className="px-6 py-6 lg:border-r lg:border-line">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Conditions · all of
          </div>
          <div className="mt-4 space-y-2">
            <PolicyNode kind="when" left="match.path" op="~" right={"/^\\/v1\\/keys/"} />
            <PolicyNode kind="and" left="rate(source.ip)" op=">" right="200/min" hot />
            <PolicyNode kind="and" left="ua.is_known_browser" op="=" right="false" />
            <PolicyNode kind="and-group" label="any of">
              <PolicyNode kind="when" indent left="ip.asn" op="IN" right="['AS14061', 'AS49981']" />
              <PolicyNode kind="or" indent left="ip.reputation" op="<" right="40" />
            </PolicyNode>
          </div>

          <div className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Effects
          </div>
          <div className="mt-4 space-y-2">
            <EffectNode label="action" value="block" tone="red" />
            <EffectNode label="ttl" value="response.cache(0s)" />
            <EffectNode label="emit" value="audit · slack#sec-alerts · pagerduty(P3)" />
            <EffectNode label="response" value="429 · { error: 'rate_exceeded', rule_id: 'wf_03kx' }" />
          </div>
        </div>

        {/* RAW POLICY YAML */}
        <div className="border-t border-line bg-surface-2/30 lg:border-t-0">
          <div className="flex items-center gap-2 px-6 py-3 text-[11px]">
            <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-fg">
              policy.yaml
            </button>
            <button className="rounded border border-line bg-surface px-2 py-1 font-mono text-fg-muted hover:text-fg">
              policy.json
            </button>
            <button className="rounded border border-line bg-surface px-2 py-1 font-mono text-fg-muted hover:text-fg">
              expr
            </button>
            <span className="ml-auto font-mono text-[11px] text-fg-dim">52 lines · 1.2KB</span>
          </div>
          <pre className="overflow-x-auto px-6 pb-6 font-mono text-[12px] leading-relaxed">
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
      <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-line px-6 py-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Dry-run · last 1h
        </span>
        <span className="text-[13px]">
          <span className="mono-num text-red">18,432</span>{" "}
          <span className="text-fg-muted">would block</span>
        </span>
        <span className="text-[13px]">
          <span className="mono-num text-fg">412</span>{" "}
          <span className="text-fg-muted">false-positive estimate</span>
        </span>
        <span className="text-[13px]">
          <span className="mono-num text-amber">2.2%</span>{" "}
          <span className="text-fg-muted">delta vs prev rev</span>
        </span>
        <a href="#" className="ml-auto text-[12px] text-fg-muted hover:text-fg">
          Replay decisions →
        </a>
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
      <div className="rounded-md border border-line bg-surface-2/40 p-3">
        <div className="mb-2 flex items-center gap-2 font-mono text-[11px]">
          <span className="rounded border border-line bg-surface px-1.5 py-px text-[10px] uppercase tracking-[0.12em] text-fg-muted">
            and
          </span>
          <span className="text-fg-muted">{label}</span>
        </div>
        <div className="space-y-2">{children}</div>
      </div>
    );
  }
  const k =
    kind === "when"
      ? { lbl: "when", cls: "border-cyan/30 bg-cyan/[0.05] text-cyan" }
      : kind === "or"
        ? { lbl: "or", cls: "border-line bg-surface-2 text-fg-muted" }
        : { lbl: "and", cls: "border-line bg-surface-2 text-fg-muted" };
  return (
    <div
      className={`flex items-center gap-2 rounded-md border px-2.5 py-2 font-mono text-[12px] ${
        hot ? "border-red/30 bg-red/[0.04]" : "border-line bg-surface-2/40"
      } ${indent ? "ml-3" : ""}`}
    >
      <span className={`rounded border px-1.5 py-px text-[10px] uppercase tracking-[0.12em] ${k.cls}`}>
        {k.lbl}
      </span>
      <span className="text-fg">{left}</span>
      <span className="text-fg-dim">{op}</span>
      <span className={hot ? "text-red" : "text-amber"}>{right}</span>
      {hot && (
        <span className="ml-auto rounded border border-red/30 bg-red/[0.06] px-1.5 py-px text-[10px] uppercase tracking-[0.12em] text-red">
          tripped
        </span>
      )}
    </div>
  );
}

function EffectNode({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "red" | "amber" | "green";
}) {
  const cls =
    tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="flex items-center gap-2 rounded-md border border-line bg-surface-2/40 px-2.5 py-2 font-mono text-[12px]">
      <span className="rounded border border-line bg-surface px-1.5 py-px text-[10px] uppercase tracking-[0.12em] text-fg-muted">
        {label}
      </span>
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
      <div className="flex items-center justify-between px-6 py-4">
        <span className="text-[13px] text-fg-muted">Last 1h · workspace-scoped</span>
        <a href="#" className="text-[12px] text-fg-muted hover:text-fg">
          All →
        </a>
      </div>
      {pats.map((p, i) => (
        <div key={i} className="border-t border-line/60 px-6 py-4 hover:bg-surface-2/50">
          <div className="flex items-center justify-between gap-4">
            <span className="flex min-w-0 items-baseline gap-3">
              <span className="mono-num text-[12px] text-fg-dim">{String(i + 1).padStart(2, "0")}</span>
              <span className="truncate text-[14px] text-fg">{p.name}</span>
            </span>
            <span
              className={`mono-num text-[15px] font-medium ${
                p.red ? "text-red" : p.amber ? "text-amber" : "text-fg"
              }`}
            >
              {p.count.toLocaleString()}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <span className="h-[3px] flex-1 overflow-hidden rounded-full bg-surface-2">
              <span
                className={`block h-full ${p.red ? "bg-red" : p.amber ? "bg-amber" : "bg-fg-muted"}`}
                style={{ width: `${p.share}%` }}
              />
            </span>
            <code className="font-mono text-[11px] text-fg-dim">{p.source}</code>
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
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
        <span className="text-[13px] text-fg-muted">
          6 regions · <span className="mono-num text-fg">3,847/s</span> aggregate · last 5m
        </span>
        <span className="text-[12px] text-amber">
          cdg1 deviating: block-rate 2.6× workspace median ·{" "}
          <a href="#" className="hover:text-fg">investigate →</a>
        </span>
      </div>
      <div className="grid grid-cols-1 gap-px border-t border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {regions.map((r) => (
          <div key={r.id} className="bg-surface px-6 py-5">
            <div className="flex items-center gap-2">
              {r.hot && <span className="size-2 rounded-full bg-green ring-4 ring-green/15" />}
              {r.warn && <span className="size-2 rounded-full bg-amber ring-4 ring-amber/15" />}
              {!r.hot && !r.warn && <span className="size-2 rounded-full bg-fg-muted" />}
              <span className="font-mono text-[13px] font-medium uppercase tracking-[0.12em] text-fg">
                {r.id}
              </span>
              <span className="ml-auto text-[11px] text-fg-dim">{r.label}</span>
            </div>

            <div className="mt-4 mono-num text-[24px] font-medium text-fg">{r.reqs}</div>
            <div className="mt-1 text-[12px] text-fg-dim">
              match p99 · <span className="mono-num text-fg-muted">{r.lat}</span>
            </div>

            <div className="mt-4 flex h-1.5 overflow-hidden rounded-full bg-surface-2">
              <span style={{ width: `${r.allow}%` }} className="bg-green" />
              <span style={{ width: `${r.challenge}%` }} className="bg-amber" />
              <span style={{ width: `${r.block}%` }} className="bg-red" />
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-[11px]">
              <span className="text-green mono-num">{r.allow}%</span>
              <span className="text-amber mono-num">{r.challenge}%</span>
              <span className={`mono-num ${r.warn ? "text-red" : "text-fg-muted"}`}>{r.block}%</span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-end border-t border-line px-6 py-3 text-[12px]">
        <Link to="/v2/logs" className="text-fg-muted hover:text-fg">
          filter logs by region →
        </Link>
      </div>
    </div>
  );
}
