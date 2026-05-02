import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/tags")({
  component: TagsPage,
});

function TagsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <TagPolicy />
      <TagKeysTable />
      <SelectedTag />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <AutoTaggingRules />
        <TagExplorer />
      </div>
      <BulkTagEditor />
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
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Tags</h1>
        <p className="mt-2 text-sm text-fg-muted">
          Tag and group resources for cost-attribution and ownership ·{" "}
          <strong className="text-fg">47 tag-keys</strong> ·{" "}
          <strong className="text-fg">412 unique values</strong> ·{" "}
          <strong className="text-fg">84% resources tagged</strong>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link to="/app/cost" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Cost view</Link>
        <Link to="/app/explorer" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Resource explorer</Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New tag-key</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k: Array<{ lbl: string; v: string; unit?: string; delta: string; color?: "amber" | "red" | "green"; spark: string }> = [
    { lbl: "Tag-keys", v: "47", delta: "4 required · 43 optional", spark: "M0,18 L20,17 L40,16 L60,15 L80,14" },
    { lbl: "Unique values", v: "412", delta: "across all keys", spark: "M0,18 L20,17 L40,15 L60,13 L80,11" },
    { lbl: "Resources tagged", v: "84", unit: "%", delta: "of 2,562 total", color: "green", spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Untagged", v: "412", delta: "missing required tags", color: "amber", spark: "M0,12 L20,13 L40,14 L60,15 L80,16" },
    { lbl: "Policy violations", v: "12", delta: "↑ 4 vs 7d", color: "red", spark: "M0,18 L20,17 L40,15 L60,12 L80,9" },
    { lbl: "Cost-attributable", v: "98", unit: "%", delta: "$483 of $493 MTD", color: "green", spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : x.color === "green" ? "text-green" : "text-fg"}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[10px] ${x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-6 w-16" viewBox="0 0 80 22">
            <path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "red" ? "var(--color-red)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"} strokeWidth="1.4" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   TAG POLICY
   ========================================================================= */

function TagPolicy() {
  const required = [
    { key: "team", desc: "Owner team", violations: 4, total: 2562, sev: "amber" },
    { key: "environment", desc: "production · staging · dev", violations: 12, total: 2562, sev: "amber" },
    { key: "cost-center", desc: "Charge-back code", violations: 47, total: 2562, sev: "red" },
    { key: "data-classification", desc: "public · internal · confidential · pii", violations: 84, total: 2562, sev: "red" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-purple/30 bg-purple/[0.03]">
      <div className="flex items-center justify-between border-b border-purple/20 bg-purple/[0.04] px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium text-fg">Tag policy · required tags</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 keys are mandatory on every resource · 147 violations across the workspace</div>
        </div>
        <button className="rounded-md border border-purple/40 bg-purple/[0.1] px-3 py-1.5 text-[11px] font-semibold text-purple hover:bg-purple/[0.18]">Run auto-tag wizard</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-4">
        {required.map((r) => (
          <div key={r.key} className="bg-surface px-5 py-4">
            <div className="flex items-baseline justify-between">
              <code className="font-mono text-[12px] font-medium text-fg">{r.key}</code>
              <span className={`font-mono text-[10px] uppercase tracking-wider ${r.sev === "red" ? "text-red" : "text-amber"}`}>{r.violations} violations</span>
            </div>
            <div className="mt-1 text-[11px] text-fg-muted">{r.desc}</div>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                <span className={`block h-full ${r.sev === "red" ? "bg-red" : "bg-amber"}`} style={{ width: `${(r.violations / r.total) * 100 * 12}%` }} />
              </span>
              <span className="font-mono text-[10px] mono-num text-fg-dim">{r.total - r.violations}/{r.total}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   TAG-KEYS TABLE
   ========================================================================= */

type TagKey = {
  key: string;
  values: number;
  resources: number;
  topValues: string[];
  enforcement: "Required" | "Optional" | "Forbidden";
  violations: number;
  selected?: boolean;
};

const TAG_KEYS: TagKey[] = [
  { key: "team", values: 8, resources: 2418, topValues: ["engineering", "dev-rel", "security", "growth", "exec", "support"], enforcement: "Required", violations: 4, selected: true },
  { key: "environment", values: 4, resources: 2550, topValues: ["production", "staging", "dev", "preview"], enforcement: "Required", violations: 12 },
  { key: "cost-center", values: 12, resources: 2515, topValues: ["cc-eng", "cc-grw", "cc-sec", "cc-sup", "cc-exec", "cc-rnd"], enforcement: "Required", violations: 47 },
  { key: "service", values: 47, resources: 2562, topValues: ["auth-api", "gateway", "web", "workers", "vault", "dispatcher"], enforcement: "Optional", violations: 0 },
  { key: "tier", values: 4, resources: 2412, topValues: ["t0", "t1", "t2", "exp"], enforcement: "Optional", violations: 0 },
  { key: "customer", values: 184, resources: 482, topValues: ["fireworks-ai", "midday", "cal-com", "dub", "papermark", "raycast"], enforcement: "Optional", violations: 0 },
  { key: "compliance-scope", values: 6, resources: 412, topValues: ["soc2", "hipaa", "gdpr", "pci-dss", "iso27001", "out-of-scope"], enforcement: "Optional", violations: 0 },
  { key: "pii", values: 2, resources: 1284, topValues: ["true", "false"], enforcement: "Required", violations: 0 },
  { key: "personal-data", values: 4, resources: 1247, topValues: ["none", "indirect", "direct", "sensitive"], enforcement: "Optional", violations: 0 },
  { key: "criticality", values: 4, resources: 2562, topValues: ["critical", "high", "med", "low"], enforcement: "Optional", violations: 0 },
  { key: "region-pin", values: 12, resources: 482, topValues: ["iad1", "lhr1", "bom1", "gru1", "any"], enforcement: "Optional", violations: 0 },
  { key: "decom-by", values: 18, resources: 47, topValues: ["2026-06-30", "2026-09-15", "2027-01"], enforcement: "Optional", violations: 0 },
  { key: "temporary", values: 2, resources: 28, topValues: ["true", "false"], enforcement: "Optional", violations: 0 },
  { key: "feature", values: 84, resources: 184, topValues: ["billing", "analytics", "ratelimits", "audit", "kv", "edge"], enforcement: "Optional", violations: 0 },
  { key: "experiment", values: 12, resources: 14, topValues: ["exp_001", "exp_002", "exp_003"], enforcement: "Optional", violations: 0 },
  { key: "auto-managed", values: 2, resources: 2184, topValues: ["true", "false"], enforcement: "Optional", violations: 0 },
];

function TagKeysTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Tag-keys</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">16 of 47 shown · sorted by resource coverage</div>
        </div>
        <div className="flex gap-2">
          <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">Filter</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">Export</button>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_60px_70px_1.4fr_90px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>key</span>
        <span className="text-right">values</span>
        <span className="text-right">resources</span>
        <span>top values</span>
        <span>enforcement</span>
        <span className="text-right">violations</span>
      </div>
      {TAG_KEYS.map((t) => <TagKeyRow key={t.key} t={t} />)}
    </section>
  );
}

function TagKeyRow({ t }: { t: TagKey }) {
  const enfCls =
    t.enforcement === "Required" ? "text-purple" :
    t.enforcement === "Forbidden" ? "text-red" : "text-fg-muted";
  return (
    <div className={`grid grid-cols-[1fr_60px_70px_1.4fr_90px_70px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2 ${t.selected ? "bg-cyan/[0.04]" : ""}`}>
      <span className="font-mono text-[12px] text-fg flex items-center gap-1.5">
        {t.selected && <span className="size-1 rounded-full bg-cyan" />}
        {t.key}
      </span>
      <span className="mono-num text-right text-fg-muted">{t.values}</span>
      <span className="mono-num text-right text-fg">{t.resources.toLocaleString()}</span>
      <div className="flex flex-wrap gap-1 overflow-hidden">
        {t.topValues.slice(0, 6).map((v) => (
          <span key={v} className="rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{v}</span>
        ))}
      </div>
      <span className={`font-mono text-[11px] ${enfCls}`}>{t.enforcement}</span>
      <span className={`mono-num text-right text-[11px] ${t.violations > 0 ? "text-amber" : "text-fg-dim"}`}>{t.violations || "—"}</span>
    </div>
  );
}

/* =========================================================================
   SELECTED TAG · team
   ========================================================================= */

function SelectedTag() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-cyan/[0.04] px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">
            Selected · <code className="font-mono text-cyan">team</code>
          </h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Required · 8 distinct values · 2,418 of 2,562 resources tagged · 4 in violation</div>
        </div>
        <div className="flex gap-2">
          <Link to="/app/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">audit log →</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-2">
        <TeamDistribution />
        <CostAttribution />
      </div>

      <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-[1.4fr_1fr]">
        <UntaggedResources />
        <TagHistory />
      </div>
    </section>
  );
}

function TeamDistribution() {
  const teams = [
    { name: "engineering", count: 1842, color: "var(--color-cyan)" },
    { name: "dev-rel", count: 412, color: "var(--color-fg)" },
    { name: "security", count: 84, color: "var(--color-amber)" },
    { name: "growth", count: 47, color: "var(--color-green)" },
    { name: "support", count: 28, color: "var(--color-purple)" },
    { name: "exec", count: 5, color: "var(--color-fg-muted)" },
  ];
  const total = teams.reduce((s, t) => s + t.count, 0);
  let cum = 0;
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-medium">Distribution by team</h4>
        <span className="font-mono text-[11px] text-fg-muted">{total.toLocaleString()} resources tagged</span>
      </div>
      <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-surface-2">
        {teams.map((t) => {
          cum += t.count;
          return <div key={t.name} style={{ width: `${(t.count / total) * 100}%`, background: t.color }} />;
        })}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
        {teams.map((t) => (
          <div key={t.name} className="grid grid-cols-[10px_1fr_60px] items-center gap-2 text-xs">
            <span className="size-2 rounded-sm" style={{ background: t.color }} />
            <code className="truncate font-mono text-[11px] text-fg">{t.name}</code>
            <span className="mono-num text-right font-mono text-[11px] text-fg-muted">{t.count.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CostAttribution() {
  const teams = [
    { name: "engineering", cost: 4218, share: 100, top: "auth-api · gateway" },
    { name: "dev-rel", cost: 412, share: 10, top: "docs · blog · community" },
    { name: "security", cost: 184, share: 4, top: "vault · audit pipeline" },
    { name: "growth", cost: 84, share: 2, top: "marketing · ab-testing" },
    { name: "support", cost: 47, share: 1, top: "ticket-router · ai-triage" },
    { name: "exec", cost: 12, share: 0.3, top: "internal-dashboards" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-medium">Cost-attribution · per-team MTD</h4>
        <Link to="/app/cost" className="font-mono text-[11px] text-fg-muted hover:text-fg">cost explorer →</Link>
      </div>
      <div className="space-y-2">
        {teams.map((t) => (
          <div key={t.name} className="grid grid-cols-[1fr_120px_60px] items-center gap-3">
            <div className="min-w-0">
              <code className="font-mono text-[11px] text-fg">{t.name}</code>
              <div className="truncate font-mono text-[10px] text-fg-dim">{t.top}</div>
            </div>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-cyan" style={{ width: `${t.share}%` }} />
            </span>
            <span className="mono-num text-right font-mono text-[11px] text-fg">${t.cost.toLocaleString()}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 border-t border-line pt-2.5 flex items-center justify-between font-mono text-[10px] text-fg-muted">
        <span>total attributable</span><span className="text-fg mono-num">$4,957</span>
      </div>
    </div>
  );
}

function UntaggedResources() {
  const rows = [
    { type: "API", name: "legacy-checkout-api", owner: "?? · last-edited @perkinsjr" },
    { type: "Bucket", name: "ops-archive-2024", owner: "?? · 18mo idle" },
    { type: "Worker", name: "fn_3kxLp8nMvR", owner: "engineering (best guess)" },
    { type: "Database", name: "scratch-pg-001", owner: "?? · used by ci" },
    { type: "Key", name: "k_internal_lambda", owner: "?? · system-issued" },
    { type: "KV", name: "feature-flags-old", owner: "engineering · @ogzhanolguncu" },
    { type: "Webhook", name: "wh_legacy_stripe", owner: "growth · @chronark" },
    { type: "Stream", name: "events-raw-2025q1", owner: "?? · cold storage" },
    { type: "Drain", name: "log-drain-stage", owner: "engineering · @perkinsjr" },
    { type: "Function", name: "fn_geo_resolve", owner: "?? · edge-deployed" },
    { type: "Domain", name: "preview-staging.unkey.dev", owner: "?? · 3 services" },
    { type: "Schedule", name: "cron_billing_eod", owner: "engineering" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-medium">Untagged · missing <code className="font-mono text-amber">team</code></h4>
        <span className="font-mono text-[11px] text-amber">12 resources</span>
      </div>
      <div className="grid grid-cols-[80px_1fr_1fr_70px] gap-2 border-b border-line py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>type</span><span>name</span><span>owner-best-guess</span><span className="text-right">action</span>
      </div>
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-[80px_1fr_1fr_70px] items-center gap-2 border-t border-line py-1.5 text-[11px] hover:bg-surface-2 first:border-t-0">
          <span className="font-mono text-[10px] text-fg-muted">{r.type}</span>
          <span className="truncate font-mono text-fg">{r.name}</span>
          <span className="truncate text-fg-muted">{r.owner}</span>
          <button className="rounded border border-cyan/40 bg-cyan/[0.06] px-1.5 py-0.5 text-right font-mono text-[10px] text-cyan hover:bg-cyan/[0.12]">+ tag</button>
        </div>
      ))}
    </div>
  );
}

function TagHistory() {
  const events = [
    { ts: "10:42:18", who: "chronark", act: "set", target: "team=engineering on auth-api" },
    { ts: "10:14:02", who: "iac-bot", act: "auto-tagged", target: "47 resources via terraform" },
    { ts: "09:48:12", who: "perkinsjr", act: "removed", target: "experiment=exp_002 (closed)" },
    { ts: "08:22:41", who: "chronark", act: "renamed key", target: "owner → team (147 resources updated)" },
    { ts: "yesterday", who: "ogzhanolguncu", act: "added value", target: "team=support" },
    { ts: "yesterday", who: "iac-bot", act: "auto-tagged", target: "12 customer resources" },
    { ts: "2d ago", who: "chronark", act: "set required", target: "data-classification" },
    { ts: "5d ago", who: "system", act: "policy violation", target: "scratch-pg-001 missing team" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-medium">Tag history</h4>
        <Link to="/app/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">audit log →</Link>
      </div>
      {events.map((e, i) => (
        <div key={i} className="grid grid-cols-[68px_1fr] gap-3 border-t border-line py-1.5 text-[11px] first:border-t-0">
          <span className="font-mono text-[10px] text-fg-dim mono-num pt-0.5">{e.ts}</span>
          <div className="min-w-0">
            <span className="font-medium text-fg">{e.who}</span>{" "}
            <span className="text-fg-muted">{e.act}</span>{" "}
            <span className="truncate font-mono text-[11px] text-fg-muted">{e.target}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   AUTO-TAGGING RULES
   ========================================================================= */

function AutoTaggingRules() {
  const rules = [
    { id: "rule_01", trigger: "environment matches /^prod/", action: "set environment=production", scope: "all", hits: 1842, color: "green" },
    { id: "rule_02", trigger: "resource provisioned via Terraform", action: "set auto-managed=true", scope: "all", hits: 2184, color: "green" },
    { id: "rule_03", trigger: "resource scoped to customer", action: "set customer={tenant_id}", scope: "auth-api", hits: 482, color: "cyan" },
    { id: "rule_04", trigger: "PII detected via classifier", action: "set pii=true · alert security", scope: "databases · kv", hits: 1284, color: "amber" },
    { id: "rule_05", trigger: "owner derived from CODEOWNERS", action: "set team={team}", scope: "services · workers", hits: 412, color: "cyan" },
    { id: "rule_06", trigger: "name matches /^scratch-|temp-/", action: "set temporary=true · decom-by=+30d", scope: "all", hits: 28, color: "fg-muted" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Auto-tagging rules</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 rules · evaluated continuously · 6,232 auto-tag actions / 24h</div>
        </div>
        <button className="rounded border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">+ rule</button>
      </div>
      {rules.map((r) => (
        <div key={r.id} className="border-t border-line px-5 py-3 hover:bg-surface-2">
          <div className="flex items-center gap-2">
            <span className={`size-1.5 rounded-full bg-${r.color}`} />
            <span className="font-mono text-[10px] text-fg-dim">{r.id}</span>
            <span className="ml-auto mono-num font-mono text-[11px] text-fg">{r.hits.toLocaleString()}</span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">tagged · 7d</span>
          </div>
          <div className="mt-1.5 grid grid-cols-1 gap-1 font-mono text-[10px] md:grid-cols-[24px_1fr]">
            <span className="text-fg-dim">if</span>
            <span className="text-fg-muted">{r.trigger}</span>
            <span className="text-fg-dim">→</span>
            <span className="text-fg">{r.action}</span>
            <span className="text-fg-dim">scope</span>
            <span className="text-fg-muted">{r.scope}</span>
          </div>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        Rules edit live. Test mode runs 24h before applying.
      </div>
    </div>
  );
}

/* =========================================================================
   TAG EXPLORER
   ========================================================================= */

function TagExplorer() {
  const examples = [
    { q: "team=engineering AND environment=production", count: 412, link: "/app/explorer" },
    { q: "customer=fireworks-ai", count: 28, link: "/app/customer" },
    { q: "pii=true AND data-classification=confidential", count: 184, link: "/app/identity" },
    { q: "temporary=true AND decom-by<2026-06-30", count: 14, link: "/app/audit" },
    { q: "criticality=critical AND -team", count: 4, link: "/app/explorer" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Tag explorer</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Search resources by tag-pair expressions</div>
      </div>
      <div className="px-5 py-4">
        <div className="flex items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-3 py-2 font-mono text-[11px]">
          <span className="text-fg-dim">$</span>
          <input
            type="text"
            defaultValue="team=engineering AND environment=production"
            className="flex-1 bg-transparent text-fg outline-none"
            readOnly
          />
          <span className="rounded bg-surface px-1.5 py-px font-mono text-[10px] text-cyan">412</span>
        </div>
        <div className="mt-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Examples</div>
        <div className="mt-2 space-y-1.5">
          {examples.map((e, i) => (
            <Link key={i} to={e.link} className="flex items-center justify-between border-t border-line py-1.5 text-xs first:border-t-0 hover:bg-surface-2">
              <code className="truncate font-mono text-[11px] text-fg-muted">{e.q}</code>
              <span className="ml-2 mono-num font-mono text-[11px] text-fg">{e.count}</span>
            </Link>
          ))}
        </div>
        <Link to="/app/explorer" className="mt-3 inline-flex w-full items-center justify-center rounded border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[11px] hover:bg-surface-2">Open in resource explorer →</Link>
      </div>
    </div>
  );
}

/* =========================================================================
   BULK TAG EDITOR
   ========================================================================= */

function BulkTagEditor() {
  const selected = [
    { type: "Bucket", name: "ops-archive-2024" },
    { type: "Worker", name: "fn_3kxLp8nMvR" },
    { type: "Database", name: "scratch-pg-001" },
    { type: "Key", name: "k_internal_lambda" },
    { type: "Stream", name: "events-raw-2025q1" },
    { type: "Webhook", name: "wh_legacy_stripe" },
    { type: "Function", name: "fn_geo_resolve" },
  ];
  const queue = [
    { key: "team", value: "engineering" },
    { key: "environment", value: "production" },
    { key: "auto-managed", value: "false" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Bulk tag editor</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">47 untagged resources selected · apply tags via wizard</div>
        </div>
        <div className="flex gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ add tag</button>
          <button className="rounded border border-cyan/40 bg-cyan/[0.06] px-3 py-1 text-[11px] font-semibold text-cyan hover:bg-cyan/[0.12]">Preview · apply 47</button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-surface px-5 py-4">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Selected resources · 7 of 47 shown</div>
          {selected.map((s, i) => (
            <div key={i} className="grid grid-cols-[24px_80px_1fr_24px] items-center gap-2 border-t border-line py-1.5 text-[11px] first:border-t-0">
              <input type="checkbox" defaultChecked className="size-3 accent-cyan" />
              <span className="font-mono text-[10px] text-fg-muted">{s.type}</span>
              <span className="truncate font-mono text-fg">{s.name}</span>
              <span className="text-right font-mono text-[10px] text-fg-dim">×</span>
            </div>
          ))}
          <button className="mt-3 inline-flex items-center font-mono text-[10px] text-fg-muted hover:text-fg">+ select 40 more</button>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Tags to apply</div>
          <div className="space-y-2">
            {queue.map((q, i) => (
              <div key={i} className="grid grid-cols-[1fr_1fr_24px] items-center gap-2 rounded-md border border-line bg-surface-2 px-2.5 py-1.5">
                <code className="font-mono text-[11px] text-fg">{q.key}</code>
                <code className="font-mono text-[11px] text-cyan">= {q.value}</code>
                <span className="text-right font-mono text-[10px] text-fg-dim">×</span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-md border border-cyan/30 bg-cyan/[0.04] px-3 py-2 text-[11px] text-fg-muted">
            <strong className="text-cyan">3 tags</strong> will be applied to <strong className="text-fg">47 resources</strong>. <strong>141</strong> tag-mutations · audit-logged.
          </div>
        </div>
      </div>
    </section>
  );
}
