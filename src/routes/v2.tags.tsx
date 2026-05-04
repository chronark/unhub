import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/tags")({
  component: TagsPage,
});

function TagsPage() {
  return (
    <div className="space-y-14 pb-20">
      <Header />
      <Headline />
      <PolicySection />
      <KeysSection />
      <SelectedSection />
      <AutomationSection />
      <BulkSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-2">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Governance</div>
      <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">Tags</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Group every resource by team, environment, and cost-center so spend, ownership, and compliance roll up cleanly.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link to="/v2/cost" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Cost view</Link>
          <Link to="/v2/explorer" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Resource explorer</Link>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New tag-key</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HEADLINE STATS
   ========================================================================= */

function Headline() {
  return (
    <section>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Coverage at a glance</div>
      <div className="mt-5 grid grid-cols-1 gap-10 border-t border-line pt-8 md:grid-cols-3">
        <Stat
          value="84"
          unit="%"
          label="Resources tagged"
          tone="green"
          context="2,150 of 2,562 resources have all required tags"
        />
        <Stat
          value="412"
          label="Untagged resources"
          tone="amber"
          context="Missing one or more required keys"
        />
        <Stat
          value="12"
          label="Policy violations"
          tone="red"
          context="Up 4 vs last week. 4 keys are mandatory."
        />
      </div>
    </section>
  );
}

function Stat({
  value,
  unit,
  label,
  context,
  tone,
}: {
  value: string;
  unit?: string;
  label: string;
  context: string;
  tone?: "green" | "amber" | "red";
}) {
  const tint = tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter ${tint}`}>
        {value}
        {unit && <span className="ml-0.5 text-[20px] font-normal text-fg-muted tracking-tight">{unit}</span>}
      </div>
      <div className="mt-3 text-[14px] leading-snug text-fg-muted">{context}</div>
    </div>
  );
}

/* =========================================================================
   POLICY SECTION
   ========================================================================= */

function PolicySection() {
  const required = [
    { key: "team", desc: "Owner team", violations: 4, total: 2562, sev: "amber" },
    { key: "environment", desc: "production · staging · dev", violations: 12, total: 2562, sev: "amber" },
    { key: "cost-center", desc: "Charge-back code", violations: 47, total: 2562, sev: "red" },
    { key: "data-classification", desc: "public · internal · confidential · pii", violations: 84, total: 2562, sev: "red" },
  ];
  return (
    <section>
      <SectionHeader
        eyebrow="Required policy"
        title="4 keys mandatory on every resource"
        sub="147 violations across the workspace"
        action={
          <button className="rounded-md border border-purple/40 bg-purple/[0.08] px-3 py-1.5 text-[13px] font-medium text-purple hover:bg-purple/[0.16]">
            Run auto-tag wizard
          </button>
        }
      />
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {required.map((r) => (
          <div key={r.key} className="bg-surface px-5 py-5">
            <div className="flex items-baseline justify-between">
              <code className="font-mono text-[14px] font-medium text-fg">{r.key}</code>
              <span className={`mono-num font-mono text-[12px] ${r.sev === "red" ? "text-red" : "text-amber"}`}>
                {r.violations}
              </span>
            </div>
            <div className="mt-2 text-[13px] leading-snug text-fg-muted">{r.desc}</div>
            <div className="mt-5 flex items-center gap-2">
              <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                <span className={`block h-full ${r.sev === "red" ? "bg-red" : "bg-amber"}`} style={{ width: `${(r.violations / r.total) * 100 * 12}%` }} />
              </span>
              <span className="mono-num font-mono text-[11px] text-fg-dim">
                {(r.total - r.violations).toLocaleString()}/{r.total.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   KEYS SECTION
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

function KeysSection() {
  return (
    <section>
      <SectionHeader
        eyebrow="Tag-keys"
        title="47 keys defined"
        sub="Sorted by resource coverage. 16 shown."
        action={
          <div className="flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] font-medium hover:bg-surface-2">Filter</button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] font-medium hover:bg-surface-2">Export</button>
          </div>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_70px_90px_1.6fr_90px] gap-4 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Key</span>
          <span className="text-right">Values</span>
          <span className="text-right">Resources</span>
          <span>Top values</span>
          <span className="text-right">Status</span>
        </div>
        {TAG_KEYS.map((t) => <TagKeyRow key={t.key} t={t} />)}
      </div>
    </section>
  );
}

function TagKeyRow({ t }: { t: TagKey }) {
  const enfCls =
    t.enforcement === "Required" ? "text-purple" :
    t.enforcement === "Forbidden" ? "text-red" : "text-fg-muted";
  return (
    <div className={`grid grid-cols-[1.4fr_70px_90px_1.6fr_90px] items-center gap-4 border-t border-line/60 px-6 py-3.5 text-[13px] hover:bg-surface-2 ${t.selected ? "bg-cyan/[0.04]" : ""}`}>
      <span className="flex items-center gap-2 font-mono text-[14px] text-fg">
        {t.selected && <span className="size-1.5 rounded-full bg-cyan" />}
        {t.key}
      </span>
      <span className="mono-num text-right font-mono text-fg-muted">{t.values}</span>
      <span className="mono-num text-right font-mono text-fg">{t.resources.toLocaleString()}</span>
      <div className="flex flex-wrap gap-1 overflow-hidden">
        {t.topValues.slice(0, 4).map((v) => (
          <span key={v} className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-muted">{v}</span>
        ))}
      </div>
      <div className="flex items-center justify-end gap-3">
        <span className={`font-mono text-[12px] ${enfCls}`}>{t.enforcement}</span>
        {t.violations > 0 && (
          <span className="mono-num font-mono text-[12px] text-amber">{t.violations}</span>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   SELECTED · team
   ========================================================================= */

function SelectedSection() {
  return (
    <section>
      <SectionHeader
        eyebrow={<>Selected key · <code className="font-mono text-cyan">team</code></>}
        title="2,418 of 2,562 resources tagged"
        sub="Required · 8 distinct values · 4 in violation"
        action={
          <Link to="/v2/audit" className="font-mono text-[13px] text-fg-muted hover:text-fg">audit log →</Link>
        }
      />
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <TeamDistribution />
        <CostAttribution />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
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
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h4 className="text-[16px] font-medium tracking-tight">Distribution by team</h4>
        <span className="mono-num font-mono text-[13px] text-fg-muted">{total.toLocaleString()} tagged</span>
      </div>
      <div className="mt-5 flex h-2 overflow-hidden rounded-full bg-surface-2">
        {teams.map((t) => (
          <div key={t.name} style={{ width: `${(t.count / total) * 100}%`, background: t.color }} />
        ))}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
        {teams.map((t) => (
          <div key={t.name} className="grid grid-cols-[10px_1fr_70px] items-center gap-2.5 text-[13px]">
            <span className="size-2 rounded-sm" style={{ background: t.color }} />
            <code className="truncate font-mono text-[13px] text-fg">{t.name}</code>
            <span className="mono-num text-right font-mono text-[13px] text-fg-muted">{t.count.toLocaleString()}</span>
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
    <div>
      <div className="flex items-baseline justify-between">
        <h4 className="text-[16px] font-medium tracking-tight">Cost attribution · MTD</h4>
        <Link to="/v2/cost" className="font-mono text-[13px] text-fg-muted hover:text-fg">cost explorer →</Link>
      </div>
      <div className="mt-5 space-y-3.5">
        {teams.map((t) => (
          <div key={t.name} className="grid grid-cols-[1fr_120px_70px] items-center gap-4">
            <div className="min-w-0">
              <code className="font-mono text-[13px] text-fg">{t.name}</code>
              <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">{t.top}</div>
            </div>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-cyan" style={{ width: `${t.share}%` }} />
            </span>
            <span className="mono-num text-right font-mono text-[13px] text-fg">${t.cost.toLocaleString()}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4 font-mono text-[12px] text-fg-muted">
        <span>Total attributable</span>
        <span className="mono-num text-fg">$4,957</span>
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
    <div>
      <div className="flex items-baseline justify-between">
        <h4 className="text-[16px] font-medium tracking-tight">
          Untagged · missing <code className="font-mono text-amber">team</code>
        </h4>
        <span className="mono-num font-mono text-[13px] text-amber">12 resources</span>
      </div>
      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        {rows.map((r, i) => (
          <div
            key={i}
            className={`grid grid-cols-[90px_1fr_90px] items-center gap-4 px-5 py-3 text-[13px] hover:bg-surface-2 ${i > 0 ? "border-t border-line/60" : ""}`}
          >
            <span className="font-mono text-[12px] text-fg-muted">{r.type}</span>
            <div className="min-w-0">
              <div className="truncate font-mono text-[13px] text-fg">{r.name}</div>
              <div className="mt-0.5 truncate text-[12px] text-fg-dim">{r.owner}</div>
            </div>
            <button className="justify-self-end rounded border border-cyan/40 bg-cyan/[0.06] px-2 py-1 font-mono text-[11px] text-cyan hover:bg-cyan/[0.12]">+ tag</button>
          </div>
        ))}
      </div>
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
    <div>
      <div className="flex items-baseline justify-between">
        <h4 className="text-[16px] font-medium tracking-tight">Recent activity</h4>
        <Link to="/v2/audit" className="font-mono text-[13px] text-fg-muted hover:text-fg">audit log →</Link>
      </div>
      <div className="mt-5 space-y-4">
        {events.map((e, i) => (
          <div key={i} className="grid grid-cols-[80px_1fr] gap-4 text-[13px]">
            <span className="mono-num pt-0.5 font-mono text-[11px] text-fg-dim">{e.ts}</span>
            <div className="min-w-0">
              <div>
                <span className="font-medium text-fg">{e.who}</span>{" "}
                <span className="text-fg-muted">{e.act}</span>
              </div>
              <div className="mt-1 truncate font-mono text-[12px] text-fg-muted">{e.target}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   AUTOMATION
   ========================================================================= */

function AutomationSection() {
  return (
    <section>
      <SectionHeader
        eyebrow="Automation"
        title="Auto-tagging & explorer"
        sub="6 rules running continuously · 6,232 auto-tag actions in the last 24h"
      />
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        <AutoTaggingRules />
        <TagExplorer />
      </div>
    </section>
  );
}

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
    <div>
      <div className="flex items-baseline justify-between">
        <h4 className="text-[16px] font-medium tracking-tight">Auto-tagging rules</h4>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas">+ rule</button>
      </div>
      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        {rules.map((r, i) => (
          <div key={r.id} className={`px-5 py-4 hover:bg-surface-2 ${i > 0 ? "border-t border-line/60" : ""}`}>
            <div className="flex items-center gap-2.5">
              <span className={`size-1.5 rounded-full bg-${r.color}`} />
              <span className="font-mono text-[12px] text-fg-dim">{r.id}</span>
              <span className="ml-auto mono-num font-mono text-[13px] text-fg">{r.hits.toLocaleString()}</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">tagged · 7d</span>
            </div>
            <div className="mt-2.5 grid grid-cols-[40px_1fr] gap-y-1 font-mono text-[12px]">
              <span className="text-fg-dim">if</span>
              <span className="text-fg-muted">{r.trigger}</span>
              <span className="text-fg-dim">→</span>
              <span className="text-fg">{r.action}</span>
              <span className="text-fg-dim">scope</span>
              <span className="text-fg-muted">{r.scope}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-[12px] text-fg-muted">
        Rules edit live. Test mode runs 24h before applying.
      </div>
    </div>
  );
}

function TagExplorer() {
  const examples = [
    { q: "team=engineering AND environment=production", count: 412, link: "/v2/explorer" },
    { q: "customer=fireworks-ai", count: 28, link: "/v2/customer" },
    { q: "pii=true AND data-classification=confidential", count: 184, link: "/v2/identity" },
    { q: "temporary=true AND decom-by<2026-06-30", count: 14, link: "/v2/audit" },
    { q: "criticality=critical AND -team", count: 4, link: "/v2/explorer" },
  ];
  return (
    <div>
      <h4 className="text-[16px] font-medium tracking-tight">Tag explorer</h4>
      <div className="mt-5 flex items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-3 py-2.5 font-mono text-[13px]">
        <span className="text-fg-dim">$</span>
        <input
          type="text"
          defaultValue="team=engineering AND environment=production"
          className="flex-1 bg-transparent text-fg outline-none"
          readOnly
        />
        <span className="mono-num rounded bg-surface px-2 py-0.5 font-mono text-[11px] text-cyan">412</span>
      </div>
      <div className="mt-6 font-mono text-[11px] uppercase tracking-wider text-fg-dim">Examples</div>
      <div className="mt-3 overflow-hidden rounded-xl border border-line bg-surface">
        {examples.map((e, i) => (
          <Link
            key={i}
            to={e.link}
            className={`flex items-center justify-between px-5 py-3 text-[13px] hover:bg-surface-2 ${i > 0 ? "border-t border-line/60" : ""}`}
          >
            <code className="truncate font-mono text-[12px] text-fg-muted">{e.q}</code>
            <span className="mono-num ml-3 font-mono text-[13px] text-fg">{e.count}</span>
          </Link>
        ))}
      </div>
      <Link to="/v2/explorer" className="mt-4 inline-flex w-full items-center justify-center rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[12px] hover:bg-surface-2">
        Open in resource explorer →
      </Link>
    </div>
  );
}

/* =========================================================================
   BULK EDITOR
   ========================================================================= */

function BulkSection() {
  return (
    <section>
      <SectionHeader
        eyebrow="Bulk editor"
        title="Apply tags to 47 resources"
        sub="3 tags queued · 141 mutations · audit-logged"
        action={
          <div className="flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">+ add tag</button>
            <button className="rounded-md border border-cyan/40 bg-cyan/[0.08] px-3 py-1.5 text-[13px] font-semibold text-cyan hover:bg-cyan/[0.16]">Preview · apply 47</button>
          </div>
        }
      />
      <BulkTagEditor />
    </section>
  );
}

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
    <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Selected · 7 of 47 shown</div>
        <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
          {selected.map((s, i) => (
            <div
              key={i}
              className={`grid grid-cols-[24px_90px_1fr_24px] items-center gap-3 px-5 py-3 text-[13px] ${i > 0 ? "border-t border-line/60" : ""}`}
            >
              <input type="checkbox" defaultChecked className="size-3.5 accent-cyan" />
              <span className="font-mono text-[12px] text-fg-muted">{s.type}</span>
              <span className="truncate font-mono text-[13px] text-fg">{s.name}</span>
              <span className="text-right font-mono text-[12px] text-fg-dim">×</span>
            </div>
          ))}
        </div>
        <button className="mt-4 inline-flex font-mono text-[12px] text-fg-muted hover:text-fg">+ select 40 more</button>
      </div>
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Tags to apply</div>
        <div className="mt-4 space-y-2.5">
          {queue.map((q, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_24px] items-center gap-2 rounded-md border border-line bg-surface px-3 py-2.5">
              <code className="font-mono text-[13px] text-fg">{q.key}</code>
              <code className="font-mono text-[13px] text-cyan">= {q.value}</code>
              <span className="text-right font-mono text-[12px] text-fg-dim">×</span>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-md border border-cyan/30 bg-cyan/[0.04] px-4 py-3 text-[13px] leading-relaxed text-fg-muted">
          <strong className="text-cyan">3 tags</strong> will be applied to <strong className="text-fg">47 resources</strong>, producing <strong>141</strong> tag mutations.
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SHARED
   ========================================================================= */

function SectionHeader({
  eyebrow,
  title,
  sub,
  action,
}: {
  eyebrow: React.ReactNode;
  title: string;
  sub?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{eyebrow}</div>
        <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight">{title}</h2>
        {sub && <p className="mt-1.5 text-[14px] text-fg-muted">{sub}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
