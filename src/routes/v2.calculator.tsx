import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/calculator")({
  component: CalculatorPage,
});

/* =========================================================================
   DATA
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
  { cat: "Synthetics", formula: "12 checks × 3 regions × $0.60", cost: 22, color: "var(--color-fg-muted)", whatif: 22 },
  { cat: "Image transforms", formula: "1.2M × $0.005", cost: 60, color: "var(--color-fg-dim)", whatif: 240 },
  { cat: "Other", formula: "logs · metrics · dashboards", cost: 79, color: "var(--color-fg-dim)", whatif: 142 },
];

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

/* =========================================================================
   PAGE
   ========================================================================= */

function CalculatorPage() {
  return (
    <div className="mx-auto max-w-[1180px]">
      <Header />
      <Hero />
      <Configuration />
      <Breakdown />
      <Projections />
      <Templates />
      <SavedEstimates />
      <Assumptions />
      <QuoteGenerator />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-12 mt-2">
      <div className="mb-3 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Cost calculator</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-[720px]">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
            Cost calculator
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Estimate the monthly cost of any deploy or feature before shipping it. Compare against{" "}
            <Link to="/v2/cost" className="text-fg underline-offset-4 hover:underline">current actuals</Link>.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Reset
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-medium text-canvas hover:bg-fg/90">
            Save estimate
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  const total = COST_ROWS.reduce((a, r) => a + r.cost, 0);

  return (
    <section className="mb-12">
      <div className="mb-4 flex items-center gap-2">
        <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cyan">
          Live estimate
        </span>
        <span className="font-mono text-[11px] text-fg-dim">recomputes on input · 14ms</span>
      </div>

      <div className="rounded-2xl border border-line bg-surface px-10 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
              Estimated monthly spend
            </div>
            <div className="flex items-baseline gap-3">
              <span className="mono-num text-[72px] font-semibold leading-none tracking-tighter text-fg">
                ${total.toLocaleString()}
              </span>
              <span className="text-[18px] text-fg-muted">/ month</span>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[12px] text-fg-muted">
              <span>± 18% confidence</span>
              <span className="text-fg-dim">·</span>
              <span>
                ≈ <span className="mono-num text-fg">${(total / 30).toFixed(2)}</span> / day
              </span>
              <span className="text-fg-dim">·</span>
              <span>
                ≈ <span className="mono-num text-fg">${(total / (30 * 24)).toFixed(2)}</span> / hour
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-5 lg:border-l lg:border-line lg:pl-10">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
                vs current actuals
              </div>
              <div className="mt-2 text-[16px] leading-relaxed text-fg">
                Adds <span className="mono-num text-amber">+$84</span> to{" "}
                <span className="mono-num text-amber">+$180</span> on top of{" "}
                <Link to="/v2/cost" className="mono-num text-fg underline-offset-4 hover:underline">$1,142</Link>{" "}
                current spend.
              </div>
            </div>
            <div>
              <div className="flex h-1.5 overflow-hidden rounded-full bg-surface-2">
                <span className="block bg-fg-muted" style={{ width: "78%" }} />
                <span className="block bg-amber" style={{ width: "8%" }} />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
                <span>$1,142 existing</span>
                <span>$1,322 high</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CONFIGURATION
   ========================================================================= */

function Configuration() {
  return (
    <section className="mb-16">
      <SectionHead
        eyebrow="Inputs"
        title="Configure your workload"
        sub="Adjust the knobs below and the estimate above updates instantly."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <ConfigGroup label="Compute">
          <FieldRow label="Services" v="4" hint="microservices in this deploy" />
          <FieldRow label="Instances per service" v="3" hint="min replicas · auto-scaling enabled" />

          <div>
            <Eyebrow>Instance class</Eyebrow>
            <div className="grid grid-cols-4 gap-2">
              {[
                ["small", false, "0.5 vCPU · 1GB"],
                ["medium", true, "2 vCPU · 4GB"],
                ["large", false, "4 vCPU · 16GB"],
                ["gpu", false, "1×L4 · 24GB"],
              ].map(([name, on, sub]) => (
                <button
                  key={name as string}
                  className={`rounded-md border px-2.5 py-2 text-left ${
                    on
                      ? "border-cyan/40 bg-cyan/[0.06]"
                      : "border-line bg-surface hover:bg-surface-2"
                  }`}
                >
                  <div className={`text-[12px] ${on ? "text-cyan" : "text-fg"}`}>{name as string}</div>
                  <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{sub as string}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow>Regions</Eyebrow>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["iad1", true],
                  ["lhr1", true],
                  ["bom1", true],
                  ["sin1", false],
                  ["cdg1", false],
                  ["gru1", false],
                  ["syd1", false],
                  ["fra1", false],
                ] as Array<[string, boolean]>
              ).map(([id, on]) => (
                <button
                  key={id}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] ${
                    on
                      ? "border-cyan/40 bg-cyan/[0.08] text-cyan"
                      : "border-line bg-surface text-fg-dim hover:text-fg"
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          <SliderRow label="Avg CPU" pct={42} hint="across instances" />
          <SliderRow label="Avg memory" pct={58} hint="across instances" />
        </ConfigGroup>

        <ConfigGroup label="Traffic">
          <FieldRow label="Req/sec · peak" v="2,400" hint="p99 minute" />
          <FieldRow label="Req/sec · avg" v="412" hint="hourly avg" />
          <FieldRow label="Payload size" v="2.4 KB" hint="avg request" />
          <FieldRow label="Response size" v="1.8 KB" hint="avg response" />
          <FieldRow label="Egress / month" v="8.4 TB" hint="cross-region + internet" />
        </ConfigGroup>

        <ConfigGroup label="Storage">
          <FieldRow label="DB size" v="84" suffix="GB" hint="postgres + replicas" />
          <FieldRow label="KV ops/sec" v="1,200" hint="reads + writes" />
          <FieldRow label="Object storage" v="1.4" suffix="TB" hint="S3-compatible" />
          <FieldRow label="Audit retention" v="90" suffix="days" hint="ClickHouse" />
        </ConfigGroup>

        <ConfigGroup label="AI">
          <FieldRow label="Tokens-in / mo" v="42 M" hint="prompt tokens" />
          <FieldRow label="Tokens-out / mo" v="18 M" hint="completion tokens" />
          <div>
            <div className="mb-2 flex items-center justify-between">
              <Eyebrow>Model mix</Eyebrow>
              <span className="mono-num font-mono text-[11px]">
                <span className="text-cyan">70%</span> cheap ·{" "}
                <span className="text-purple">30%</span> flagship
              </span>
            </div>
            <div className="relative h-2 rounded-full bg-surface-2">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan to-purple"
                style={{ width: "30%" }}
              />
              <div className="absolute left-[30%] top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-purple bg-canvas ring-2 ring-purple/30" />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
              <span>haiku</span>
              <span>sonnet</span>
              <span>opus</span>
            </div>
          </div>
        </ConfigGroup>

        <ConfigGroup label="Misc" full>
          <div className="grid grid-cols-2 gap-x-8 gap-y-5 lg:grid-cols-4">
            <FieldRow label="# of regions" v="3" hint="iad · lhr · bom" />
            <FieldRow label="Synthetic checks" v="12" hint="per minute · global" />
            <FieldRow label="Video streaming" v="0" suffix="hrs" hint="HLS · per month" />
            <FieldRow label="Image transforms" v="1.2 M" hint="cdn · per month" />
          </div>
          <div className="mt-2 flex items-center justify-between rounded-md border border-line px-4 py-3">
            <div>
              <div className="text-[13px] text-fg">Web vitals enabled</div>
              <div className="mt-0.5 font-mono text-[11px] text-fg-dim">RUM beacons · sample 10%</div>
            </div>
            <span className="relative inline-flex h-5 w-9 cursor-pointer rounded-full border border-cyan/50 bg-cyan/[0.15]">
              <span className="absolute right-0.5 top-0.5 size-4 rounded-full bg-cyan" />
            </span>
          </div>
        </ConfigGroup>
      </div>
    </section>
  );
}

function ConfigGroup({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? "lg:col-span-2" : ""}>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
        {label}
      </div>
      <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6">
        {children}
      </div>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
      {children}
    </div>
  );
}

function FieldRow({
  label,
  v,
  suffix,
  hint,
}: {
  label: string;
  v: string;
  suffix?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-[13px] text-fg">{label}</span>
        {hint && <span className="font-mono text-[11px] text-fg-dim">{hint}</span>}
      </div>
      <div className="flex items-center justify-between rounded-md border border-line bg-canvas px-3 py-2">
        <span className="mono-num font-mono text-[14px] text-fg">{v}</span>
        {suffix && <span className="font-mono text-[11px] text-fg-dim">{suffix}</span>}
      </div>
    </label>
  );
}

function SliderRow({ label, pct, hint }: { label: string; pct: number; hint?: string }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-[13px] text-fg">{label}</span>
        <span className="mono-num font-mono text-[12px] text-fg">{pct}%</span>
      </div>
      <div className="relative h-1.5 rounded-full bg-surface-2">
        <div
          className={`absolute inset-y-0 left-0 rounded-full ${
            pct >= 80 ? "bg-amber" : pct >= 60 ? "bg-cyan" : "bg-fg-muted"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {hint && <div className="mt-1 font-mono text-[11px] text-fg-dim">{hint}</div>}
    </div>
  );
}

/* =========================================================================
   BREAKDOWN
   ========================================================================= */

function Breakdown() {
  const total = COST_ROWS.reduce((a, r) => a + r.cost, 0);
  const whatifTotal = COST_ROWS.reduce((a, r) => a + r.whatif, 0);

  return (
    <section className="mb-16">
      <SectionHead
        eyebrow="Breakdown"
        title="Where the money goes"
        sub="Stack of categories that compose the monthly total, plus a 10× traffic projection."
      />

      <div className="rounded-xl border border-line bg-surface p-6">
        <div className="flex h-3 w-full overflow-hidden rounded bg-surface-2">
          {COST_ROWS.map((r) => (
            <span
              key={r.cat}
              style={{ width: `${(r.cost / total) * 100}%`, background: r.color }}
            />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] text-fg-muted">
          {COST_ROWS.slice(0, 7).map((r) => (
            <span key={r.cat} className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-sm" style={{ background: r.color }} />
              {r.cat} <span className="text-fg-dim">{((r.cost / total) * 100).toFixed(0)}%</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_2fr_90px_90px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-dim">
          <span>Category</span>
          <span>Formula</span>
          <span className="text-right">Monthly</span>
          <span className="text-right">10× traffic</span>
        </div>
        {COST_ROWS.map((r) => (
          <div
            key={r.cat}
            className="grid grid-cols-[1.4fr_2fr_90px_90px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2"
          >
            <span className="flex items-center gap-2.5 text-fg">
              <span className="size-1.5 rounded-full" style={{ background: r.color }} />
              {r.cat}
            </span>
            <code className="truncate font-mono text-[11px] text-fg-muted">{r.formula}</code>
            <span className="mono-num text-right text-fg">${r.cost.toLocaleString()}</span>
            <span className="mono-num text-right font-mono text-[12px] text-amber">
              ${r.whatif.toLocaleString()}
            </span>
          </div>
        ))}
        <div className="grid grid-cols-[1.4fr_2fr_90px_90px] items-center gap-4 border-t border-line-strong bg-surface-2 px-6 py-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
            Total / mo
          </span>
          <span className="font-mono text-[11px] text-fg-dim">sum of categories</span>
          <span className="mono-num text-right text-[16px] font-semibold text-fg">
            ${total.toLocaleString()}
          </span>
          <span className="mono-num text-right text-[14px] font-semibold text-amber">
            ${whatifTotal.toLocaleString()}
          </span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PROJECTIONS
   ========================================================================= */

function Projections() {
  const total = COST_ROWS.reduce((a, r) => a + r.cost, 0);
  const whatifTotal = COST_ROWS.reduce((a, r) => a + r.whatif, 0);
  const annual = total * 12;
  const annualGrowth = total * 12 * 1.3;

  return (
    <section className="mb-16">
      <SectionHead
        eyebrow="Projections"
        title="What it looks like at scale"
        sub="Forward-looking views: annual run-rate, growth scenario, and a 10× traffic stress test."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <BigStat
          label="Annual"
          value={`$${annual.toLocaleString()}`}
          sub="flat · 12 × monthly"
          tone="fg"
        />
        <BigStat
          label="Annual · +30% growth"
          value={`$${Math.round(annualGrowth).toLocaleString()}`}
          sub="linear ramp · y/y"
          tone="amber"
        />
        <BigStat
          label="10× traffic / mo"
          value={`$${whatifTotal.toLocaleString()}`}
          sub="non-linear · DB scales sub"
          tone="cyan"
        />
      </div>

      <div className="mt-6 rounded-xl border border-line bg-surface px-6 py-5">
        <div className="flex items-baseline gap-3">
          <Eyebrow>Confidence band</Eyebrow>
          <span className="mono-num font-mono text-[13px] font-semibold text-cyan">± 18%</span>
        </div>
        <p className="mt-1 max-w-[680px] text-[13px] leading-relaxed text-fg-muted">
          Based on observed variability of 84 similar workloads (medium · 3 regions · sub-10k rps).
          Tightens as your deploy ages and metering data accumulates.
        </p>
        <div className="mt-4 flex items-center gap-6 font-mono text-[12px]">
          <span>
            <span className="text-fg-dim">low </span>
            <span className="mono-num text-green">${Math.round(total * 0.82).toLocaleString()}</span>
          </span>
          <span>
            <span className="text-fg-dim">expected </span>
            <span className="mono-num text-fg">${total.toLocaleString()}</span>
          </span>
          <span>
            <span className="text-fg-dim">high </span>
            <span className="mono-num text-amber">${Math.round(total * 1.18).toLocaleString()}</span>
          </span>
        </div>
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: "fg" | "amber" | "cyan";
}) {
  const toneClass =
    tone === "amber" ? "text-amber" : tone === "cyan" ? "text-cyan" : "text-fg";
  return (
    <div className="rounded-xl border border-line bg-surface px-6 py-7">
      <Eyebrow>{label}</Eyebrow>
      <div className={`mono-num mt-3 text-[32px] font-semibold leading-none tracking-tighter ${toneClass}`}>
        {value}
      </div>
      <div className="mt-3 font-mono text-[11px] text-fg-dim">{sub}</div>
    </div>
  );
}

/* =========================================================================
   TEMPLATES
   ========================================================================= */

function Templates() {
  const tpls = [
    { id: "tpl_new_svc", title: "New service from scratch", sub: "compute + db + egress baseline" },
    { id: "tpl_region", title: "Add a region", sub: "+1 region · pre-warmed cache" },
    { id: "tpl_ai_gw", title: "Migrate to AI gateway", sub: "from direct provider · with cache" },
    { id: "tpl_tier", title: "Launch new product tier", sub: "metering + paywall rules" },
    { id: "tpl_onb", title: "Customer onboarding flow", sub: "free → pro · trial cost" },
    { id: "tpl_audit", title: "Audit-log retention bump", sub: "30d → 90d · ClickHouse" },
  ];

  return (
    <section className="mb-16">
      <SectionHead
        eyebrow="Templates"
        title="Start from a scenario"
        sub="Six common starting points. Click to load into the calculator."
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tpls.map((t) => (
          <button
            key={t.id}
            className="rounded-xl border border-line bg-surface px-5 py-5 text-left hover:bg-surface-2"
          >
            <div className="text-[14px] font-medium text-fg">{t.title}</div>
            <div className="mt-1.5 text-[13px] text-fg-muted">{t.sub}</div>
            <div className="mt-4 font-mono text-[11px] text-fg-dim">{t.id}</div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   SAVED ESTIMATES
   ========================================================================= */

function SavedEstimates() {
  return (
    <section className="mb-16">
      <SectionHead
        eyebrow="Saved"
        title="Saved estimates"
        sub="8 estimates · workspace · chronark · shared with team."
        right={
          <div className="flex gap-2 font-mono text-[11px]">
            <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-fg-muted hover:text-fg">
              Export all
            </button>
            <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-fg-muted hover:text-fg">
              Save current
            </button>
          </div>
        }
      />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[2fr_180px_140px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-dim">
          <span>Name</span>
          <span>Last edited</span>
          <span className="text-right">Est / mo</span>
        </div>
        {SAVED.map((s) => (
          <Link
            key={s.name}
            to="/v2/calculator"
            className="grid grid-cols-[2fr_180px_140px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2"
          >
            <div>
              <div className="text-[14px] font-medium text-fg">{s.name}</div>
              <div className="mt-1 font-mono text-[11px] text-fg-dim">{s.growth}</div>
            </div>
            <span className="mono-num font-mono text-[12px] text-fg-muted">{s.at}</span>
            <span className="mono-num text-right text-[15px] font-medium text-fg">
              ${s.total.toLocaleString()}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   ASSUMPTIONS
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
    <section className="mb-16">
      <SectionHead
        eyebrow="Assumptions"
        title="Pricing assumptions"
        sub={
          <>
            On-demand list pricing · version{" "}
            <span className="mono-num text-fg">v2026.04</span> · last updated{" "}
            <span className="mono-num text-fg">Apr 18, 2026</span>.
          </>
        }
        right={
          <Link to="/v2/settings/billing" className="text-[12px] text-fg-muted hover:text-fg">
            Plan & billing →
          </Link>
        }
      />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {rows.map(([k, v, sub], i) => (
          <div
            key={k}
            className={`grid grid-cols-[1.6fr_160px_1fr] items-center gap-4 px-6 py-3.5 text-[13px] ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <span className="text-fg">{k}</span>
            <span className="mono-num text-right font-mono text-[12px] text-cyan">{v}</span>
            <span className="font-mono text-[11px] text-fg-dim">{sub}</span>
          </div>
        ))}
      </div>

      <p className="mt-4 max-w-[760px] text-[13px] leading-relaxed text-fg-muted">
        Committed-use discounts (1y / 3y) and{" "}
        <Link to="/v2/topology" className="text-cyan hover:underline">cross-region peering</Link>{" "}
        rates can lower egress 30–60%.
      </p>
    </section>
  );
}

/* =========================================================================
   QUOTE GENERATOR
   ========================================================================= */

function QuoteGenerator() {
  return (
    <section className="mb-16">
      <SectionHead
        eyebrow="Quote"
        title="Stripe quote generator"
        sub="Turn this estimate into a quote PDF for a customer · Stripe Quotes API."
        right={
          <Link to="/v2/customer" className="text-[12px] text-purple hover:text-fg">
            Pick customer →
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="rounded-xl border border-line bg-surface p-6">
          <div className="grid grid-cols-2 gap-x-8 gap-y-5">
            <FieldRow label="Customer" v="cal.com · expansion" />
            <FieldRow label="Contract length" v="12 months" suffix="annual" />
            <FieldRow label="Committed-use discount" v="20%" suffix="off list" />
            <FieldRow label="Payment terms" v="Net 30" />
            <FieldRow label="Currency" v="USD" />
            <FieldRow label="Quote expiry" v="30 days" />
          </div>

          <div className="mt-7 rounded-md border border-line bg-canvas px-5 py-4">
            <Eyebrow>Line items · summary</Eyebrow>
            <div className="mt-1 grid grid-cols-2 gap-y-2 text-[13px]">
              <span className="text-fg-muted">Monthly committed</span>
              <span className="mono-num text-right text-fg">$1,028</span>
              <span className="text-fg-muted">Annual committed</span>
              <span className="mono-num text-right text-fg">$12,336</span>
              <span className="text-fg-muted">Discount applied</span>
              <span className="mono-num text-right text-green">−$3,084</span>
              <span className="font-medium text-fg">Contract total</span>
              <span className="mono-num text-right text-[16px] font-semibold text-purple">
                $9,252
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 rounded-xl border border-purple/30 bg-purple/[0.03] p-6">
          <Eyebrow>Actions</Eyebrow>
          <button className="rounded-md border border-purple bg-purple px-3 py-2.5 text-[13px] font-medium text-canvas hover:bg-purple/90">
            Generate Stripe quote PDF
          </button>
          <button className="rounded-md border border-line bg-surface px-3 py-2.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Send to customer email
          </button>
          <Link
            to="/v2/customer"
            className="rounded-md border border-line bg-surface px-3 py-2.5 text-center text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Attach to customer
          </Link>
          <div className="mt-3 border-t border-line pt-3 font-mono text-[11px] text-fg-dim">
            <div>
              quote ID · <span className="text-fg">qt_QAh****8Xc4</span>
            </div>
            <div className="mt-1">
              valid until · <span className="text-fg">May 31, 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SHARED
   ========================================================================= */

function SectionHead({
  eyebrow,
  title,
  sub,
  right,
}: {
  eyebrow: string;
  title: string;
  sub?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div className="max-w-[640px]">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          {eyebrow}
        </div>
        <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-fg">
          {title}
        </h2>
        {sub && <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{sub}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}
