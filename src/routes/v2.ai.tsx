import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/ai")({
  component: AiPage,
});

function AiPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-2 py-2">
      <Header />
      <Hero />
      <Section eyebrow="Live activity" title="Request feed" subtitle="Gateway-evaluated · 412 req/s · last 12 events">
        <LiveRequestFeed />
      </Section>
      <Section eyebrow="Routing" title="Rules" subtitle="10 rules · 1 hot · 1 in shadow · evaluated p99 1.4ms">
        <RoutingRules />
      </Section>
      <Section eyebrow="Providers" title="Health" subtitle="12 providers · 1 degraded · health-check every 30s">
        <ProviderHealth />
      </Section>
      <Section eyebrow="Cost" title="Budgets and cache">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Budgets />
          <PromptCache />
        </div>
      </Section>
      <Section eyebrow="Catalog" title="Models" subtitle="24 models across 8 providers · pinned to current routing rules">
        <ModelsCatalog />
      </Section>
      <RecentRunsLink />
    </div>
  );
}

/* =========================================================================
   SECTION HELPER
   ========================================================================= */

function Section({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-14">
      <div className="mb-5">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{eyebrow}</div>
        <h2 className="mt-1.5 text-[18px] font-semibold tracking-tight text-fg">{title}</h2>
        {subtitle && <div className="mt-1 text-[13px] text-fg-muted">{subtitle}</div>}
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
    <header className="pt-2">
      <div className="mb-4 flex items-center gap-2 text-xs text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">AI gateway</span>
      </div>
      <div className="flex items-start justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-tight text-fg">AI gateway</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            One endpoint, twelve providers. Route, fall back, cache, and cap spend across every model your team depends on.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Defaults</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Export rules</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New routing rule</button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO  —  one primary insight + 3 supporting stats
   ========================================================================= */

function Hero() {
  return (
    <section className="mt-10">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {/* Primary insight */}
        <div className="grid grid-cols-1 gap-10 px-8 py-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-cyan" />
              </span>
              Live · last 24h
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="mono-num text-[64px] font-semibold leading-none tracking-tight text-fg">2.1M</span>
              <span className="text-[18px] text-fg-muted">requests routed</span>
            </div>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-fg-muted">
              Up <span className="text-green mono-num">18.2%</span> over the previous day across{" "}
              <span className="text-fg mono-num">12</span> providers, with{" "}
              <span className="text-amber mono-num">4</span> active fallback chains absorbing{" "}
              <span className="text-amber mono-num">412</span> upstream failures.
            </p>
          </div>

          {/* Tall sparkline */}
          <div className="relative h-[140px] w-full">
            <svg viewBox="0 0 320 140" className="h-full w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="heroGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,110 L20,108 L40,98 L60,92 L80,84 L100,72 L120,76 L140,62 L160,54 L180,46 L200,52 L220,40 L240,34 L260,28 L280,24 L300,18 L320,14"
                fill="none"
                stroke="var(--color-cyan)"
                strokeWidth="1.8"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <path
                d="M0,110 L20,108 L40,98 L60,92 L80,84 L100,72 L120,76 L140,62 L160,54 L180,46 L200,52 L220,40 L240,34 L260,28 L280,24 L300,18 L320,14 L320,140 L0,140 Z"
                fill="url(#heroGrad)"
              />
            </svg>
          </div>
        </div>

        {/* Supporting stats */}
        <div className="grid grid-cols-1 divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <SupportStat
            eyebrow="Spend · 24h"
            value="$84.21"
            sub="$0.040 / 1k req"
          />
          <SupportStat
            eyebrow="Latency p99"
            value="1,842ms"
            sub="claude-3.5-sonnet · long ctx"
          />
          <SupportStat
            eyebrow="Tokens in · out"
            value="412M / 142M"
            sub="3.4x context-to-output"
          />
        </div>
      </div>
    </section>
  );
}

function SupportStat({ eyebrow, value, sub }: { eyebrow: string; value: string; sub: string }) {
  return (
    <div className="px-8 py-6">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{eyebrow}</div>
      <div className="mono-num mt-2 text-[28px] font-semibold leading-none tracking-tight text-fg">{value}</div>
      <div className="mt-2 font-mono text-[12px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   LIVE REQUEST FEED
   ========================================================================= */

const FEED: Array<{
  ts: string;
  model: string;
  provider: string;
  tokIn: number;
  tokOut: number;
  lat: number;
  cost: string;
  identity: string;
  result: "ok" | "timeout" | "quota" | "error";
  fallback?: { from: string; to: string };
  cached?: boolean;
}> = [
  { ts: "10:42:18.412", model: "claude-3.5-sonnet", provider: "anthropic", tokIn: 4_184, tokOut: 412, lat: 1842, cost: "$0.0186", identity: "fireworks-ai", result: "ok" },
  { ts: "10:42:18.398", model: "claude-haiku-4.5",  provider: "anthropic", tokIn: 218, tokOut: 84, lat: 184, cost: "$0.0006", identity: "cal.com", result: "ok", cached: true },
  { ts: "10:42:18.371", model: "gpt-4o-mini",       provider: "openai",    tokIn: 412, tokOut: 188, lat: 412, cost: "$0.0008", identity: "midday", result: "ok" },
  { ts: "10:42:18.344", model: "claude-3.5-sonnet", provider: "anthropic", tokIn: 8_412, tokOut: 1_124, lat: 2_142, cost: "$0.0421", identity: "mintlify", result: "ok" },
  { ts: "10:42:18.321", model: "gpt-4o",            provider: "openai",    tokIn: 1_842, tokOut: 0, lat: 4_421, cost: "$0.0046", identity: "papermark", result: "timeout", fallback: { from: "gpt-4o", to: "claude-3.5-sonnet" } },
  { ts: "10:42:18.298", model: "gemini-2.0-flash",  provider: "google",    tokIn: 412, tokOut: 184, lat: 318, cost: "$0.0001", identity: "dub", result: "ok" },
  { ts: "10:42:18.271", model: "llama-3.1-70b",     provider: "groq",      tokIn: 412, tokOut: 412, lat: 84, cost: "$0.0004", identity: "formbricks", result: "ok" },
  { ts: "10:42:18.244", model: "gpt-4o",            provider: "openai",    tokIn: 8_412, tokOut: 84, lat: 1_124, cost: "$0.0218", identity: "fireworks-ai", result: "quota" },
  { ts: "10:42:18.218", model: "text-embedding-3-large", provider: "openai", tokIn: 8_412, tokOut: 0, lat: 142, cost: "$0.0011", identity: "internal-rag", result: "ok" },
  { ts: "10:42:18.198", model: "claude-haiku-4.5",  provider: "anthropic", tokIn: 4_184, tokOut: 218, lat: 412, cost: "$0.0021", identity: "midday", result: "ok", cached: true },
  { ts: "10:42:18.171", model: "mistral-large",     provider: "mistral",   tokIn: 1_842, tokOut: 184, lat: 1_412, cost: "$0.0084", identity: "cal.com", result: "ok" },
  { ts: "10:42:18.144", model: "claude-3.5-sonnet", provider: "anthropic", tokIn: 4_184, tokOut: 0, lat: 124, cost: "$0.0184", identity: "anonymous", result: "error" },
];

function LiveRequestFeed() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-6 py-4">
        <div className="flex items-center gap-3 font-mono text-[12px] text-fg-muted">
          <span className="rounded-full border border-green/30 bg-green/[0.04] px-2.5 py-0.5 text-[11px] text-green">ok 99.7%</span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2.5 py-0.5 text-[11px] text-amber">fallback 0.019%</span>
          <span className="rounded-full border border-red/30 bg-red/[0.04] px-2.5 py-0.5 text-[11px] text-red">error 0.012%</span>
        </div>
        <Link to="/v2/logs" className="ml-auto text-[12px] text-fg-muted hover:text-fg">Open in logs →</Link>
      </div>
      <div className="grid grid-cols-[110px_1fr_90px_90px_120px_70px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-dim">
        <span>time</span>
        <span>model</span>
        <span className="text-right">tok in / out</span>
        <span className="text-right">latency</span>
        <span>identity · cost</span>
        <span className="text-right">result</span>
      </div>
      <div>
        {FEED.map((r, i) => (
          <FeedRow key={i} r={r} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
        <span>Showing 12 of <strong className="text-fg mono-num">2,142,184</strong> requests</span>
        <span className="font-mono text-fg-dim">tail follow on</span>
      </div>
    </div>
  );
}

function FeedRow({ r }: { r: (typeof FEED)[number] }) {
  const resCls =
    r.result === "ok" ? "text-green" : r.result === "timeout" || r.result === "quota" ? "text-amber" : "text-red";
  const dotCls =
    r.result === "ok" ? "bg-green" : r.result === "timeout" || r.result === "quota" ? "bg-amber" : "bg-red";
  return (
    <div className={`grid grid-cols-[110px_1fr_90px_90px_120px_70px] items-center gap-4 border-t border-line px-6 py-3 font-mono text-[12px] hover:bg-surface-2 ${r.fallback ? "bg-amber/[0.03]" : ""}`}>
      <span className="text-fg-dim mono-num">{r.ts}</span>
      <span className="flex min-w-0 items-center gap-2">
        <span className={`size-1.5 shrink-0 rounded-full ${dotCls}`} />
        <span className="truncate text-fg">{r.model}</span>
        {r.cached && (
          <span className="rounded border border-cyan/30 bg-cyan/[0.04] px-1.5 py-px text-[9px] uppercase tracking-wider text-cyan">cache</span>
        )}
      </span>
      <span className="text-right text-fg-muted mono-num">
        <span className="text-fg-dim">{r.tokIn.toLocaleString()}</span>
        <span className="mx-1 text-fg-dim">/</span>
        <span className="text-fg">{r.tokOut.toLocaleString()}</span>
      </span>
      <span className={`text-right mono-num ${r.lat > 2000 ? "text-amber" : "text-fg-muted"}`}>{r.lat}ms</span>
      <span className="min-w-0 truncate text-fg-muted">
        {r.identity} <span className="text-fg-dim">· {r.cost}</span>
      </span>
      <span className={`text-right ${resCls}`}>
        {r.result}
        {r.fallback && <span className="ml-1 block text-[9px] text-amber">→ {r.fallback.to}</span>}
      </span>
    </div>
  );
}

/* =========================================================================
   ROUTING RULES
   ========================================================================= */

const RULES: Array<{
  id: string;
  name: string;
  trigger: string;
  primary: string;
  fallbacks: string[];
  status: "active" | "shadow" | "hot";
  routed: number;
  fallbackHits: number;
}> = [
  { id: "ar_412", name: "code generation",            trigger: "metadata.task='code'",            primary: "claude-3.5-sonnet", fallbacks: ["claude-haiku-4.5", "gpt-4o"],      status: "hot",    routed: 184_412, fallbackHits: 412 },
  { id: "ar_411", name: "summarization",              trigger: "metadata.task='summarize'",       primary: "claude-haiku-4.5", fallbacks: ["gpt-4o-mini"],                       status: "active", routed: 412_184, fallbackHits: 84 },
  { id: "ar_410", name: "image gen",                  trigger: "metadata.task='image'",           primary: "fal-ai/flux-schnell", fallbacks: ["openai-dall-e-3"],               status: "active", routed: 8_412,   fallbackHits: 18 },
  { id: "ar_409", name: "embeddings",                 trigger: "endpoint=/v1/embeddings",         primary: "openai-text-embedding-3-large", fallbacks: ["voyage-3"],            status: "active", routed: 1_842_412, fallbackHits: 12 },
  { id: "ar_408", name: "moderation",                 trigger: "endpoint=/v1/moderations",        primary: "openai-moderation",  fallbacks: [],                                  status: "active", routed: 412_184, fallbackHits: 0 },
  { id: "ar_407", name: "translation",                trigger: "metadata.task='translate'",       primary: "claude-haiku-4.5", fallbacks: ["gpt-4o-mini"],                       status: "active", routed: 84_412,  fallbackHits: 4 },
  { id: "ar_406", name: "tool calls",                 trigger: "metadata.tools=true",             primary: "claude-3.5-sonnet", fallbacks: ["gpt-4o"],                          status: "active", routed: 218_412, fallbackHits: 142 },
  { id: "ar_405", name: "long-context summarize",     trigger: "request.tokens > 200_000",        primary: "claude-3.5-sonnet (1M ctx)", fallbacks: ["gemini-1.5-pro"],         status: "active", routed: 412,     fallbackHits: 8 },
  { id: "ar_404", name: "support · cost-ceiling",     trigger: "header(x-budget-usd)<0.01",       primary: "claude-haiku-4.5", fallbacks: ["llama-3.1-70b", "gpt-4o-mini"],     status: "active", routed: 84_412,  fallbackHits: 21 },
  { id: "ar_403", name: "internal · summarize-incident", trigger: "header(x-route)='audit'",      primary: "gpt-4o-mini",      fallbacks: ["claude-haiku-4.5"],                  status: "shadow", routed: 0,       fallbackHits: 0 },
];

function RoutingRules() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[1fr_1.2fr_120px_120px] gap-6 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-dim">
        <span>rule</span>
        <span>route</span>
        <span className="text-right">routed · 24h</span>
        <span className="text-right">fallback hits</span>
      </div>
      {RULES.map((r) => {
        const hot = r.status === "hot";
        const shadow = r.status === "shadow";
        const statusCls = hot ? "text-red" : shadow ? "text-fg-dim" : "text-green";
        const statusLabel = hot ? "hot" : shadow ? "shadow" : "active";
        return (
          <div key={r.id} className="grid grid-cols-[1fr_1.2fr_120px_120px] items-center gap-6 border-t border-line px-6 py-4 hover:bg-surface-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <span className={`size-1.5 rounded-full ${hot ? "bg-red [box-shadow:0_0_5px_rgba(248,113,113,0.7)]" : shadow ? "bg-fg-dim" : "bg-green"}`} />
                <span className={`text-[14px] ${shadow ? "text-fg-dim" : "text-fg"}`}>{r.name}</span>
                <span className={`font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>{statusLabel}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2 font-mono text-[11px] text-fg-dim">
                <span>{r.id}</span>
                <span>·</span>
                <span className="truncate">{r.trigger}</span>
              </div>
            </div>
            <div className="min-w-0 font-mono text-[12px]">
              <div className="text-cyan">{r.primary}</div>
              {r.fallbacks.length > 0 && (
                <div className="mt-1 truncate text-[11px] text-fg-muted">
                  <span className="text-fg-dim">→ </span>
                  {r.fallbacks.join("  →  ")}
                </div>
              )}
            </div>
            <span className={`mono-num text-right text-[14px] ${shadow ? "text-fg-dim" : "text-fg"}`}>
              {r.routed.toLocaleString()}
            </span>
            <span className={`mono-num text-right text-[14px] ${r.fallbackHits > 100 ? "text-amber" : "text-fg-muted"}`}>
              {r.fallbackHits}
            </span>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
        <span>10 rules shown · auto-fallback chain depth max 3</span>
        <a href="#" className="hover:text-fg">Audit log →</a>
      </div>
    </div>
  );
}

/* =========================================================================
   PROVIDER HEALTH
   ========================================================================= */

const PROVIDERS: Array<{
  name: string;
  status: "healthy" | "degraded" | "down";
  p99: string;
  routed: string;
  rl: number;
  err: string;
}> = [
  { name: "Anthropic",  status: "healthy",  p99: "1,242ms", routed: "412k", rl: 42, err: "0.01%" },
  { name: "OpenAI",     status: "degraded", p99: "2,184ms", routed: "284k", rl: 84, err: "1.42%" },
  { name: "Google",     status: "healthy",  p99: "318ms",   routed: "184k", rl: 28, err: "0.04%" },
  { name: "Mistral",    status: "healthy",  p99: "412ms",   routed: "84k",  rl: 18, err: "0.02%" },
  { name: "Together",   status: "healthy",  p99: "184ms",   routed: "42k",  rl: 12, err: "0.01%" },
  { name: "Groq",       status: "healthy",  p99: "84ms",    routed: "142k", rl: 32, err: "0.00%" },
  { name: "Fireworks",  status: "healthy",  p99: "218ms",   routed: "28k",  rl: 8,  err: "0.01%" },
  { name: "Cohere",     status: "healthy",  p99: "412ms",   routed: "12k",  rl: 4,  err: "0.00%" },
  { name: "Replicate",  status: "healthy",  p99: "2,142ms", routed: "8k",   rl: 12, err: "0.04%" },
  { name: "Fal",        status: "healthy",  p99: "1,842ms", routed: "4k",   rl: 18, err: "0.02%" },
  { name: "Cerebras",   status: "healthy",  p99: "42ms",    routed: "18k",  rl: 6,  err: "0.00%" },
  { name: "Perplexity", status: "healthy",  p99: "1,124ms", routed: "2k",   rl: 4,  err: "0.04%" },
];

function ProviderHealth() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      {/* Featured: degraded provider gets the most weight */}
      <div className="border-b border-line px-6 py-5">
        <div className="flex items-start gap-4">
          <span className="mt-1 size-2 shrink-0 rounded-full bg-amber [box-shadow:0_0_10px_rgba(251,191,36,0.5)]" />
          <div className="flex-1">
            <div className="flex items-baseline gap-3">
              <span className="text-[16px] font-medium text-fg">OpenAI</span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-amber">degraded · rate-limited</span>
            </div>
            <div className="mt-1.5 grid grid-cols-3 gap-6 max-w-md">
              <Metric label="p99" value="2,184ms" tone="amber" />
              <Metric label="routed" value="284k" />
              <Metric label="errors" value="1.42%" tone="amber" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        {PROVIDERS.filter((p) => p.status !== "degraded").map((p) => {
          const tone = p.status === "down" ? "red" : "green";
          return (
            <div key={p.name} className="bg-surface px-6 py-5 hover:bg-surface-2">
              <div className="flex items-center gap-2.5">
                <span className={`size-1.5 rounded-full ${tone === "green" ? "bg-green" : "bg-red"}`} />
                <span className="text-[14px] font-medium text-fg">{p.name}</span>
                <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">{p.status}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">p99</div>
                  <div className="mono-num mt-1 text-[14px] text-fg">{p.p99}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">routed</div>
                  <div className="mono-num mt-1 text-[14px] text-fg">{p.routed}</div>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="uppercase tracking-wider text-fg-dim">rate-limit</span>
                  <span className={`mono-num ${p.rl > 80 ? "text-amber" : "text-fg-muted"}`}>{p.rl}%</span>
                </div>
                <div className="mt-1.5 h-[2px] overflow-hidden rounded bg-surface-2">
                  <span
                    className={`block h-full ${p.rl > 80 ? "bg-amber" : "bg-fg-dim"}`}
                    style={{ width: `${p.rl}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
        <span>Aggregate p99 · <span className="text-fg mono-num">412ms</span></span>
        <a href="#" className="hover:text-fg">All providers →</a>
      </div>
    </div>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone?: "amber" | "red" }) {
  const cls = tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num mt-1 text-[15px] ${cls}`}>{value}</div>
    </div>
  );
}

/* =========================================================================
   BUDGETS
   ========================================================================= */

const BUDGETS: Array<{ scope: string; subject: string; spent: number; cap: number; period: string; warn?: boolean; over?: boolean }> = [
  { scope: "customer", subject: "fireworks-ai", spent: 18.42, cap: 50, period: "month" },
  { scope: "customer", subject: "midday",       spent: 41.84, cap: 40, period: "month", over: true },
  { scope: "key",      subject: "k_3xQv9Lp",    spent: 12.18, cap: 24, period: "day" },
  { scope: "model",    subject: "claude-3.5-sonnet", spent: 64.18, cap: 80, period: "day", warn: true },
];

function Budgets() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <h3 className="text-[14px] font-medium text-fg">Budgets</h3>
          <div className="mt-1 text-[12px] text-fg-muted">1 over cap · 1 burning fast</div>
        </div>
        <a href="#" className="text-[12px] text-fg-muted hover:text-fg">All →</a>
      </div>
      {BUDGETS.map((b, i) => {
        const pct = Math.min(100, (b.spent / b.cap) * 100);
        return (
          <div key={i} className="border-t border-line px-6 py-4 hover:bg-surface-2">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{b.scope}</span>
                  <span className="font-mono text-[13px] text-fg">{b.subject}</span>
                </div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">
                  per {b.period}
                  {b.over && <span className="ml-2 text-red">over cap · throttling</span>}
                  {b.warn && <span className="ml-2 text-amber">80% burn</span>}
                </div>
              </div>
              <span className={`mono-num text-[14px] ${b.over ? "text-red" : b.warn ? "text-amber" : "text-fg"}`}>
                ${b.spent.toFixed(2)}
                <span className="text-fg-dim"> / </span>
                <span className="text-fg-muted">${b.cap}</span>
              </span>
            </div>
            <div className="mt-3 h-[2px] overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${b.over ? "bg-red" : b.warn ? "bg-amber" : "bg-fg-dim"}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
        <span>4 of 24</span>
        <a href="#" className="hover:text-fg">Add budget →</a>
      </div>
    </div>
  );
}

/* =========================================================================
   PROMPT CACHE
   ========================================================================= */

function PromptCache() {
  const routes = [
    { name: "long-context",       hit: 92, savings: "$24.42", best: true },
    { name: "summarization",      hit: 88, savings: "$8.18" },
    { name: "code generation",    hit: 64, savings: "$18.42" },
    { name: "tool calls",         hit: 41, savings: "$4.12" },
    { name: "translation",        hit: 32, savings: "$1.84" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <h3 className="text-[14px] font-medium text-fg">Prompt cache</h3>
          <div className="mt-1 text-[12px] text-fg-muted">
            <span className="mono-num text-cyan">$56.98</span> saved today · 412k hits
          </div>
        </div>
        <a href="#" className="text-[12px] text-fg-muted hover:text-fg">Tune →</a>
      </div>
      {routes.map((r) => (
        <div key={r.name} className="border-t border-line px-6 py-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[13px] text-fg">{r.name}</span>
            <div className="flex items-baseline gap-3">
              <span className={`mono-num text-[14px] ${r.best ? "text-cyan" : "text-fg"}`}>{r.hit}%</span>
              <span className="mono-num text-[12px] text-fg-muted">{r.savings}</span>
            </div>
          </div>
          <div className="mt-3 h-[2px] overflow-hidden rounded bg-surface-2">
            <span className={`block h-full ${r.best ? "bg-cyan" : "bg-fg-dim"}`} style={{ width: `${r.hit}%` }} />
          </div>
        </div>
      ))}
      <div className="border-t border-line px-6 py-3 font-mono text-[11px] text-fg-muted">
        24h aggregate · <span className="mono-num text-fg">412k</span> hits ·{" "}
        <span className="mono-num text-fg">142k</span> misses
      </div>
    </div>
  );
}

/* =========================================================================
   MODELS CATALOG
   ========================================================================= */

const MODELS: Array<{
  id: string;
  provider: string;
  ctx: string;
  inP: string;
  outP: string;
  modal: string;
  caps: string[];
  primary?: boolean;
}> = [
  { id: "claude-3.5-sonnet",          provider: "anthropic", ctx: "1M",   inP: "$3.00", outP: "$15.00", modal: "text · tools · vision", caps: ["tools", "vision", "long-ctx"], primary: true },
  { id: "claude-haiku-4.5",           provider: "anthropic", ctx: "200k", inP: "$0.25", outP: "$1.25",  modal: "text · tools",          caps: ["tools", "fast"], primary: true },
  { id: "claude-3-opus",              provider: "anthropic", ctx: "200k", inP: "$15.00", outP: "$75.00", modal: "text · tools",         caps: ["tools", "premium"] },
  { id: "gpt-4o",                     provider: "openai",    ctx: "128k", inP: "$2.50", outP: "$10.00", modal: "text · tools · vision", caps: ["tools", "vision"], primary: true },
  { id: "gpt-4o-mini",                provider: "openai",    ctx: "128k", inP: "$0.15", outP: "$0.60",  modal: "text · tools",          caps: ["tools", "fast"], primary: true },
  { id: "o1",                         provider: "openai",    ctx: "200k", inP: "$15.00", outP: "$60.00", modal: "text · reasoning",     caps: ["reasoning"] },
  { id: "o1-mini",                    provider: "openai",    ctx: "128k", inP: "$3.00", outP: "$12.00", modal: "text · reasoning",      caps: ["reasoning"] },
  { id: "text-embedding-3-large",     provider: "openai",    ctx: "8k",   inP: "$0.13", outP: "—",      modal: "embeddings",            caps: ["embed"] },
  { id: "text-embedding-3-small",     provider: "openai",    ctx: "8k",   inP: "$0.02", outP: "—",      modal: "embeddings",            caps: ["embed"] },
  { id: "gemini-2.0-flash",           provider: "google",    ctx: "1M",   inP: "$0.10", outP: "$0.40",  modal: "text · tools · vision", caps: ["tools", "vision", "long-ctx"], primary: true },
  { id: "gemini-1.5-pro",             provider: "google",    ctx: "2M",   inP: "$1.25", outP: "$5.00",  modal: "text · tools · vision", caps: ["tools", "vision", "long-ctx"] },
  { id: "mistral-large",              provider: "mistral",   ctx: "128k", inP: "$2.00", outP: "$6.00",  modal: "text · tools",          caps: ["tools"] },
  { id: "mistral-small",              provider: "mistral",   ctx: "128k", inP: "$0.20", outP: "$0.60",  modal: "text",                  caps: ["fast"] },
  { id: "llama-3.1-70b",              provider: "groq",      ctx: "128k", inP: "$0.59", outP: "$0.79",  modal: "text",                  caps: ["fast"] },
  { id: "llama-3.1-405b",             provider: "fireworks", ctx: "128k", inP: "$3.00", outP: "$3.00",  modal: "text · tools",          caps: ["tools"] },
  { id: "qwen-2.5-coder-32b",         provider: "fireworks", ctx: "128k", inP: "$0.90", outP: "$0.90",  modal: "code",                  caps: ["code"] },
  { id: "deepseek-v3",                provider: "fireworks", ctx: "64k",  inP: "$0.27", outP: "$1.10",  modal: "text · tools",          caps: ["tools"] },
  { id: "command-r-plus",             provider: "cohere",    ctx: "128k", inP: "$2.50", outP: "$10.00", modal: "text · tools · rag",    caps: ["tools", "rag"] },
  { id: "voyage-3",                   provider: "voyage",    ctx: "32k",  inP: "$0.06", outP: "—",      modal: "embeddings",            caps: ["embed"] },
  { id: "voyage-code-3",              provider: "voyage",    ctx: "32k",  inP: "$0.06", outP: "—",      modal: "code embeddings",       caps: ["embed", "code"] },
  { id: "fal-ai/flux-schnell",        provider: "fal",       ctx: "—",    inP: "$0.003", outP: "—",     modal: "image",                 caps: ["image", "fast"] },
  { id: "openai-dall-e-3",            provider: "openai",    ctx: "—",    inP: "$0.040", outP: "—",     modal: "image",                 caps: ["image"] },
  { id: "whisper-1",                  provider: "openai",    ctx: "—",    inP: "$0.006", outP: "—",     modal: "audio · stt",           caps: ["audio"] },
  { id: "openai-moderation",          provider: "openai",    ctx: "32k",  inP: "—",     outP: "—",      modal: "moderation",            caps: ["moderation"] },
];

function ModelsCatalog() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[1.4fr_120px_80px_120px] gap-6 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-dim">
        <span>model</span>
        <span>provider</span>
        <span className="text-right">ctx</span>
        <span className="text-right">in / out · 1M</span>
      </div>
      {MODELS.map((m) => (
        <div key={m.id} className="grid grid-cols-[1.4fr_120px_80px_120px] items-center gap-6 border-t border-line px-6 py-3 hover:bg-surface-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className={`size-1.5 shrink-0 rounded-full ${m.primary ? "bg-cyan [box-shadow:0_0_4px_rgba(34,211,238,0.6)]" : "bg-fg-dim"}`} />
            <span className="truncate font-mono text-[13px] text-fg">{m.id}</span>
            <span className="hidden text-[11px] text-fg-dim md:inline">{m.modal}</span>
          </div>
          <span className="font-mono text-[12px] text-fg-muted">{m.provider}</span>
          <span className="mono-num text-right text-[12px] text-fg-muted">{m.ctx}</span>
          <span className="mono-num text-right font-mono text-[12px]">
            <span className="text-fg">{m.inP}</span>
            <span className="mx-1 text-fg-dim">/</span>
            <span className="text-fg-muted">{m.outP}</span>
          </span>
        </div>
      ))}
      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
        <span>24 of 124 models</span>
        <a href="#" className="hover:text-fg">Request a model →</a>
      </div>
    </div>
  );
}

/* =========================================================================
   RECENT RUNS LINK
   ========================================================================= */

function RecentRunsLink() {
  return (
    <section className="mt-14 mb-4">
      <Link
        to="/v2/logs"
        className="flex items-center justify-between rounded-xl border border-line bg-surface px-6 py-5 hover:bg-surface-2"
      >
        <div>
          <div className="text-[15px] font-medium text-fg">Recent runs</div>
          <div className="mt-1 font-mono text-[12px] text-fg-muted">
            Full request log filtered by <span className="text-cyan">category=ai-gateway</span> · 2.1M events · 24h
          </div>
        </div>
        <span className="font-mono text-[12px] text-fg-muted">Open in /app/logs →</span>
      </Link>
    </section>
  );
}
