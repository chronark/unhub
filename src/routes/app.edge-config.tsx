import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/edge-config")({
  component: EdgeConfigPage,
});

function EdgeConfigPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <ConfigsList />
      <ExpandedConfig />
      <ReadActivity />
      <SdkSnippets />
      <BranchIntegration />
    </>
  );
}

function Header() {
  return (
    <section className="mb-6 flex items-end justify-between border-b border-line pb-6">
      <div>
        <h1 className="text-3xl font-semibold leading-[1.1] tracking-tighter">Edge Config</h1>
        <p className="mt-2 text-sm text-fg-muted">
          <strong className="text-fg">4 configs</strong> · synced to <strong className="text-fg">18 PoPs</strong> ·
          <strong className="text-fg"> sub-10ms</strong> reads globally
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Tokens</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New config</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Configs", v: "4", delta: "1 production · 3 envs", spark: "M0,18 L20,18 L40,17 L60,17 L80,17" },
    { lbl: "Total keys", v: "47", delta: "across all configs", spark: "M0,20 L20,18 L40,16 L60,14 L80,12" },
    { lbl: "Reads · 24h", v: "412", unit: "M", delta: "↑ 4.2% vs prev", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "p99 read", v: "8", unit: "ms", delta: "globally · cache hit", color: "green" as const, spark: "M0,12 L20,12 L40,11 L60,11 L80,10" },
    { lbl: "Last sync", v: "412", unit: "ms", delta: "18 / 18 PoPs", color: "green" as const, spark: "M0,14 L20,12 L40,10 L60,8 L80,7" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "green" ? "text-green" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

const CONFIGS = [
  { id: "ec_4xKf2pNm", name: "production-config", env: "production", keys: 14, reads: "412M", active: true, lastSync: "412ms ago", expanded: true },
  { id: "ec_8nR2TqWf", name: "staging-config", env: "staging", keys: 12, reads: "8.4M", active: false, lastSync: "1m ago" },
  { id: "ec_3pLm7zJa", name: "feature-config", env: "preview", keys: 18, reads: "2.1M", active: false, lastSync: "2m ago" },
  { id: "ec_9wQv2pLm", name: "ratelimits-tier-config", env: "production", keys: 3, reads: "184k", active: false, lastSync: "8m ago" },
];

function ConfigsList() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Configs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 configs · click any to browse keys</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
          {["Cards", "Table"].map((r, i) => (
            <a key={r} href="#" className={`rounded px-2 py-0.5 font-mono text-[10px] ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-4">
        {CONFIGS.map((c) => (
          <div key={c.id} className={`group flex flex-col gap-3 px-5 py-4 ${c.active ? "bg-surface-2 ring-1 ring-inset ring-cyan/30" : "bg-surface hover:bg-surface-2"}`}>
            <div className="flex items-center gap-2">
              {c.active ? (
                <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
              ) : (
                <span className="size-1.5 rounded-full bg-fg-muted" />
              )}
              <span className="text-[13px] font-medium">{c.name}</span>
              {c.active && <span className="font-mono text-[9px] uppercase tracking-wider text-cyan">active</span>}
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px] text-fg-muted">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-fg-dim">keys</div>
                <div className="mono-num text-sm font-semibold text-fg">{c.keys}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-fg-dim">reads · 24h</div>
                <div className="mono-num text-sm font-semibold text-fg">{c.reads}</div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
              <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px">{c.env}</span>
              <span className="text-fg-dim">{c.lastSync}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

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

function ExpandedConfig() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
          <span className="text-[13px] font-medium">production-config</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">production</span>
          <span className="font-mono text-[10px] text-fg-dim">expanded</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
          <span className="text-green">● 18 / 18 PoPs synced</span>
          <span className="text-fg-dim">·</span>
          <span>last propagation <span className="text-fg">412ms</span> global</span>
          <button className="ml-2 rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">collapse</button>
        </div>
      </div>

      {/* PoP sync chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-line bg-surface px-5 py-2.5">
        <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">sync · </span>
        {["iad1", "sfo1", "ord1", "atl1", "lhr1", "cdg1", "fra1", "ams1", "arn1", "bom1", "sin1", "syd1", "nrt1", "icn1", "hkg1", "gru1", "scl1", "yul1"].map((p) => (
          <span key={p} className="inline-flex items-center gap-1 rounded border border-green/30 bg-green/[0.04] px-1.5 py-px font-mono text-[10px] text-green">
            <span className="size-1 rounded-full bg-green" />
            {p}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_360px]">
        <KeysBrowser />
        <KeyDetail />
      </div>
    </section>
  );
}

function KeysBrowser() {
  return (
    <div className="bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3">
        <span className="text-[13px] font-medium">Keys</span>
        <span className="font-mono text-[11px] text-fg-muted">14 keys</span>
        <div className="ml-auto flex max-w-[260px] items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-xs text-fg-muted">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          <span className="truncate">filter keys</span>
        </div>
        <button className="rounded border border-fg bg-fg px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-canvas">+ key</button>
      </div>
      <div className="grid grid-cols-[1fr_1fr_70px_90px_24px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>key</span>
        <span>value</span>
        <span>type</span>
        <span>edited</span>
        <span />
      </div>
      <div className="max-h-[480px] overflow-y-auto">
        {KEYS.map((r) => (
          <div key={r.key} className={`grid grid-cols-[1fr_1fr_70px_90px_24px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] ${r.selected ? "bg-cyan/[0.04]" : "hover:bg-surface-2"}`}>
            <span className={`flex items-center gap-1.5 truncate ${r.selected ? "text-cyan" : "text-fg"}`}>
              {r.selected && <span className="size-1 rounded-full bg-cyan" />}
              <span className="truncate">{r.key}</span>
            </span>
            <span className="truncate text-[10px] text-fg-muted">{r.value}</span>
            <span className="text-[10px] text-fg-dim">{r.type}</span>
            <span className="text-[10px] text-fg-muted">{r.edited}</span>
            <span title={r.by} className="grid size-4 place-items-center rounded-full bg-fg-dim/30 text-[8px] text-fg-muted">{r.by[0].toUpperCase()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function KeyDetail() {
  return (
    <aside className="flex flex-col gap-px bg-line">
      <div className="bg-surface px-5 py-4">
        <div className="mb-2 flex items-center justify-between">
          <h4 className="text-[12px] font-semibold">featureFlags.aiAssistant</h4>
          <span className="font-mono text-[10px] text-fg-dim">boolean</span>
        </div>
        <div className="rounded-md border border-line-strong bg-surface-2 p-3 font-mono text-[12px]">
          <div className="text-cyan">true</div>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <button className="flex-1 rounded border border-line-strong bg-surface px-2 py-1 text-[11px] hover:bg-surface-2">↻ Edit</button>
          <button className="rounded border border-cyan/40 bg-cyan/[0.06] px-2 py-1 text-[11px] text-cyan hover:bg-cyan/10">Test propagation</button>
        </div>
      </div>

      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Version history</h4>
        <div className="flex flex-col gap-2 font-mono text-[10px]">
          {[
            { v: "v9", change: "false → true", who: "chronark", when: "2h ago", current: true },
            { v: "v8", change: "true → false", who: "chronark", when: "1d ago" },
            { v: "v7", change: "null → true", who: "chronark", when: "3d ago" },
            { v: "v6", change: "created", who: "chronark", when: "12d ago" },
            { v: "v5", change: "—", who: "—", when: "—" },
          ].map((v) => (
            <div key={v.v} className={`flex items-center justify-between border-b border-line pb-1.5 last:border-b-0 last:pb-0 ${v.current ? "" : "text-fg-dim"}`}>
              <span className="flex items-center gap-1.5">
                {v.current && <span className="size-1 rounded-full bg-cyan" />}
                <span className={v.current ? "text-fg" : "text-fg-dim"}>{v.v}</span>
                <span className={v.current ? "text-amber" : "text-fg-dim"}>{v.change}</span>
              </span>
              <span className="text-fg-dim">{v.when}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Audit trail</h4>
        <div className="flex flex-col gap-1.5 font-mono text-[10px] text-fg-muted">
          <div className="flex items-center gap-2">
            <span className="size-1 rounded-full bg-cyan" />
            <span>chronark · update</span>
            <span className="ml-auto text-fg-dim">2h ago</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-1 rounded-full bg-fg-muted" />
            <span>chronark · update</span>
            <span className="ml-auto text-fg-dim">1d ago</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-1 rounded-full bg-fg-muted" />
            <span>system · created</span>
            <span className="ml-auto text-fg-dim">12d ago</span>
          </div>
        </div>
      </div>

      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Propagation timeline</h4>
        <div className="flex flex-col gap-1 font-mono text-[10px]">
          {[
            { pop: "iad1", t: "104ms", done: true },
            { pop: "sfo1", t: "138ms", done: true },
            { pop: "lhr1", t: "188ms", done: true },
            { pop: "fra1", t: "214ms", done: true },
            { pop: "bom1", t: "318ms", done: true },
            { pop: "sin1", t: "362ms", done: true },
            { pop: "syd1", t: "388ms", done: true },
            { pop: "gru1", t: "412ms", done: true },
          ].map((p) => (
            <div key={p.pop} className="grid grid-cols-[40px_1fr_36px] items-center gap-2">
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Read activity</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Reads per region · last 24h</div>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">412M total · peak <span className="text-fg">62k/s</span></span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
        {regions.map((reg) => (
          <div key={reg.r} className="bg-surface px-5 py-3.5">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium uppercase text-fg">{reg.r}</span>
              <span className="font-mono text-[10px] text-fg-muted">peak <span className="text-fg">{reg.peak}k/s</span></span>
            </div>
            <svg className="h-12 w-full" viewBox={`0 0 ${reg.values.length * 5} 50`} preserveAspectRatio="none">
              {reg.values.map((v, i) => (
                <rect key={i} x={i * 5} y={50 - (v / max) * 48} width="3.4" height={(v / max) * 48} fill="var(--color-fg-dim)" />
              ))}
            </svg>
            <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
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

function SdkSnippets() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">SDK · Read snippets</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Cache-hit fast path · <span className="text-green">~8ms p99</span> globally</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px] font-mono text-[10px]">
          {[["Vercel SDK", true], ["Node", false], ["Edge Function", false]].map(([l, a]) => (
            <a key={l as string} href="#" className={`rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{l as string}</a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        <div className="bg-surface px-5 py-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">@vercel/edge-config</span>
            <span className="font-mono text-[9px] text-fg-dim">cache hit</span>
          </div>
          <pre className="overflow-x-auto rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[11px] leading-relaxed text-fg-muted">
{`import { get } from `}<span className="text-cyan">'@vercel/edge-config'</span>{`

export default async function GET(req) {
  const aiOn = await `}<span className="text-amber">get</span>{`(`}<span className="text-cyan">'featureFlags.aiAssistant'</span>{`)
  return Response.json({ aiOn })
}`}
          </pre>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">node</span>
            <span className="font-mono text-[9px] text-fg-dim">REST · 24ms</span>
          </div>
          <pre className="overflow-x-auto rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[11px] leading-relaxed text-fg-muted">
{`const res = await fetch(
  `}<span className="text-cyan">'https://edge.unkey.dev/v1/configs/'</span>{`
  + `}<span className="text-cyan">'production/items/featureFlags.aiAssistant'</span>{`,
  { headers: { Authorization: `}<span className="text-amber">'Bearer ' + token</span>{` } }
)
const value = (await res.json()).value`}
          </pre>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">edge function</span>
            <span className="font-mono text-[9px] text-fg-dim">cache hit · &lt;10ms</span>
          </div>
          <pre className="overflow-x-auto rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[11px] leading-relaxed text-fg-muted">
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

function BranchIntegration() {
  return (
    <section className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-[13px] font-medium">Tied to GitHub branch</h3>
          <button className="relative inline-flex h-5 w-9 items-center rounded-full border border-cyan/40 bg-cyan/20 transition">
            <span className="absolute right-0.5 size-3.5 rounded-full bg-cyan" />
          </button>
        </div>
        <p className="text-[12px] text-fg-muted">
          Preview branches automatically get a separate copy of edge-config keyed off the branch name.
          Changes on <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg">main</code> propagate to the production config; PR previews get isolated values.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded border border-line bg-surface-2 px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">production</div>
            <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px]">
              <span className="size-1.5 rounded-full bg-cyan" />
              <span>main</span>
              <span className="ml-auto text-fg-dim">2h ago</span>
            </div>
          </div>
          <div className="rounded border border-line bg-surface-2 px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">preview</div>
            <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px]">
              <span className="size-1.5 rounded-full bg-amber" />
              <span>feat/policy-ai</span>
              <span className="ml-auto text-fg-dim">28m ago</span>
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <h3 className="mb-3 text-[13px] font-medium">Quick actions</h3>
        <div className="flex flex-col gap-1.5 text-[11px]">
          <Link to="/app/audit" className="flex items-center justify-between rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 hover:bg-line">
            <span>View audit log</span>
            <span className="font-mono text-[10px] text-fg-dim">42 events</span>
          </Link>
          <Link to="/app/kv" className="flex items-center justify-between rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 hover:bg-line">
            <span>Compare to KV</span>
            <span className="font-mono text-[10px] text-fg-dim">general-purpose →</span>
          </Link>
          <a href="#" className="flex items-center justify-between rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 hover:bg-line">
            <span>Bulk export</span>
            <span className="font-mono text-[10px] text-fg-dim">JSON</span>
          </a>
        </div>
      </div>
    </section>
  );
}
