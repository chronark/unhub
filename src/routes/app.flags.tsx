import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/flags")({
  component: FlagsPage,
});

function FlagsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <FlagsTable />
      <ExpandedFlag />
      <StaleFlagsCallout />
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Feature flags</h1>
        <p className="mt-2 text-sm text-fg-muted">
          <strong className="text-fg">47 flags</strong> · <strong className="text-cyan">12 active rollouts</strong> ·
          <strong className="text-amber"> 4 stale</strong> (90d)
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⌘ Templates</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New flag</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Total flags", v: "47", delta: "32 boolean · 15 multivariate", spark: "M0,18 L20,17 L40,16 L60,15 L80,14" },
    { lbl: "Active rollouts", v: "12", delta: "ramping or partial", color: "cyan" as const, spark: "M0,20 L20,18 L40,16 L60,14 L80,12" },
    { lbl: "Evaluations · 24h", v: "412", unit: "M", delta: "↑ 14% vs prev", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Stale flags", v: "4", delta: "90d no evals · review", color: "amber" as const, spark: "M0,17 L20,17 L40,17 L60,17 L80,17" },
    { lbl: "New this week", v: "3", delta: "policy-ai · realtime · zstd", spark: "M0,18 L20,18 L40,16 L60,14 L80,12" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "cyan" ? "var(--color-cyan)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["All", "47", true], ["Active", "39"], ["Paused", "4"], ["Archived", "4"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search flag key · name · owner
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Tag · frontend</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Tag · backend</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Type</a>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">workspace · chronark</span>
    </div>
  );
}

type Flag = {
  key: string;
  name: string;
  type: "boolean" | "string" | "json" | "multivariate" | "number";
  default: string;
  rollout: string;
  rolloutPct: number;
  evals: string;
  spark: string;
  last: string;
  owner: string;
  status: "active" | "paused" | "archived" | "draft";
  cohort?: string;
  expanded?: boolean;
  highlight?: "cyan" | "amber" | "dim";
};

