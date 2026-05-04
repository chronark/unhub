import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/edge-config")({
  component: EdgeConfigPage,
});

function EdgeConfigPage() {
  return (
    <div className="flex flex-col gap-16 pb-24">
      <Header />
      <Hero />
      <ActiveConfig />
      <Configs />
      <ReadActivity />
      <SdkSnippets />
      <BranchAndActions />
    </div>
  );
}

/* ─────────────────────────────────────────── Header ─────────────────────────────────────────── */

function Header() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Edge Storage</div>
          <h1 className="mt-3 text-[34px] font-semibold leading-[1.05] tracking-tighter">Edge Config</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Read-optimized configuration replicated to every PoP for sub-10ms global lookups.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Tokens
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New config
          </button>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────── Hero ──────────────────────────────────────────── */

function Hero() {
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1.2fr_1fr_1fr]">
      <div className="bg-surface px-8 py-9">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Global p99 read</div>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="mono-num text-[56px] font-semibold leading-none tracking-tighter text-green">8</span>
          <span className="text-[20px] font-medium tracking-tight text-fg-muted">ms</span>
        </div>
        <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-fg-muted">
          Cache-hit fast path across all 18 PoPs. Last full propagation completed in
          <span className="text-fg"> 412ms</span>.
        </p>
      </div>

      <div className="bg-surface px-8 py-9">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Reads · 24h</div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter">412</span>
          <span className="text-[18px] font-medium text-fg-muted">M</span>
        </div>
        <p className="mt-4 text-[13px] text-green">+4.2% vs previous 24h</p>
        <svg className="mt-5 h-9 w-full" viewBox="0 0 80 28" preserveAspectRatio="none">
          <path
            d="M0,22 L20,18 L40,15 L60,11 L80,7"
            fill="none"
            stroke="var(--color-fg-dim)"
            strokeWidth="1.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="bg-surface px-8 py-9">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Footprint</div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter">4</span>
          <span className="text-[18px] font-medium text-fg-muted">configs</span>
        </div>
        <p className="mt-4 text-[13px] text-fg-muted">
          <span className="text-fg">47</span> keys total · <span className="text-fg">18 / 18</span> PoPs synced
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────── Active config ────────────────────────────────────── */

const KEYS = [
  { key: "featureFlags.aiAssistant", value: "true", type: "boolean", edited: "2h ago", by: "chronark", selected: true },
  { key: "featureFlags.newOnboarding", value: '"cohort:beta"', type: "string", edited: "8h ago", by: "chronark" },
  { key: "ratelimits.tiers", value: '{"free":100,"pro":1000,"enterprise":10000}', type: "json", edited: "1d ago", by: "chronark" },
  { key: "bannerMessage", value: "null", type: "string", edited: "3d ago", by: "chronark" },
  { key: "maintenanceMode", value: "false", type: "boolean", edited: "12d ago", by: "chronark" },
  { key: "experiments.checkout-v2", value: '"variant_b"', type: "string", edited: "4h ago", by: "chronark" },
  { key: "regions.allowlist", value: '["iad1","lhr1"]', type: "array", edited: "6d ago", by: "chronark" },
  { key: "redirectMap", value: '{"/old":"/new","/legacy":"/v2"}', type: "json", edited: "9d ago", by: "chronark" },
  { key: "schemaVersion", value: "4", type: "number", edited: "12d ago", by: "chronark" },
  { key: "featureFlags.realtimeLogs", value: "true", type: "boolean", edited: "1d ago", by: "chronark" },
  { key: "featureFlags.policyAi", value: '"cohort:internal"', type: "string", edited: "5d ago", by: "chronark" },
  { key: "pricing.basePrice", value: "25", type: "number", edited: "20d ago", by: "chronark" },
  { key: "geoRestrictions", value: '["XX","YY"]', type: "array", edited: "30d ago", by: "chronark" },
  { key: "welcomeQuotes", value: '["You miss 100% of the shots…", …]', type: "array", edited: "30d ago", by: "chronark" },
];

const POPS = ["iad1", "sfo1", "ord1", "atl1", "lhr1", "cdg1", "fra1", "ams1", "arn1", "bom1", "sin1", "syd1", "nrt1", "icn1", "hkg1", "gru1", "scl1", "yul1"];

