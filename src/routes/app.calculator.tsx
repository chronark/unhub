import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/calculator")({
  component: CalculatorPage,
});

function CalculatorPage() {
  return (
    <>
      <Header />
      <TwoPane />
      <Templates />
      <SavedEstimates />
      <Assumptions />
      <QuoteGenerator />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Cost calculator</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Cost calculator</h1>
          <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
            pre-deploy
          </span>
        </div>
        <div className="mt-1.5 text-xs text-fg-muted">
          Estimate the monthly cost of any deploy or feature before shipping. Compare against{" "}
          <Link to="/app/cost" className="text-fg underline-offset-2 hover:underline">current actuals</Link>.
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          ⌘ Templates
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          Reset
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">
          Save estimate
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   TWO-PANE LAYOUT
   ========================================================================= */

function TwoPane() {
  return (
    <section className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
      <ConfigPane />
      <OutputPane />
    </section>
  );
}

/* =========================================================================
   LEFT — CONFIG PANE
   ========================================================================= */

function ConfigPane() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Configure your workload</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            workspace · <span className="font-mono text-fg">chronark</span> · region prices: us · eu · ap
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-md border border-line-strong bg-surface-2 p-[2px] font-mono text-[10px]">
          {[["new", true], ["from current", false], ["from template", false]].map(([l, on]) => (
            <button
              key={l as string}
              className={`rounded px-2 py-0.5 ${on ? "bg-fg text-canvas" : "text-fg-muted hover:text-fg"}`}
            >
              {l as string}
            </button>
          ))}
        </div>
      </div>

      <ConfigSection title="Compute" hint="services · instances · class · regions">
        <FieldRow label="services" v="4" hint="microservices in this deploy" />
        <FieldRow label="instances per service" v="3" hint="min replicas · auto-scaling enabled" />
        <PillSelect
          label="instance class"
          options={[
            ["small", false, "0.5 vCPU · 1GB"],
            ["medium", true, "2 vCPU · 4GB"],
            ["large", false, "4 vCPU · 16GB"],
            ["gpu", false, "1×L4 · 24GB"],
          ]}
        />
        <RegionChips />
        <SliderRow label="avg CPU %" pct={42} hint="across instances" />
        <SliderRow label="avg memory %" pct={58} hint="across instances" />
      </ConfigSection>

      <ConfigSection title="Traffic" hint="req/sec · payload sizes">
        <div className="grid grid-cols-2 gap-2.5">
          <FieldRow label="req/sec · peak" v="2,400" hint="p99 minute" />
          <FieldRow label="req/sec · avg" v="412" hint="hourly avg" />
          <FieldRow label="payload size" v="2.4 KB" hint="avg request" />
          <FieldRow label="response size" v="1.8 KB" hint="avg response" />
        </div>
      </ConfigSection>

      <ConfigSection title="Storage" hint="DB · KV · objects · audit retention">
        <div className="grid grid-cols-2 gap-2.5">
          <FieldRow label="DB size" v="84" suffix="GB" hint="postgres + replicas" />
          <FieldRow label="KV ops/sec" v="1,200" hint="reads + writes" />
          <FieldRow label="object storage" v="1.4" suffix="TB" hint="S3-compatible" />
          <FieldRow label="audit retention" v="90" suffix="days" hint="ClickHouse" />
        </div>
      </ConfigSection>

      <ConfigSection title="Egress" hint="bandwidth out">
        <FieldRow label="bytes / month" v="8.4 TB" hint="cross-region + internet" />
      </ConfigSection>

      <ConfigSection title="AI" hint="tokens · model mix">
        <div className="grid grid-cols-2 gap-2.5">
          <FieldRow label="tokens-in / mo" v="42 M" hint="prompt tokens" />
          <FieldRow label="tokens-out / mo" v="18 M" hint="completion tokens" />
        </div>
        <div className="mt-3">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">model mix</span>
            <span className="mono-num font-mono text-[11px]">
              <span className="text-cyan">70%</span> cheap · <span className="text-purple">30%</span> flagship
            </span>
          </div>
          <div className="relative h-2 rounded-full bg-surface-2">
            <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan to-purple" style={{ width: "30%" }} />
            <div className="absolute left-[30%] top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-purple bg-canvas ring-2 ring-purple/30" />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[10px] text-fg-dim">
            <span>haiku</span>
            <span>sonnet</span>
            <span>opus</span>
          </div>
        </div>
      </ConfigSection>

      <ConfigSection title="Misc" hint="regions · synthetics · vitals · video · images">
        <div className="grid grid-cols-2 gap-2.5">
          <FieldRow label="# of regions" v="3" hint="iad · lhr · bom" />
          <FieldRow label="synthetic checks" v="12" hint="per minute · global" />
          <FieldRow label="video streaming" v="0" suffix="hrs" hint="HLS · per month" />
          <FieldRow label="image transforms" v="1.2 M" hint="cdn · per month" />
        </div>
        <div className="mt-3 flex items-center justify-between rounded border border-line px-3 py-2">
          <div>
            <div className="text-[12px] text-fg">Web vitals enabled</div>
            <div className="font-mono text-[10px] text-fg-dim">RUM beacons · sample 10%</div>
          </div>
          <span className="relative inline-flex h-5 w-9 cursor-pointer rounded-full border border-cyan/50 bg-cyan/[0.15]">
            <span className="absolute right-0.5 top-0.5 size-4 rounded-full bg-cyan" />
          </span>
        </div>
      </ConfigSection>
    </div>
  );
}