const FLAGS: Flag[] = [
  { key: "policy_ai_enabled", name: "Policy AI suggestions", type: "boolean", default: "false", rollout: "100% on", rolloutPct: 100, evals: "8.2M", spark: "M0,16 L10,14 L20,12 L30,10 L40,8 L50,6 L60,5 L70,4 L80,3", last: "now", owner: "chronark", status: "active", cohort: "workspace=chronark", highlight: "cyan" },
  { key: "new_onboarding_v2", name: "Multi-step onboarding wizard", type: "multivariate", default: "control", rollout: "33 / 33 / 34", rolloutPct: 100, evals: "412k", spark: "M0,18 L20,16 L40,14 L60,11 L80,8", last: "now", owner: "chronark", status: "active", expanded: true, highlight: "cyan" },
  { key: "realtime_log_drains", name: "Realtime log drains", type: "boolean", default: "false", rollout: "50% (cohort:enterprise)", rolloutPct: 50, evals: "1.2M", spark: "M0,18 L20,17 L40,14 L60,12 L80,10", last: "1m", owner: "chronark", status: "active", cohort: "plan=enterprise", highlight: "cyan" },
  { key: "ratelimit_strategy", name: "Ratelimit strategy", type: "string", default: "sliding", rollout: "sliding / fixed / token", rolloutPct: 100, evals: "318M", spark: "M0,16 L20,15 L40,16 L60,15 L80,15", last: "now", owner: "chronark", status: "active" },
  { key: "audit_retention_days", name: "Audit retention (days)", type: "number", default: "90", rollout: "365 if plan=enterprise", rolloutPct: 100, evals: "84k", spark: "M0,17 L20,17 L40,17 L60,16 L80,16", last: "8m", owner: "chronark", status: "active" },
  { key: "gateway_decision_cache", name: "Cache gateway decisions", type: "boolean", default: "false", rollout: "paused at 25%", rolloutPct: 25, evals: "412k", spark: "M0,18 L20,17 L40,18 L60,17 L80,18", last: "2d", owner: "chronark", status: "paused", highlight: "amber" },
  { key: "dashboard_dark_mode_default", name: "Dark mode by default", type: "boolean", default: "true", rollout: "archived", rolloutPct: 100, evals: "—", spark: "M0,17 L80,17", last: "3mo", owner: "chronark", status: "archived", highlight: "dim" },
  { key: "kv_compression_zstd", name: "KV value compression (zstd)", type: "boolean", default: "false", rollout: "internal-only cohort", rolloutPct: 5, evals: "12k", spark: "M0,18 L20,17 L40,16 L60,15 L80,14", last: "1h", owner: "chronark", status: "active", cohort: "team=internal", highlight: "cyan" },
  { key: "webhook_signature_v2", name: "Webhook signature v2", type: "boolean", default: "false", rollout: "25% rollout · cohort by hash", rolloutPct: 25, evals: "84k", spark: "M0,18 L20,17 L40,15 L60,13 L80,11", last: "12m", owner: "chronark", status: "active", cohort: "hash%4==0", highlight: "cyan" },
  { key: "billing_v2_invoices", name: "Invoice generator v2", type: "boolean", default: "false", rollout: "10% gradual", rolloutPct: 10, evals: "412", spark: "M0,18 L20,17 L40,17 L60,16 L80,15", last: "1d", owner: "chronark", status: "active", cohort: "rand", highlight: "cyan" },
  { key: "search_synonyms", name: "Search synonyms map", type: "json", default: "{}", rollout: "100% on", rolloutPct: 100, evals: "1.8M", spark: "M0,16 L20,15 L40,14 L60,13 L80,12", last: "now", owner: "chronark", status: "active" },
  { key: "experiment_assignment_v2", name: "Sticky bucket assignment", type: "boolean", default: "false", rollout: "shadow", rolloutPct: 0, evals: "0", spark: "M0,18 L80,18", last: "—", owner: "chronark", status: "draft" },
  { key: "deploys_canary_default", name: "Canary deploys by default", type: "boolean", default: "false", rollout: "100% on", rolloutPct: 100, evals: "1.2k", spark: "M0,17 L80,17", last: "8h", owner: "chronark", status: "active" },
  { key: "topology_3d_view", name: "Topology 3D view", type: "boolean", default: "false", rollout: "0% · paused", rolloutPct: 0, evals: "—", spark: "M0,17 L80,17", last: "61d", owner: "chronark", status: "paused", highlight: "amber" },
  { key: "advisor_auto_remediation", name: "Advisor auto-remediation", type: "string", default: "off", rollout: "suggest / apply / off", rolloutPct: 80, evals: "8.2k", spark: "M0,18 L20,16 L40,15 L60,13 L80,11", last: "2h", owner: "chronark", status: "active", highlight: "cyan" },
  { key: "legacy_session_token", name: "Legacy session token", type: "boolean", default: "true", rollout: "—", rolloutPct: 100, evals: "—", spark: "M0,17 L80,17", last: "120d", owner: "chronark", status: "active", highlight: "dim" },
];