function ActiveConfig() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Active config</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">production-config</h2>
        </div>
        <div className="flex items-center gap-3 font-mono text-[12px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5 text-green">
            <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
            18 / 18 PoPs synced
          </span>
          <span className="text-fg-dim">·</span>
          <span>last propagation <span className="text-fg">412ms</span></span>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px]">
          <KeysBrowser />
          <KeyDetail />
        </div>

        <div className="border-t border-line px-8 py-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">PoP sync</div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {POPS.map((p) => (
              <span
                key={p}
                className="inline-flex items-center gap-1.5 rounded border border-green/25 bg-green/[0.04] px-2 py-1 font-mono text-[11px] text-green"
              >
                <span className="size-1 rounded-full bg-green" />
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function KeysBrowser() {
  return (
    <div className="border-b border-line lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-3 px-8 pt-7 pb-5">
        <h3 className="text-[16px] font-medium">Keys</h3>
        <span className="font-mono text-[12px] text-fg-muted">14 total</span>
        <div className="ml-auto flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span>Filter</span>
        </div>
        <button className="rounded border border-fg bg-fg px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-canvas">
          + key
        </button>
      </div>

      <div className="grid grid-cols-[1fr_1fr_70px_84px] gap-4 border-b border-line px-8 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        <span>Key</span>
        <span>Value</span>
        <span>Type</span>
        <span>Edited</span>
      </div>

      <div className="max-h-[520px] overflow-y-auto">
        {KEYS.map((r) => (
          <div
            key={r.key}
            className={`grid grid-cols-[1fr_1fr_70px_84px] items-center gap-4 border-b border-line px-8 py-3.5 font-mono text-[13px] last:border-b-0 ${
              r.selected ? "bg-cyan/[0.04]" : "hover:bg-surface-2"
            }`}
          >
            <span className={`flex items-center gap-2 truncate ${r.selected ? "text-cyan" : "text-fg"}`}>
              {r.selected && <span className="size-1 rounded-full bg-cyan" />}
              <span className="truncate">{r.key}</span>
            </span>
            <span className="truncate text-[12px] text-fg-muted">{r.value}</span>
            <span className="text-[11px] text-fg-dim">{r.type}</span>
            <span className="text-[11px] text-fg-muted">{r.edited}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function KeyDetail() {
  return (
    <aside className="flex flex-col">
      <div className="border-b border-line px-7 py-7">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Selected key</div>
        <h4 className="mt-2 text-[15px] font-semibold tracking-tight">featureFlags.aiAssistant</h4>
        <span className="mt-1 inline-block font-mono text-[11px] text-fg-muted">boolean</span>

        <div className="mt-4 rounded-md border border-line-strong bg-surface-2 p-4 font-mono text-[14px] text-cyan">
          true
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button className="flex-1 rounded border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] hover:bg-surface-2">
            Edit
          </button>
          <button className="rounded border border-cyan/40 bg-cyan/[0.06] px-2.5 py-1.5 text-[12px] text-cyan hover:bg-cyan/10">
            Test propagation
          </button>
        </div>
      </div>

      <div className="border-b border-line px-7 py-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Version history</div>
        <div className="mt-3 flex flex-col gap-2.5 font-mono text-[12px]">
          {[
            { v: "v9", change: "false → true", when: "2h ago", current: true },
            { v: "v8", change: "true → false", when: "1d ago" },
            { v: "v7", change: "null → true", when: "3d ago" },
            { v: "v6", change: "created", when: "12d ago" },
          ].map((v) => (
            <div key={v.v} className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                {v.current && <span className="size-1 rounded-full bg-cyan" />}
                <span className={v.current ? "text-fg" : "text-fg-dim"}>{v.v}</span>
                <span className={v.current ? "text-amber" : "text-fg-dim"}>{v.change}</span>
              </span>
              <span className="text-fg-dim">{v.when}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-7 py-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Propagation</div>
        <div className="mt-3 flex flex-col gap-2 font-mono text-[12px]">
          {[
            { pop: "iad1", t: "104ms" },
            { pop: "lhr1", t: "188ms" },
            { pop: "fra1", t: "214ms" },
            { pop: "sin1", t: "362ms" },
            { pop: "gru1", t: "412ms" },
          ].map((p) => (
            <div key={p.pop} className="grid grid-cols-[44px_1fr_44px] items-center gap-3">
              <span className="text-fg">{p.pop}</span>
              <span className="h-1 overflow-hidden rounded bg-surface-2">
                <span className="block h-full bg-green" style={{ width: `${(parseInt(p.t) / 412) * 100}%` }} />
              </span>
              <span className="text-right text-fg-dim">{p.t}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* ──────────────────────────────────────────── Configs ───────────────────────────────────────── */

const CONFIGS = [
  { id: "ec_4xKf2pNm", name: "production-config", env: "production", keys: 14, reads: "412M", active: true, lastSync: "412ms ago" },
  { id: "ec_8nR2TqWf", name: "staging-config", env: "staging", keys: 12, reads: "8.4M", active: false, lastSync: "1m ago" },
  { id: "ec_3pLm7zJa", name: "feature-config", env: "preview", keys: 18, reads: "2.1M", active: false, lastSync: "2m ago" },
  { id: "ec_9wQv2pLm", name: "ratelimits-tier-config", env: "production", keys: 3, reads: "184k", active: false, lastSync: "8m ago" },
];

function Configs() {
  return (
    <section className="flex flex-col gap-5">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">All configs</div>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Browse</h2>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_120px_80px_120px_140px] gap-6 border-b border-line px-8 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          <span>Name</span>
          <span>Environment</span>
          <span className="text-right">Keys</span>
          <span className="text-right">Reads · 24h</span>
          <span className="text-right">Last sync</span>
        </div>
        {CONFIGS.map((c) => (
          <div
            key={c.id}
            className="grid grid-cols-[1fr_120px_80px_120px_140px] items-center gap-6 border-b border-line px-8 py-5 last:border-b-0 hover:bg-surface-2"
          >
            <span className="flex items-center gap-3">
              {c.active ? (
                <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
              ) : (
                <span className="size-1.5 rounded-full bg-fg-dim" />
              )}
              <span className="text-[14px] font-medium">{c.name}</span>
              {c.active && <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">active</span>}
            </span>
            <span className="font-mono text-[12px] text-fg-muted">{c.env}</span>
            <span className="mono-num text-right text-[14px]">{c.keys}</span>
            <span className="mono-num text-right text-[14px]">{c.reads}</span>
            <span className="text-right font-mono text-[12px] text-fg-dim">{c.lastSync}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────── Read activity ──────────────────────────────────────── */

function ReadActivity() {
  const regions = [
    { r: "iad1", values: [12, 14, 16, 18, 22, 24, 28, 32, 36, 40, 44, 48, 52, 54, 58, 62, 66, 68, 72, 70, 68, 66, 60, 58], peak: 72 },
    { r: "lhr1", values: [4, 6, 8, 10, 14, 16, 22, 28, 32, 38, 42, 46, 48, 50, 52, 50, 48, 46, 44, 42, 38, 36, 32, 28], peak: 52 },
    { r: "fra1", values: [3, 4, 5, 7, 11, 14, 18, 24, 28, 32, 36, 38, 40, 42, 44, 42, 40, 38, 34, 32, 30, 26, 22, 20], peak: 44 },
    { r: "bom1", values: [22, 24, 28, 32, 30, 28, 26, 22, 18, 14, 12, 10, 8, 8, 12, 18, 24, 28, 32, 36, 38, 36, 32, 26], peak: 38 },
    { r: "sin1", values: [16, 18, 22, 26, 24, 20, 18, 14, 10, 8, 6, 6, 8, 12, 18, 22, 26, 30, 32, 30, 28, 26, 22, 18], peak: 32 },
    { r: "gru1", values: [2, 2, 3, 4, 6, 10, 14, 16, 18, 20, 22, 22, 24, 26, 24, 22, 20, 18, 16, 12, 10, 8, 6, 4], peak: 26 },
  ];
  const max = 72;

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Read activity</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Reads per region · last 24h</h2>
        </div>
        <span className="font-mono text-[12px] text-fg-muted">
          412M total · peak <span className="text-fg">62k/s</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {regions.map((reg) => (
          <div key={reg.r} className="bg-surface px-7 py-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[13px] font-medium uppercase">{reg.r}</span>
              <span className="font-mono text-[11px] text-fg-muted">
                peak <span className="text-fg">{reg.peak}k/s</span>
              </span>
            </div>
            <svg className="mt-5 h-14 w-full" viewBox={`0 0 ${reg.values.length * 5} 50`} preserveAspectRatio="none">
              {reg.values.map((v, i) => (
                <rect key={i} x={i * 5} y={50 - (v / max) * 48} width="3.4" height={(v / max) * 48} fill="var(--color-fg-dim)" />
              ))}
            </svg>
            <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
              <span>00:00</span>
              <span>12:00</span>
              <span>now</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────────────────────── SDK snippets ──────────────────────────────────────── */

function SdkSnippets() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">SDK</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Read snippets</h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            Cache-hit fast path · <span className="text-green">~8ms p99</span> globally
          </p>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px] font-mono text-[11px]">
          {[["Vercel SDK", true], ["Node", false], ["Edge Function", false]].map(([l, a]) => (
            <a
              key={l as string}
              href="#"
              className={`rounded px-2.5 py-1 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l as string}
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        <div className="bg-surface px-7 py-7">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">@vercel/edge-config</span>
            <span className="font-mono text-[10px] text-fg-dim">cache hit</span>
          </div>
          <pre className="mt-4 overflow-x-auto rounded border border-line bg-surface-2 px-4 py-3 font-mono text-[12px] leading-relaxed text-fg-muted">
{`import { get } from `}<span className="text-cyan">'@vercel/edge-config'</span>{`

export default async function GET(req) {
  const aiOn = await `}<span className="text-amber">get</span>{`(`}<span className="text-cyan">'featureFlags.aiAssistant'</span>{`)
  return Response.json({ aiOn })
}`}
          </pre>
        </div>

        <div className="bg-surface px-7 py-7">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">node</span>
            <span className="font-mono text-[10px] text-fg-dim">REST · 24ms</span>
          </div>
          <pre className="mt-4 overflow-x-auto rounded border border-line bg-surface-2 px-4 py-3 font-mono text-[12px] leading-relaxed text-fg-muted">
{`const res = await fetch(
  `}<span className="text-cyan">'https://edge.unkey.dev/v1/configs/'</span>{`
  + `}<span className="text-cyan">'production/items/featureFlags.aiAssistant'</span>{`,
  { headers: { Authorization: `}<span className="text-amber">'Bearer ' + token</span>{` } }
)
const value = (await res.json()).value`}
          </pre>
        </div>

        <div className="bg-surface px-7 py-7">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">edge function</span>
            <span className="font-mono text-[10px] text-fg-dim">cache hit · &lt;10ms</span>
          </div>
          <pre className="mt-4 overflow-x-auto rounded border border-line bg-surface-2 px-4 py-3 font-mono text-[12px] leading-relaxed text-fg-muted">
{`export const config = { runtime: `}<span className="text-cyan">'edge'</span>{` }

export default async (req) => {
  const cfg = await edgeConfig.`}<span className="text-amber">getAll</span>{`()
  if (cfg.maintenanceMode) return new Response(`}<span className="text-cyan">'maintenance'</span>{`, { status: 503 })
  return new Response(`}<span className="text-cyan">'ok'</span>{`)
}`}
          </pre>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────── Branch + Actions ────────────────────────────────────── */

function BranchAndActions() {
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1.4fr_1fr]">
      <div className="bg-surface px-8 py-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">GitHub branches</div>
            <h3 className="mt-2 text-[18px] font-semibold tracking-tight">Tied to git</h3>
          </div>
          <button className="relative inline-flex h-5 w-9 items-center rounded-full border border-cyan/40 bg-cyan/20">
            <span className="absolute right-0.5 size-3.5 rounded-full bg-cyan" />
          </button>
        </div>

        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-fg-muted">
          Preview branches automatically get an isolated copy keyed off the branch name. Changes on{" "}
          <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-fg">main</code>{" "}
          propagate to production.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-md border border-line bg-surface-2 px-4 py-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-dim">Production</div>
            <div className="mt-2 flex items-center gap-2 font-mono text-[13px]">
              <span className="size-1.5 rounded-full bg-cyan" />
              <span>main</span>
              <span className="ml-auto text-[11px] text-fg-dim">2h ago</span>
            </div>
          </div>
          <div className="rounded-md border border-line bg-surface-2 px-4 py-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-dim">Preview</div>
            <div className="mt-2 flex items-center gap-2 font-mono text-[13px]">
              <span className="size-1.5 rounded-full bg-amber" />
              <span>feat/policy-ai</span>
              <span className="ml-auto text-[11px] text-fg-dim">28m ago</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-surface px-8 py-7">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Quick actions</div>
        <h3 className="mt-2 text-[18px] font-semibold tracking-tight">Jump to</h3>

        <div className="mt-6 flex flex-col">
          <Link
            to="/v2/audit"
            className="flex items-center justify-between border-b border-line py-3.5 text-[14px] hover:text-cyan"
          >
            <span>View audit log</span>
            <span className="font-mono text-[12px] text-fg-dim">42 events</span>
          </Link>
          <Link
            to="/v2/kv"
            className="flex items-center justify-between border-b border-line py-3.5 text-[14px] hover:text-cyan"
          >
            <span>Compare to KV</span>
            <span className="font-mono text-[12px] text-fg-dim">general-purpose</span>
          </Link>
          <a
            href="#"
            className="flex items-center justify-between py-3.5 text-[14px] hover:text-cyan"
          >
            <span>Bulk export</span>
            <span className="font-mono text-[12px] text-fg-dim">JSON</span>
          </a>
        </div>
      </div>
    </section>
  );
}
