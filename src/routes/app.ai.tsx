import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/ai")({
  component: AiPage,
});

function AiPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <LiveRequestFeed />
      <RoutingRules />
      <ProviderHealth />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1fr]">
        <Budgets />
        <PromptCache />
      </div>
      <ModelsCatalog />
      <RecentRunsLink />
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
          <span className="text-fg">AI gateway</span>
        </div>
        <h1 className="flex items-center gap-2.5 text-[28px] font-semibold leading-[1.1] tracking-tighter">
          <span className="relative inline-flex size-6 items-center justify-center rounded-md border border-cyan/40 bg-cyan/[0.06] [box-shadow:0_0_18px_rgba(34,211,238,0.18)]">
            <span className="font-mono text-[11px] font-bold text-cyan">A</span>
          </span>
          AI gateway
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono">
            <strong className="text-fg mono-num">12</strong>
            <span className="text-fg-dim"> providers</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-fg">2.1M</span>
            <span className="text-fg-dim"> requests today</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-fg">$84.21</span>
            <span className="text-fg-dim"> spent</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-amber">4</span>
            <span className="text-fg-dim"> active fallbacks</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Defaults</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export rules</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New routing rule</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Requests · 24h", v: "2.1", unit: "M", delta: "↑ 18.2% vs prev", up: true, spark: "M0,22 L8,21 L16,18 L24,17 L32,15 L40,13 L48,11 L56,10 L64,8 L72,7 L80,5" },
    { lbl: "Spend · 24h", v: "$84", unit: ".21", delta: "$0.040 / 1k req", spark: "M0,18 L20,16 L40,14 L60,11 L80,9", color: "cyan" as const },
    { lbl: "Latency p99", v: "1,842", unit: "ms", delta: "claude-3.5-sonnet · long ctx", spark: "M0,16 L20,15 L40,17 L60,15 L80,14" },
    { lbl: "Tokens in / out", v: "412M", unit: "/ 142M", delta: "3.4× context-to-output", spark: "M0,18 L20,17 L40,15 L60,14 L80,13" },
    { lbl: "Fallbacks · 24h", v: "412", delta: "0.019% of requests", color: "amber" as const, spark: "M0,18 L20,17 L40,16 L60,12 L80,8" },
    { lbl: "Models routed", v: "24", delta: "8 primary · 16 fallback", spark: "M0,18 L20,17 L40,17 L60,16 L80,15" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-fg" : "text-fg"}`}>
            {x.v}{x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "cyan" ? "var(--color-cyan)" : "var(--color-fg-dim)"}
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-cyan" />
        </span>
        <span className="font-mono text-xs">
          <strong className="font-medium text-fg">live request feed</strong>{" "}
          <span className="text-fg-muted">· gateway-evaluated · </span>
          <span className="mono-num text-fg">412</span>
          <span className="text-fg-muted"> req/s</span>
        </span>
        <div className="ml-auto flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded-full border border-green/30 bg-green/[0.04] px-2 py-px text-green">ok 99.7%</span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2 py-px text-amber">fallback 0.019%</span>
          <span className="rounded-full border border-red/30 bg-red/[0.04] px-2 py-px text-red">error 0.012%</span>
          <Link to="/app/logs" className="ml-2 text-fg-muted hover:text-fg">Open in logs →</Link>
        </div>
      </div>
      <div className="grid grid-cols-[120px_180px_90px_90px_80px_80px_140px_70px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>model</span>
        <span className="text-right">tok in</span>
        <span className="text-right">tok out</span>
        <span className="text-right">p99</span>
        <span className="text-right">cost</span>
        <span>identity</span>
        <span className="text-right">result</span>
      </div>
      <div className="max-h-[420px] overflow-y-auto">
        {FEED.map((r, i) => (
          <FeedRow key={i} r={r} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing 12 of <strong className="text-fg mono-num">2,142,184</strong> requests · last 24h</span>
        <span className="font-mono text-fg-dim">tail follow ON · ⏸ pause</span>
      </div>
    </section>
  );
}

function FeedRow({ r }: { r: (typeof FEED)[number] }) {
  const resCls = r.result === "ok" ? "text-green" : r.result === "timeout" ? "text-amber" : r.result === "quota" ? "text-amber" : "text-red";
  return (
    <div className={`grid grid-cols-[120px_180px_90px_90px_80px_80px_140px_70px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2 ${r.fallback ? "bg-amber/[0.04]" : ""}`}>
      <span className="text-fg-dim mono-num">{r.ts}</span>
      <span className="flex min-w-0 items-center gap-1.5">
        <span className={`size-1 shrink-0 rounded-full ${r.result === "ok" ? "bg-green" : r.result === "timeout" ? "bg-amber" : r.result === "quota" ? "bg-amber" : "bg-red"}`} />
        <span className="truncate text-fg">{r.model}</span>
        {r.cached && <span className="rounded border border-cyan/30 bg-cyan/[0.04] px-1 py-px text-[9px] uppercase text-cyan">cache</span>}
      </span>
      <span className="text-right text-fg-muted mono-num">{r.tokIn.toLocaleString()}</span>
      <span className="text-right text-fg mono-num">{r.tokOut.toLocaleString()}</span>
      <span className={`text-right mono-num ${r.lat > 2000 ? "text-amber" : "text-fg-muted"}`}>{r.lat}ms</span>
      <span className="text-right text-fg-muted mono-num">{r.cost}</span>
      <span className="truncate text-fg-muted">{r.identity}</span>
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Routing rules</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            10 rules · 1 hot · 1 in shadow · evaluated p99 1.4ms
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
            {[["all", "10", true], ["hot", "1"], ["shadow", "1"]].map(([l, n, a]) => (
              <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                {l}
                <span className="text-fg-dim">{n}</span>
              </a>
            ))}
          </div>
          <a href="#" className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">+ New rule</a>
        </div>
      </div>
      <div className="grid grid-cols-[80px_1fr_1.3fr_70px_80px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span>
        <span>rule · trigger</span>
        <span>primary · fallbacks</span>
        <span className="text-right">status</span>
        <span className="text-right">routed/24h</span>
        <span className="text-right">fb hits</span>
      </div>
      {RULES.map((r) => {
        const hot = r.status === "hot";
        const shadow = r.status === "shadow";
        return (
          <div key={r.id} className="border-t border-line px-4 py-2.5 hover:bg-surface-2">
            <div className="grid grid-cols-[80px_1fr_1.3fr_70px_80px_80px] items-center gap-3 text-xs">
              <span className="font-mono text-[10px] text-fg-dim">{r.id}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {hot && <span className="size-1 rounded-full bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.6)]" />}
                  {!hot && !shadow && <span className="size-1 rounded-full bg-fg-muted" />}
                  {shadow && <span className="size-1 rounded-full bg-fg-dim ring-1 ring-fg-dim/50" />}
                  <span className={`truncate ${shadow ? "text-fg-dim" : "text-fg"}`}>{r.name}</span>
                  {hot && <span className="font-mono text-[9px] uppercase tracking-wider text-red">on fire</span>}
                </div>
                <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">└ {r.trigger}</div>
              </div>
              <div className="min-w-0 font-mono text-[11px]">
                <span className="text-cyan">{r.primary}</span>
                {r.fallbacks.length > 0 && (
                  <span className="ml-1 text-fg-dim">
                    → {r.fallbacks.map((f, i) => (
                      <span key={f}>
                        <span className="text-fg-muted">{f}</span>
                        {i < r.fallbacks.length - 1 && <span className="text-fg-dim"> → </span>}
                      </span>
                    ))}
                  </span>
                )}
              </div>
              <span className="text-right">
                {hot ? (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-red">hot</span>
                ) : shadow ? (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">shadow</span>
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-green">active</span>
                )}
              </span>
              <span className={`mono-num text-right ${shadow ? "text-fg-dim" : "text-fg"}`}>{r.routed.toLocaleString()}</span>
              <span className={`mono-num text-right ${r.fallbackHits > 100 ? "text-amber" : "text-fg-muted"}`}>{r.fallbackHits}</span>
            </div>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>10 rules shown · auto-fallback chain depth max 3</span>
        <a href="#" className="text-fg-muted hover:text-fg">audit log →</a>
      </div>
    </section>
  );
}

/* =========================================================================
   PROVIDER HEALTH
   ========================================================================= */

const PROVIDERS: Array<{
  name: string;
  initial: string;
  color: string;
  status: "healthy" | "degraded" | "down";
  p99: string;
  routed: string;
  rl: number;
  err: string;
}> = [
  { name: "Anthropic",  initial: "A", color: "text-orange-400", status: "healthy",  p99: "1,242ms", routed: "412k", rl: 42, err: "0.01%" },
  { name: "OpenAI",     initial: "O", color: "text-green",      status: "degraded", p99: "2,184ms", routed: "284k", rl: 84, err: "1.42%" },
  { name: "Google",     initial: "G", color: "text-blue",       status: "healthy",  p99: "318ms",   routed: "184k", rl: 28, err: "0.04%" },
  { name: "Mistral",    initial: "M", color: "text-amber",      status: "healthy",  p99: "412ms",   routed: "84k",  rl: 18, err: "0.02%" },
  { name: "Together",   initial: "T", color: "text-purple",     status: "healthy",  p99: "184ms",   routed: "42k",  rl: 12, err: "0.01%" },
  { name: "Groq",       initial: "G", color: "text-cyan",       status: "healthy",  p99: "84ms",    routed: "142k", rl: 32, err: "0.00%" },
  { name: "Fireworks",  initial: "F", color: "text-red",        status: "healthy",  p99: "218ms",   routed: "28k",  rl: 8,  err: "0.01%" },
  { name: "Cohere",     initial: "C", color: "text-cyan",       status: "healthy",  p99: "412ms",   routed: "12k",  rl: 4,  err: "0.00%" },
  { name: "Replicate",  initial: "R", color: "text-fg-muted",   status: "healthy",  p99: "2,142ms", routed: "8k",   rl: 12, err: "0.04%" },
  { name: "Fal",        initial: "F", color: "text-purple",     status: "healthy",  p99: "1,842ms", routed: "4k",   rl: 18, err: "0.02%" },
  { name: "Cerebras",   initial: "C", color: "text-amber",      status: "healthy",  p99: "42ms",    routed: "18k",  rl: 6,  err: "0.00%" },
  { name: "Perplexity", initial: "P", color: "text-blue",       status: "healthy",  p99: "1,124ms", routed: "2k",   rl: 4,  err: "0.04%" },
];

function ProviderHealth() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Provider health</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            12 providers · <span className="text-amber">1 degraded (OpenAI rate-limited)</span> · health-check every 30s
          </div>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">
          aggregate p99 · <span className="text-fg">412ms</span>
        </span>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-3 lg:grid-cols-4">
        {PROVIDERS.map((p) => {
          const dotCls = p.status === "healthy" ? "bg-green" : p.status === "degraded" ? "bg-amber" : "bg-red";
          const dotRing = p.status === "healthy" ? "ring-green/15" : p.status === "degraded" ? "ring-amber/15" : "ring-red/15";
          const stCls = p.status === "healthy" ? "text-green" : p.status === "degraded" ? "text-amber" : "text-red";
          return (
            <div key={p.name} className="bg-surface px-4 py-3.5 hover:bg-surface-2">
              <div className="flex items-center gap-2">
                <span className={`flex size-6 items-center justify-center rounded-md border border-line-strong bg-surface-2 font-mono text-[12px] font-bold ${p.color}`}>
                  {p.initial}
                </span>
                <span className="text-[13px] font-medium">{p.name}</span>
                <span className={`ml-auto size-1.5 rounded-full ring-3 ${dotCls} ${dotRing}`} />
                <span className={`font-mono text-[10px] uppercase tracking-wider ${stCls}`}>{p.status}</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px]">
                <div>
                  <span className="text-fg-dim">p99 latency</span>
                  <div className="mono-num text-[12px] text-fg">{p.p99}</div>
                </div>
                <div>
                  <span className="text-fg-dim">routed · 24h</span>
                  <div className="mono-num text-[12px] text-fg">{p.routed}</div>
                </div>
              </div>
              <div className="mt-2.5 font-mono text-[10px]">
                <div className="flex items-center justify-between">
                  <span className="text-fg-dim">rate-limit util</span>
                  <span className={`mono-num ${p.rl > 80 ? "text-amber" : "text-fg-muted"}`}>{p.rl}%</span>
                </div>
                <div className="mt-1 h-1 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${p.rl > 80 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${p.rl}%` }} />
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-line pt-2 font-mono text-[10px]">
                <span className="text-fg-dim">err rate</span>
                <span className={`mono-num ${parseFloat(p.err) > 0.1 ? "text-amber" : "text-fg-muted"}`}>{p.err}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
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
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Budgets</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Per customer · per key · per model · 1 over cap</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">All budgets →</a>
      </div>
      {BUDGETS.map((b, i) => {
        const pct = Math.min(100, (b.spent / b.cap) * 100);
        const tone = b.over ? "red" : b.warn ? "amber" : "fg-muted";
        return (
          <div key={i} className="border-t border-line px-5 py-3 hover:bg-surface-2">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">{b.scope}</span>
                  <span className="font-mono text-[12px] text-fg">{b.subject}</span>
                  {b.over && <span className="font-mono text-[9px] uppercase tracking-wider text-red">over cap</span>}
                  {b.warn && <span className="font-mono text-[9px] uppercase tracking-wider text-amber">80% burn</span>}
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-fg-dim">period · {b.period}</div>
              </div>
              <span className={`mono-num text-xs ${b.over ? "text-red" : b.warn ? "text-amber" : "text-fg"}`}>
                ${b.spent.toFixed(2)}
                <span className="text-fg-dim"> / </span>
                <span className="text-fg-muted">${b.cap}</span>
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${b.over ? "bg-red" : b.warn ? "bg-amber" : "bg-fg-muted"}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className={`mt-1 font-mono text-[10px] text-${tone === "red" ? "red" : tone === "amber" ? "amber" : "fg-dim"}`}>
              {b.over ? `${(b.spent - b.cap).toFixed(2)} over · throttling new requests` : b.warn ? "approaching cap · 80% burn" : `${(b.cap - b.spent).toFixed(2)} remaining`}
            </div>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>4 of 24 budgets shown</span>
        <a href="#" className="hover:text-fg">+ Add budget →</a>
      </div>
    </div>
  );
}

/* =========================================================================
   PROMPT CACHE
   ========================================================================= */

function PromptCache() {
  const routes = [
    { name: "code generation",    hit: 64, savings: "$18.42" },
    { name: "summarization",      hit: 88, savings: "$8.18" },
    { name: "tool calls",         hit: 41, savings: "$4.12" },
    { name: "long-context",       hit: 92, savings: "$24.42", best: true },
    { name: "translation",        hit: 32, savings: "$1.84" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Prompt cache analytics</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            hit rate per route · <span className="text-cyan">$56.98</span> saved today via cache hits
          </div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Tune →</a>
      </div>
      <div className="grid grid-cols-[100px_70px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>route</span>
        <span className="text-right">hit rate</span>
        <span className="text-right">savings</span>
      </div>
      {routes.map((r) => (
        <div key={r.name} className="border-t border-line px-4 py-2.5">
          <div className="grid grid-cols-[100px_70px_70px] items-center gap-3 font-mono text-[11px]">
            <span className="truncate text-fg">{r.name}</span>
            <span className={`mono-num text-right ${r.best ? "text-cyan" : "text-fg"}`}>{r.hit}%</span>
            <span className="mono-num text-right text-fg-muted">{r.savings}</span>
          </div>
          <div className="mt-1.5 h-1 overflow-hidden rounded bg-surface-2">
            <span className={`block h-full ${r.best ? "bg-cyan" : "bg-fg-muted"}`} style={{ width: `${r.hit}%` }} />
          </div>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2 px-5 py-2.5">
        <div className="font-mono text-[10px] text-fg-muted">
          last 24h aggregate · <span className="mono-num text-fg">412k</span> hits · <span className="mono-num text-fg">142k</span> misses · <span className="mono-num text-cyan">$56.98</span> saved
        </div>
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Models catalog</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">24 models across 8 providers · pinned to current routing rules</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">collapse</button>
      </div>
      <div className="grid grid-cols-[1fr_100px_70px_80px_80px_1fr_120px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>model</span>
        <span>provider</span>
        <span className="text-right">ctx</span>
        <span className="text-right">$/1M in</span>
        <span className="text-right">$/1M out</span>
        <span>modalities</span>
        <span>capabilities</span>
      </div>
      {MODELS.map((m) => (
        <div key={m.id} className="grid grid-cols-[1fr_100px_70px_80px_80px_1fr_120px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] hover:bg-surface-2">
          <span className="flex items-center gap-2">
            {m.primary && <span className="size-1 rounded-full bg-cyan [box-shadow:0_0_4px_rgba(34,211,238,0.6)]" />}
            {!m.primary && <span className="size-1 rounded-full bg-fg-dim" />}
            <span className="truncate text-fg">{m.id}</span>
          </span>
          <span className="text-fg-muted">{m.provider}</span>
          <span className="mono-num text-right text-fg-muted">{m.ctx}</span>
          <span className="mono-num text-right text-fg">{m.inP}</span>
          <span className="mono-num text-right text-fg-muted">{m.outP}</span>
          <span className="truncate text-fg-dim">{m.modal}</span>
          <span className="flex flex-wrap gap-1">
            {m.caps.map((c) => (
              <span key={c} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-muted">{c}</span>
            ))}
          </span>
        </div>
      ))}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>24 of 124 models · click to filter by provider · capability</span>
        <a href="#" className="hover:text-fg">request a model →</a>
      </div>
    </section>
  );
}

/* =========================================================================
   RECENT RUNS LINK
   ========================================================================= */

function RecentRunsLink() {
  return (
    <section className="mb-4">
      <Link
        to="/app/logs"
        className="flex items-center justify-between rounded-xl border border-line bg-surface px-5 py-3.5 hover:bg-surface-2"
      >
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-md border border-cyan/30 bg-cyan/[0.04]">
            <span className="font-mono text-cyan">→</span>
          </span>
          <div>
            <div className="text-[13px] font-medium">Recent runs</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-muted">
              view full request log filtered by <span className="text-cyan">category=ai-gateway</span> · 2.1M events · 24h
            </div>
          </div>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">open in /app/logs →</span>
      </Link>
    </section>
  );
}