function FlagsTable() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[40px_240px_180px_110px_1fr_64px_70px_60px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span><input type="checkbox" className="size-3.5 rounded border-line-strong" /></span>
        <span>flag key</span>
        <span>name</span>
        <span>type</span>
        <span>rollout</span>
        <span className="text-right">evals</span>
        <span className="text-right">trend</span>
        <span className="text-right">last</span>
        <span className="text-right">status</span>
      </div>
      {FLAGS.map((f) => <FlagRow key={f.key} f={f} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">16</strong> of 47 flags</span>
        <div className="flex gap-1">
          {["←", "1", "2", "3", "→"].map((p, i) => (
            <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

function FlagRow({ f }: { f: Flag }) {
  const dim = f.status === "archived" || f.highlight === "dim";
  const statusCls =
    f.status === "active" ? (f.highlight === "cyan" ? "text-cyan" : "text-fg-muted") :
    f.status === "paused" ? "text-amber" :
    f.status === "archived" ? "text-fg-dim" : "text-fg-dim";
  const dotCls =
    f.status === "active" ? (f.highlight === "cyan" ? "bg-cyan" : "bg-fg-muted") :
    f.status === "paused" ? "bg-amber" :
    f.status === "archived" ? "bg-fg-dim" : "bg-fg-dim";
  const sparkColor =
    f.status === "paused" ? "var(--color-amber)" :
    f.highlight === "cyan" ? "var(--color-cyan)" :
    f.status === "archived" ? "var(--color-fg-dim)" : "var(--color-fg-dim)";
  const isExpandedAnchor = f.expanded;
  return (
    <div className={`grid grid-cols-[40px_240px_180px_110px_1fr_64px_70px_60px_80px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${isExpandedAnchor ? "bg-cyan/[0.03]" : ""} ${dim ? "opacity-70" : ""}`}>
      <input type="checkbox" className="size-3.5 rounded border-line-strong" />
      <span className="truncate font-mono text-[11px] text-fg">{f.key}</span>
      <span className="truncate text-fg-muted">{f.name}</span>
      <span className="font-mono text-[10px] text-fg-dim">{f.type}</span>
      <div className="min-w-0">
        <div className="mb-1 flex items-center gap-2 truncate">
          <span className="truncate font-mono text-[10px] text-fg-muted">{f.rollout}</span>
          {f.cohort && <span className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[9px] text-fg-dim">{f.cohort}</span>}
        </div>
        <div className="h-1 overflow-hidden rounded bg-surface-2">
          <span className={`block h-full ${f.status === "paused" ? "bg-amber" : f.highlight === "cyan" ? "bg-cyan" : "bg-fg-muted"}`} style={{ width: `${f.rolloutPct}%` }} />
        </div>
      </div>
      <span className="mono-num text-right text-[11px] text-fg">{f.evals}</span>
      <svg className="ml-auto h-4 w-12" viewBox="0 0 80 22">
        <path d={f.spark} fill="none" stroke={sparkColor} strokeWidth="1.2" />
      </svg>
      <span className="mono-num text-right text-[10px] text-fg-dim">{f.last}</span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1 rounded-full ${dotCls}`} />
        {f.status}
      </span>
    </div>
  );
}

function ExpandedFlag() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
          <span className="font-mono text-[12px] font-medium">new_onboarding_v2</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">multivariate</span>
          <span className="font-mono text-[10px] text-fg-dim">Multi-step onboarding wizard</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Diff</button>
          <button className="rounded border border-amber/30 bg-amber/[0.06] px-2.5 py-1 text-[11px] text-amber hover:bg-amber/10">⏸ Pause</button>
          <button className="rounded border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas hover:bg-fg/90">Save</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_360px]">
        <div className="bg-surface">
          <TargetingRules />
          <Variants />
          <RolloutSchedule />
          <LiveEvaluations />
        </div>
        <aside className="flex flex-col gap-px bg-line">
          <ConversionImpact />
          <Diagnostics />
          <AuditTrail />
        </aside>
      </div>
    </section>
  );
}

function TargetingRules() {
  const rules = [
    { i: 1, when: "user.plan = 'enterprise' AND user.region = 'us-east'", then: "variant_b", color: "cyan" as const, hits: "12k" },
    { i: 2, when: "user.cohort = 'beta'", then: "variant_a", color: "cyan" as const, hits: "4.2k" },
    { i: 3, when: "user.created_at < 2026-01-01", then: "control", color: "muted" as const, hits: "84k" },
    { i: 4, when: "default", then: "33 / 33 / 34 split", color: "muted" as const, hits: "312k" },
  ];
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Targeting rules</h4>
          <div className="font-mono text-[10px] text-fg-dim">evaluated top-down · drag to reorder</div>
        </div>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">+ rule</button>
      </div>
      <div className="space-y-1.5">
        {rules.map((r) => (
          <div key={r.i} className={`flex items-center gap-2 rounded border px-2.5 py-2 font-mono text-[11px] ${r.color === "cyan" ? "border-cyan/30 bg-cyan/[0.04]" : "border-line bg-surface-2/40"}`}>
            <span className="font-mono text-[10px] text-fg-dim">⋮⋮</span>
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-muted">#{r.i}</span>
            <span className="text-fg-muted">when</span>
            <span className="text-fg">{r.when}</span>
            <span className="text-fg-dim">→</span>
            <span className={r.color === "cyan" ? "text-cyan" : "text-amber"}>{r.then}</span>
            <span className="ml-auto text-fg-dim">{r.hits}/24h</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Variants() {
  const v = [
    { name: "control", pct: 33, color: "muted" as const, evals: "136k", conv: "12.4%" },
    { name: "variantA", pct: 33, color: "muted" as const, evals: "136k", conv: "13.1%" },
    { name: "variantB", pct: 34, color: "cyan" as const, evals: "140k", conv: "16.8%", winning: true },
  ];
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Variants</h4>
          <div className="font-mono text-[10px] text-fg-dim">drag sliders · totals 100%</div>
        </div>
        <span className="font-mono text-[10px] text-fg-muted">primary metric · activation_rate</span>
      </div>
      <div className="mb-3 flex h-2.5 overflow-hidden rounded bg-surface-2">
        <span className="block bg-fg-muted" style={{ width: "33%" }} />
        <span className="block bg-fg-dim" style={{ width: "33%" }} />
        <span className="block bg-cyan" style={{ width: "34%" }} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {v.map((x) => (
          <div key={x.name} className={`rounded border px-3 py-2 ${x.color === "cyan" ? "border-cyan/30 bg-cyan/[0.04]" : "border-line bg-surface-2/40"}`}>
            <div className="flex items-center justify-between">
              <span className={`font-mono text-[11px] ${x.color === "cyan" ? "text-cyan" : "text-fg"}`}>{x.name}</span>
              {x.winning && <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">leading</span>}
            </div>
            <div className="mt-1 mono-num text-lg font-semibold">{x.pct}<span className="text-[11px] text-fg-muted">%</span></div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{x.evals} evals · conv <span className="text-fg">{x.conv}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RolloutSchedule() {
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Rollout schedule</h4>
          <div className="font-mono text-[10px] text-fg-dim">current ramp · scheduled changes</div>
        </div>
      </div>
      <div className="relative h-9 overflow-hidden rounded border border-line bg-surface-2">
        {[0, 25, 50, 75, 100].map((p) => (
          <span key={p} style={{ left: `${p}%` }} className="absolute top-0 bottom-0 w-px bg-line" />
        ))}
        <span className="absolute top-0 bottom-0 left-0 bg-cyan/[0.08]" style={{ width: "100%" }} />
        <span className="absolute top-0 bottom-0 left-[33%] flex items-center pl-2 font-mono text-[10px] text-cyan">
          <span className="size-1.5 rounded-full bg-cyan" />
          <span className="ml-1.5">now · 100%</span>
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded border border-line bg-surface-2 px-2.5 py-1.5">
          <div className="text-fg-dim">launched</div>
          <div className="text-fg">Apr 12, 2026</div>
        </div>
        <div className="rounded border border-line bg-surface-2 px-2.5 py-1.5">
          <div className="text-fg-dim">current</div>
          <div className="text-cyan">100% · 33/33/34</div>
        </div>
        <div className="rounded border border-amber/30 bg-amber/[0.04] px-2.5 py-1.5">
          <div className="text-fg-dim">scheduled</div>
          <div className="text-amber">Promote variantB · May 7</div>
        </div>
      </div>
    </div>
  );
}

function LiveEvaluations() {
  // 3 series over 24 buckets
  const control = [200, 218, 232, 248, 262, 280, 290, 296, 310, 318, 326, 332, 338, 342, 346, 348, 352, 354, 358, 360, 358, 354, 348, 342];
  const variantA = [198, 214, 228, 244, 260, 276, 286, 294, 308, 316, 324, 330, 336, 340, 344, 346, 350, 352, 356, 358, 356, 352, 346, 340];
  const variantB = [202, 222, 238, 256, 272, 290, 302, 312, 326, 336, 344, 352, 360, 366, 372, 376, 382, 386, 392, 396, 394, 390, 384, 378];
  const max = 400;
  const w = 600, h = 140;
  const path = (vals: number[]) => vals.map((v, i) => `${(i / (vals.length - 1)) * w},${h - (v / max) * h * 0.92 - 4}`).join(" L");
  return (
    <div className="px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Live evaluations</h4>
          <div className="font-mono text-[10px] text-fg-dim">last 24h · evals per minute · per variant</div>
        </div>
        <div className="flex gap-2 font-mono text-[10px]">
          <span className="flex items-center gap-1.5 text-fg-muted"><span className="block h-px w-3 bg-fg-muted" />control</span>
          <span className="flex items-center gap-1.5 text-fg-muted"><span className="block h-px w-3 bg-fg-dim" />variantA</span>
          <span className="flex items-center gap-1.5 text-cyan"><span className="block h-px w-3 bg-cyan" />variantB</span>
        </div>
      </div>
      <svg className="h-[140px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
        <path d={`M${path(control)}`} fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.4" />
        <path d={`M${path(variantA)}`} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" strokeDasharray="2 2" />
        <path d={`M${path(variantB)}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" />
      </svg>
    </div>
  );
}

function ConversionImpact() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Conversion impact</h4>
      <div className="rounded border border-cyan/30 bg-cyan/[0.04] px-3 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="size-1.5 rounded-full bg-cyan" />
          <span className="text-cyan">+18.2% lift</span>
          <span className="text-fg-dim">·</span>
          <span className="text-fg-muted">p&lt;0.01</span>
        </div>
        <div className="mt-1 text-[11px] text-fg-muted">Linked experiment · checkout-v2 winner</div>
        <Link to="/app/experiments" className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-cyan hover:underline">view experiment →</Link>
      </div>
    </div>
  );
}

function Diagnostics() {
  const rows = [
    { user: "u_4mKfJa", plan: "enterprise", v: "variantB", t: "1s ago" },
    { user: "u_2pLwSm", plan: "pro", v: "variantA", t: "1s ago" },
    { user: "u_5xVnPl", plan: "free", v: "control", t: "2s ago" },
    { user: "u_8tBxKn", plan: "enterprise", v: "variantB", t: "2s ago" },
    { user: "u_6qZf3t", plan: "pro", v: "variantB", t: "3s ago" },
    { user: "u_9pLrKn", plan: "free", v: "variantA", t: "3s ago" },
    { user: "u_1jHsKn", plan: "pro", v: "control", t: "4s ago" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Recent evaluations</h4>
      <div className="grid grid-cols-[1fr_60px_60px_40px] gap-2 border-b border-line pb-1 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>user</span>
        <span>plan</span>
        <span>variant</span>
        <span className="text-right">ago</span>
      </div>
      <div className="flex flex-col">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[1fr_60px_60px_40px] items-center gap-2 border-t border-line py-1 font-mono text-[10px] first:border-t-0">
            <span className="truncate text-fg">{r.user}</span>
            <span className="text-fg-dim">{r.plan}</span>
            <span className={r.v === "variantB" ? "text-cyan" : "text-fg-muted"}>{r.v}</span>
            <span className="text-right text-fg-dim">{r.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AuditTrail() {
  const events = [
    { who: "chronark", what: "increased rollout to 100%", when: "1d ago", color: "cyan" as const },
    { who: "chronark", what: "added rule · plan=enterprise → variantB", when: "3d ago" },
    { who: "chronark", what: "split changed 25/25/50 → 33/33/34", when: "5d ago" },
    { who: "chronark", what: "moved to ramp", when: "8d ago" },
    { who: "chronark", what: "created flag", when: "12d ago" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Audit trail</h4>
      <div className="flex flex-col gap-2 font-mono text-[10px]">
        {events.map((e, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className={`mt-1 size-1 shrink-0 rounded-full ${e.color === "cyan" ? "bg-cyan" : "bg-fg-muted"}`} />
            <div className="min-w-0 flex-1">
              <div className="text-fg-muted"><span className="text-fg">{e.who}</span> {e.what}</div>
              <div className="text-fg-dim">{e.when}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StaleFlagsCallout() {
  const stale = [
    { key: "dashboard_dark_mode_default", lastEval: "120d ago", owner: "chronark", state: "archived" },
    { key: "legacy_session_token", lastEval: "120d ago", owner: "chronark", state: "active" },
    { key: "topology_3d_view", lastEval: "61d ago", owner: "chronark", state: "paused" },
    { key: "old_signup_flow", lastEval: "180d ago", owner: "chronark", state: "active" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-amber/30 bg-amber/[0.03]">
      <div className="flex items-center justify-between border-b border-amber/20 px-5 py-3.5">
        <div>
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-amber" />
            <h3 className="text-[13px] font-medium text-amber">Stale flags</h3>
          </div>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 flags with no evaluations in 90 days</div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Bulk archive</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-2.5 py-1 text-[11px] text-amber hover:bg-amber/10">Notify owners</button>
        </div>
      </div>
      <div className="grid grid-cols-[24px_1fr_120px_80px_70px] gap-3 border-b border-amber/15 bg-amber/[0.02] px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span><input type="checkbox" className="size-3.5" /></span>
        <span>flag</span>
        <span>last eval</span>
        <span>owner</span>
        <span className="text-right">state</span>
      </div>
      {stale.map((s) => (
        <div key={s.key} className="grid grid-cols-[24px_1fr_120px_80px_70px] items-center gap-3 border-t border-amber/15 px-4 py-2 font-mono text-[11px]">
          <input type="checkbox" className="size-3.5" />
          <span className="truncate text-fg">{s.key}</span>
          <span className="text-fg-dim">{s.lastEval}</span>
          <span className="text-fg-muted">{s.owner}</span>
          <span className="text-right text-fg-dim">{s.state}</span>
        </div>
      ))}
    </section>
  );
}