function ConfigSection({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-line px-5 py-4 first:border-t-0">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold tracking-tight">{title}</h4>
        {hint && <span className="font-mono text-[10px] text-fg-dim">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function FieldRow({ label, v, suffix, hint }: { label: string; v: string; suffix?: string; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</span>
      <div className="flex items-center justify-between rounded border border-line-strong bg-surface-2/50 px-2.5 py-1.5">
        <span className="mono-num font-mono text-[12px] text-fg">{v}</span>
        {suffix && <span className="font-mono text-[10px] text-fg-dim">{suffix}</span>}
      </div>
      {hint && <span className="mt-0.5 block font-mono text-[10px] text-fg-dim">{hint}</span>}
    </label>
  );
}

function PillSelect({
  label,
  options,
}: {
  label: string;
  options: Array<[string, boolean, string]>;
}) {
  return (
    <div className="mt-2.5">
      <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</span>
      <div className="grid grid-cols-4 gap-1.5">
        {options.map(([name, on, sub]) => (
          <button
            key={name}
            className={`rounded border px-2 py-1.5 text-left ${
              on
                ? "border-cyan/40 bg-cyan/[0.06]"
                : "border-line-strong bg-surface hover:bg-surface-2"
            }`}
          >
            <div className={`font-mono text-[11px] ${on ? "text-cyan" : "text-fg"}`}>{name}</div>
            <div className="font-mono text-[9px] text-fg-dim">{sub}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function RegionChips() {
  const regions: Array<[string, boolean]> = [
    ["iad1", true],
    ["lhr1", true],
    ["bom1", true],
    ["sin1", false],
    ["cdg1", false],
    ["gru1", false],
    ["syd1", false],
    ["fra1", false],
  ];
  return (
    <div className="mt-2.5">
      <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-fg-muted">regions</span>
      <div className="flex flex-wrap gap-1">
        {regions.map(([id, on]) => (
          <button
            key={id}
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
              on
                ? "border-cyan/40 bg-cyan/[0.08] text-cyan"
                : "border-line-strong bg-surface text-fg-dim hover:text-fg"
            }`}
          >
            {id}
          </button>
        ))}
      </div>
    </div>
  );
}

function SliderRow({ label, pct, hint }: { label: string; pct: number; hint?: string }) {
  return (
    <div className="mt-2.5">
      <div className="mb-1 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</span>
        <span className="mono-num font-mono text-[11px] text-fg">{pct}%</span>
      </div>
      <div className="relative h-1.5 rounded-full bg-surface-2">
        <div
          className={`absolute inset-y-0 left-0 rounded-full ${
            pct >= 80 ? "bg-amber" : pct >= 60 ? "bg-cyan" : "bg-fg-muted"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {hint && <span className="mt-0.5 block font-mono text-[10px] text-fg-dim">{hint}</span>}
    </div>
  );
}

/* =========================================================================
   RIGHT — OUTPUT PANE
   ========================================================================= */

type CostRow = {
  cat: string;
  formula: string;
  cost: number;
  color: string;
  whatif: number;
};

const COST_ROWS: CostRow[] = [
  { cat: "Compute", formula: "(4 svc × 3 inst × medium) × 730h", cost: 412, color: "var(--color-fg)", whatif: 1840 },
  { cat: "Egress", formula: "8.4 TB × $0.02 / GB", cost: 168, color: "var(--color-amber)", whatif: 1680 },
  { cat: "DB queries", formula: "84 GB × $1.20 + IO", cost: 142, color: "var(--color-purple)", whatif: 412 },
  { cat: "KV ops", formula: "1.2k/sec × 730h × $0.0004", cost: 124, color: "var(--color-cyan)", whatif: 1240 },
  { cat: "AI gateway", formula: "42M tok-in × $3 + 18M out × $15", cost: 188, color: "var(--color-red)", whatif: 1880 },
  { cat: "Object storage", formula: "1.4 TB × $0.023 + requests", cost: 38, color: "var(--color-blue)", whatif: 142 },
  { cat: "Audit storage", formula: "90d × 14.2 GB × $0.04", cost: 51, color: "var(--color-green)", whatif: 51 },
  { cat: "Synthetics", formula: "12 checks × 3 regions × $0.60", cost: 22, color: "#b8b8be", whatif: 22 },
  { cat: "Image transforms", formula: "1.2M × $0.005", cost: 60, color: "#71717a", whatif: 240 },
  { cat: "Other", formula: "logs · metrics · dashboards", cost: 79, color: "#52525b", whatif: 142 },
];

function OutputPane() {
  const total = COST_ROWS.reduce((a, r) => a + r.cost, 0);
  const whatifTotal = COST_ROWS.reduce((a, r) => a + r.whatif, 0);
  const annual = total * 12;
  const annualGrowth = total * 12 * 1.3;

  return (
    <div className="overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.03] to-surface">
      <div className="flex items-center justify-between border-b border-cyan/20 px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight text-cyan">Estimate</h3>
          <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] text-fg-muted">
            <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
            live · recomputes on input change · 14ms
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-md border border-cyan/30 bg-cyan/[0.04] p-[2px] font-mono text-[10px]">
          {[["monthly", true], ["annual", false]].map(([l, on]) => (
            <button
              key={l as string}
              className={`rounded px-2 py-0.5 ${on ? "bg-cyan text-canvas" : "text-cyan/70 hover:text-cyan"}`}
            >
              {l as string}
            </button>
          ))}
        </div>
      </div>

      {/* BIG TOTAL */}
      <div className="px-5 py-5">
        <div className="flex items-baseline gap-3">
          <span className="mono-num text-[48px] font-semibold leading-none tracking-tighter text-fg">
            ${total.toLocaleString()}
          </span>
          <span className="text-[12px] text-fg-muted">/ month</span>
        </div>
        <div className="mt-1 flex items-center gap-2 font-mono text-[10px] text-fg-muted">
          <span>± 18% confidence</span>
          <span className="text-fg-dim">·</span>
          <span>≈ <span className="mono-num text-fg">${(total / 30).toFixed(2)}</span> / day</span>
          <span className="text-fg-dim">·</span>
          <span>≈ <span className="mono-num text-fg">${(total / (30 * 24)).toFixed(2)}</span> / hour</span>
        </div>
      </div>

      {/* STACKED BAR */}
      <div className="border-t border-line bg-surface px-5 py-4">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">breakdown</div>
        <div className="flex h-3 w-full overflow-hidden rounded bg-surface-2">
          {COST_ROWS.map((r) => (
            <span key={r.cat} style={{ width: `${(r.cost / total) * 100}%`, background: r.color }} />
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-fg-muted">
          {COST_ROWS.slice(0, 7).map((r) => (
            <span key={r.cat} className="inline-flex items-center gap-1">
              <span className="size-2 rounded-sm" style={{ background: r.color }} />
              {r.cat} <span className="text-fg-dim">{((r.cost / total) * 100).toFixed(0)}%</span>
            </span>
          ))}
        </div>
      </div>

      {/* TABLE */}
      <div className="border-t border-line bg-surface">
        <div className="grid grid-cols-[1.2fr_2fr_70px_70px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>category</span>
          <span>formula</span>
          <span className="text-right">monthly</span>
          <span className="text-right">10× traffic</span>
          <span className="text-right">share</span>
        </div>
        {COST_ROWS.map((r) => {
          const share = (r.cost / total) * 100;
          return (
            <div key={r.cat} className="grid grid-cols-[1.2fr_2fr_70px_70px_60px] items-center gap-3 border-t border-line px-5 py-2 text-[12px] hover:bg-surface-2">
              <span className="flex items-center gap-2 text-fg">
                <span className="size-1.5 rounded-full" style={{ background: r.color }} />
                {r.cat}
              </span>
              <code className="truncate font-mono text-[10.5px] text-fg-muted">{r.formula}</code>
              <span className="mono-num text-right text-fg">${r.cost.toLocaleString()}</span>
              <span className="mono-num text-right font-mono text-[11px] text-amber">${r.whatif.toLocaleString()}</span>
              <span className="mono-num text-right text-fg-dim">{share.toFixed(1)}%</span>
            </div>
          );
        })}
        <div className="grid grid-cols-[1.2fr_2fr_70px_70px_60px] items-center gap-3 border-t border-line-strong bg-surface-2 px-5 py-3 font-mono text-[12px]">
          <span className="uppercase tracking-wider text-fg-muted">Total / mo</span>
          <span className="text-fg-dim">sum of categories</span>
          <span className="mono-num text-right text-[14px] font-semibold text-fg">${total.toLocaleString()}</span>
          <span className="mono-num text-right text-[12px] font-semibold text-amber">${whatifTotal.toLocaleString()}</span>
          <span className="mono-num text-right text-fg-dim">100%</span>
        </div>
      </div>

      {/* ANNUAL & GROWTH */}
      <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-3">
        <div className="bg-surface px-4 py-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">annual</div>
          <div className="mono-num mt-1 text-[20px] font-semibold tracking-tighter text-fg">
            ${annual.toLocaleString()}
          </div>
          <div className="font-mono text-[10px] text-fg-dim">flat · 12 × monthly</div>
        </div>
        <div className="bg-surface px-4 py-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">annual · +30% growth</div>
          <div className="mono-num mt-1 text-[20px] font-semibold tracking-tighter text-amber">
            ${Math.round(annualGrowth).toLocaleString()}
          </div>
          <div className="font-mono text-[10px] text-fg-dim">linear ramp · y/y</div>
        </div>
        <div className="bg-surface px-4 py-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">10× traffic · / mo</div>
          <div className="mono-num mt-1 text-[20px] font-semibold tracking-tighter text-cyan">
            ${whatifTotal.toLocaleString()}
          </div>
          <div className="font-mono text-[10px] text-fg-dim">non-linear · DB scales sub</div>
        </div>
      </div>

      {/* COMPARE AGAINST CURRENT */}
      <div className="border-t border-line bg-surface-2/40 px-5 py-3.5">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span className="size-1.5 rounded-full bg-cyan" />
          vs current actuals
        </div>
        <div className="mt-1 text-[12px] text-fg-muted">
          Current spend (this month) ={" "}
          <Link to="/app/cost" className="mono-num text-fg underline-offset-2 hover:underline">
            $1,142 / mo
          </Link>
          . This deploy adds{" "}
          <span className="mono-num text-amber">+$84</span> to{" "}
          <span className="mono-num text-amber">+$180</span> / mo (low–high band).
        </div>
        <div className="mt-2 flex h-2 overflow-hidden rounded bg-surface-2">
          <span className="block bg-fg-muted" style={{ width: "78%" }} />
          <span className="block bg-amber" style={{ width: "8%" }} />
        </div>
        <div className="mt-1 flex justify-between font-mono text-[10px] text-fg-dim">
          <span>existing $1,142</span>
          <span>+$84–$180 new</span>
          <span>$1,322 high</span>
        </div>
      </div>

      {/* CONFIDENCE BAND */}
      <div className="border-t border-line bg-surface px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">confidence band</span>
          <span className="mono-num font-mono text-[12px] font-semibold text-cyan">± 18%</span>
        </div>
        <div className="mt-1 text-[11.5px] text-fg-muted">
          Based on observed variability of 84 similar workloads (medium · 3 regions · sub-10k rps). Tightens as
          your deploy ages and metering data accumulates.
        </div>
        <div className="mt-2 flex items-center gap-3 font-mono text-[10px]">
          <span className="text-fg-dim">low band</span>
          <span className="mono-num text-green">${Math.round(total * 0.82).toLocaleString()}</span>
          <span className="text-fg-dim">·</span>
          <span className="text-fg-dim">expected</span>
          <span className="mono-num text-fg">${total.toLocaleString()}</span>
          <span className="text-fg-dim">·</span>
          <span className="text-fg-dim">high band</span>
          <span className="mono-num text-amber">${Math.round(total * 1.18).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   TEMPLATES STRIP
   ========================================================================= */

function Templates() {
  const tpls = [
    { id: "tpl_new_svc", title: "New service from scratch", sub: "compute + db + egress baseline", icon: "⊞" },
    { id: "tpl_region", title: "Add a region", sub: "+1 region · pre-warmed cache", icon: "⌖" },
    { id: "tpl_ai_gw", title: "Migrate to AI gateway", sub: "from direct provider · with cache", icon: "✦" },
    { id: "tpl_tier", title: "Launch new product tier", sub: "metering + paywall rules", icon: "$" },
    { id: "tpl_onb", title: "Customer onboarding flow", sub: "free → pro · trial cost", icon: "→" },
    { id: "tpl_audit", title: "Audit-log retention bump", sub: "30d → 90d · ClickHouse", icon: "⌗" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Templates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 starting points · click to load into the calculator</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">+ contribute template</a>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-6">
        {tpls.map((t) => (
          <button key={t.id} className="bg-surface px-4 py-4 text-left hover:bg-surface-2">
            <span className="grid size-7 place-items-center rounded-md border border-line-strong bg-surface-2 font-mono text-[12px] text-cyan">
              {t.icon}
            </span>
            <div className="mt-2 text-[12px] font-medium text-fg">{t.title}</div>
            <div className="mt-1 text-[11px] text-fg-muted">{t.sub}</div>
            <div className="mt-2 font-mono text-[10px] text-fg-dim">{t.id}</div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   SAVED ESTIMATES
   ========================================================================= */

const SAVED = [
  { name: "Black Friday capacity", by: "ck", at: "Apr 28 · 14:22", total: 8420, growth: "+18× peak" },
  { name: "AI feature launch", by: "ck", at: "Apr 26 · 09:48", total: 1842, growth: "ai gw + cache" },
  { name: "Free-tier subsidy", by: "ck", at: "Apr 22 · 16:11", total: 412, growth: "1.8k free users" },
  { name: "EU-region expansion", by: "ck", at: "Apr 18 · 11:02", total: 920, growth: "+lhr1 · cdg1" },
  { name: "GameDay sim · DB failover", by: "ck", at: "Apr 14 · 13:38", total: 1140, growth: "RTO test" },
  { name: "Audit retention 90→365d", by: "ck", at: "Apr 11 · 10:14", total: 218, growth: "enterprise SLA" },
  { name: "Customer · cal.com expansion", by: "ck", at: "Apr 09 · 17:48", total: 3200, growth: "Scale → Enterprise" },
  { name: "Multi-region BYOC POC", by: "ck", at: "Apr 04 · 15:22", total: 12400, growth: "self-hosted" },
];

function SavedEstimates() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Saved estimates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 estimates · workspace · chronark · shared with team</div>
        </div>
        <div className="flex gap-2 font-mono text-[10px]">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">
            ⤓ export all
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">
            + save current
          </button>
        </div>
      </div>
      <div className="grid grid-cols-[2fr_120px_180px_120px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>name</span>
        <span>created by</span>
        <span>last edited</span>
        <span className="text-right">est · / mo</span>
        <span />
      </div>
      {SAVED.map((s) => (
        <div key={s.name} className="grid grid-cols-[2fr_120px_180px_120px_60px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2">
          <div>
            <div className="text-[12.5px] font-medium text-fg">{s.name}</div>
            <div className="font-mono text-[10px] text-fg-dim">{s.growth}</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[9px] uppercase text-fg-muted">
              {s.by}
            </span>
            <span className="font-mono text-[11px] text-fg-muted">chronark</span>
          </div>
          <span className="mono-num font-mono text-[11px] text-fg-muted">{s.at}</span>
          <span className="mono-num text-right text-[13px] font-medium text-fg">${s.total.toLocaleString()}</span>
          <a href="#" className="text-right font-mono text-[11px] text-cyan hover:underline">Open →</a>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   ASSUMPTIONS · TRANSPARENCY
   ========================================================================= */

function Assumptions() {
  const rows: Array<[string, string, string]> = [
    ["compute · medium", "$0.0476 / hour", "us-east-1"],
    ["compute · gpu (L4)", "$0.84 / hour", "us-east-1"],
    ["egress · internet", "$0.02 / GB", "first 10 TB"],
    ["egress · cross-region", "$0.01 / GB", "intra-cloud"],
    ["KV ops · read", "$0.0001 / 1k", "blended"],
    ["KV ops · write", "$0.0004 / 1k", "blended"],
    ["DB · per GB-month", "$1.20", "with 2 replicas"],
    ["object storage", "$0.023 / GB-month", "S3-compatible"],
    ["audit storage · ClickHouse", "$0.04 / GB-month", "compressed"],
    ["AI · sonnet input", "$3 / M tokens", "anthropic"],
    ["AI · sonnet output", "$15 / M tokens", "anthropic"],
    ["AI · haiku blend", "$0.80 / M tokens", "blended in/out"],
    ["synthetic check", "$0.60 / mo", "1 region · 1m freq"],
    ["image transform", "$0.005 each", "after 1k free"],
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Pricing assumptions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            per-unit prices used · pricing version{" "}
            <span className="mono-num text-fg">v2026.04</span> · last updated{" "}
            <span className="mono-num text-fg">Apr 18, 2026</span>
          </div>
        </div>
        <Link to="/app/settings/billing" className="text-[11px] text-fg-muted hover:text-fg">Plan & billing →</Link>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-2">
        {rows.map(([k, v, sub]) => (
          <div key={k} className="grid grid-cols-[1.5fr_140px_1fr] items-center gap-3 bg-surface px-5 py-2 text-[12px]">
            <span className="text-fg">{k}</span>
            <span className="mono-num text-right font-mono text-[11px] text-cyan">{v}</span>
            <span className="font-mono text-[10px] text-fg-dim">{sub}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2/40 px-5 py-2.5 font-mono text-[10px] text-fg-muted">
        <span className="text-cyan">●</span> committed-use discounts (1y / 3y) and{" "}
        <Link to="/app/topology" className="text-cyan hover:underline">cross-region peering</Link>{" "}
        rates can lower egress 30–60%. Calculator uses on-demand list pricing by default.
      </div>
    </section>
  );
}

/* =========================================================================
   STRIPE QUOTE GENERATOR
   ========================================================================= */

function QuoteGenerator() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-b from-purple/[0.03] to-surface">
      <div className="flex items-center justify-between border-b border-purple/20 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-md border border-purple/30 bg-purple/[0.06] font-mono text-[12px] text-purple">
            ⎙
          </span>
          <div>
            <h3 className="text-[14px] font-semibold tracking-tight text-purple">Stripe quote generator</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              turn this estimate into a quote PDF for a customer · Stripe Quotes API
            </div>
          </div>
        </div>
        <Link to="/app/customer" className="text-[11px] text-purple hover:text-fg">Pick customer →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-purple/10 lg:grid-cols-[1fr_280px]">
        <div className="bg-surface px-5 py-5">
          <div className="grid grid-cols-2 gap-2.5">
            <FieldRow label="customer" v="cal.com · expansion" />
            <FieldRow label="contract length" v="12 months" suffix="annual" />
            <FieldRow label="committed-use discount" v="20%" suffix="off list" />
            <FieldRow label="payment terms" v="Net 30" />
            <FieldRow label="currency" v="USD" />
            <FieldRow label="quote expiry" v="30 days" />
          </div>
          <div className="mt-4 rounded border border-line bg-surface-2/40 px-3 py-2.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">line items · summary</div>
            <div className="mt-1 grid grid-cols-2 gap-1 font-mono text-[11px]">
              <span className="text-fg-muted">monthly committed</span>
              <span className="mono-num text-right text-fg">$1,028</span>
              <span className="text-fg-muted">annual committed</span>
              <span className="mono-num text-right text-fg">$12,336</span>
              <span className="text-fg-muted">discount applied</span>
              <span className="mono-num text-right text-green">−$3,084</span>
              <span className="font-semibold text-fg">contract total</span>
              <span className="mono-num text-right font-semibold text-purple">$9,252</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 bg-surface px-5 py-5">
          <button className="rounded-md border border-purple bg-purple px-3 py-2 text-[12px] font-semibold text-canvas hover:bg-purple/90">
            Generate Stripe quote PDF
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Send to customer email
          </button>
          <Link
            to="/app/customer"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-center font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Attach to customer
          </Link>
          <div className="mt-2 border-t border-line pt-2 font-mono text-[10px] text-fg-dim">
            quote ID · <span className="text-fg">qt_QAh****8Xc4</span>
            <br />
            valid until · <span className="text-fg">May 31, 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
