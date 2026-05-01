import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/datasets")({
  component: DatasetsPage,
});

function DatasetsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <DatasetsTable />
      <FineTuneRuns />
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
          <span className="text-fg">Datasets</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Datasets</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="font-mono">
            <strong className="text-fg mono-num">12</strong>
            <span className="text-fg-dim"> datasets</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-cyan">4</span>
            <span className="text-fg-dim"> fine-tuning runs in progress</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-green">1</span>
            <span className="text-fg-dim"> published model</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Import</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⊞ Synthesize</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New dataset</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Datasets", v: "12", delta: "8 active · 4 archived", spark: "M0,18 L20,18 L40,18 L60,16 L80,16" },
    { lbl: "Total examples", v: "84.2", unit: "k", delta: "↑ 8.4k labeled this week", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Active fine-tunes", v: "2", delta: "2 running · 2 paused", color: "cyan" as const, spark: "M0,18 L20,17 L40,16 L60,12 L80,8" },
    { lbl: "Published models", v: "4", delta: "1 in production", up: true, spark: "M0,18 L20,17 L40,17 L60,16 L80,15" },
    { lbl: "Storage", v: "12.4", unit: "GB", delta: "of 100 GB plan · 12%", spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "cyan" ? "text-cyan" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "cyan" ? "var(--color-cyan)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["All", "12", true], ["instruction", "4"], ["chat", "3"], ["classification", "3"], ["preferences", "2"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search dataset · schema · source
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Source</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Owner</a>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">workspace · chronark</span>
    </div>
  );
}

/* =========================================================================
   DATASETS TABLE
   ========================================================================= */

const DATASETS: Array<{
  id: string;
  name: string;
  type: "instruction" | "chat" | "classification" | "preferences";
  source: "logs" | "manual" | "synthetic" | "import";
  count: string;
  appended: string;
  schema: string;
  owner: string;
  status: "ready" | "labeling" | "archived";
  expanded?: boolean;
}> = [
  { id: "ds_412", name: "support-classify-tickets",      type: "classification", source: "logs",      count: "12k",  appended: "2h ago",  schema: "v3.1", owner: "andreas",  status: "ready", expanded: true },
  { id: "ds_411", name: "policy-rules-from-nl",          type: "instruction",    source: "manual",    count: "412",  appended: "1d ago",  schema: "v2.0", owner: "chronark", status: "ready" },
  { id: "ds_410", name: "key-leak-classifier",           type: "classification", source: "manual",    count: "3.2k", appended: "4d ago",  schema: "v1.4", owner: "chronark", status: "ready" },
  { id: "ds_409", name: "audit-summarization",           type: "instruction",    source: "manual",    count: "84",   appended: "1w ago",  schema: "v1.0", owner: "andreas",  status: "ready" },
  { id: "ds_408", name: "customer-tier-prediction",      type: "classification", source: "logs",      count: "18k",  appended: "12h ago", schema: "v2.2", owner: "chronark", status: "ready" },
  { id: "ds_407", name: "preference-pairs-policy-quality", type: "preferences",  source: "manual",    count: "412",  appended: "8h ago",  schema: "v1.1", owner: "andreas",  status: "labeling" },
  { id: "ds_406", name: "synthetic-attack-patterns",     type: "instruction",    source: "synthetic", count: "8.4k", appended: "3d ago",  schema: "v1.0", owner: "chronark", status: "ready" },
  { id: "ds_405", name: "tool-use-traces",               type: "chat",           source: "logs",      count: "1.2k", appended: "1d ago",  schema: "v2.0", owner: "andreas",  status: "ready" },
  { id: "ds_404", name: "rag-citation-grounding",        type: "preferences",    source: "manual",    count: "284",  appended: "6h ago",  schema: "v1.0", owner: "andreas",  status: "labeling" },
  { id: "ds_403", name: "support-chat-handoff",          type: "chat",           source: "logs",      count: "2.4k", appended: "2d ago",  schema: "v1.2", owner: "andreas",  status: "ready" },
];

function DatasetsTable() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Datasets</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">10 of 12 shown · click any to inspect, label, fine-tune</div>
        </div>
      </div>
      <div className="grid grid-cols-[1.4fr_100px_90px_80px_90px_70px_80px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>name</span>
        <span>type</span>
        <span>source</span>
        <span className="text-right">examples</span>
        <span className="text-right">appended</span>
        <span>schema</span>
        <span>owner</span>
        <span className="text-right">status</span>
      </div>
      {DATASETS.map((d) => (
        <div key={d.id}>
          <DatasetRow d={d} />
          {d.expanded && <ExpandedDataset />}
        </div>
      ))}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>10 of 12 datasets</span>
        <a href="#" className="hover:text-fg">show archived (2) →</a>
      </div>
    </div>
  );
}

function DatasetRow({ d }: { d: typeof DATASETS[number] }) {
  const stCls = d.status === "ready" ? "text-green" : d.status === "labeling" ? "text-amber" : "text-fg-dim";
  const stDot = d.status === "ready" ? "bg-green" : d.status === "labeling" ? "bg-amber" : "bg-fg-dim";
  return (
    <div className={`grid grid-cols-[1.4fr_100px_90px_80px_90px_70px_80px_70px] items-center gap-3 border-t border-line px-4 py-2.5 hover:bg-surface-2 ${d.expanded ? "bg-surface-2" : ""}`}>
      <div className="min-w-0 flex items-center gap-2">
        <span className={`size-1 rounded-full ${stDot}`} />
        <code className="truncate font-mono text-[12px] text-fg">{d.name}</code>
      </div>
      <span className="font-mono text-[11px] text-fg-muted">{d.type}</span>
      <span className="font-mono text-[11px] text-fg-muted">{d.source}</span>
      <span className="mono-num text-right text-[12px] text-fg">{d.count}</span>
      <span className="font-mono text-right text-[10px] text-fg-dim">{d.appended}</span>
      <span className="font-mono text-[11px] text-fg-muted">{d.schema}</span>
      <span className="truncate font-mono text-[11px] text-fg-muted">{d.owner}</span>
      <span className={`text-right font-mono text-[10px] uppercase tracking-wider ${stCls}`}>{d.status}</span>
    </div>
  );
}

/* =========================================================================
   EXPANDED DATASET
   ========================================================================= */

function ExpandedDataset() {
  return (
    <div className="border-t border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
          <span className="text-[13px] font-medium">support-classify-tickets</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">classification</span>
          <span className="font-mono text-[10px] text-fg-dim">12,184 examples · 12 classes · v3.1 schema</span>
        </div>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">collapse</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.5fr_1fr]">
        <div className="bg-surface">
          <ExamplesPreview />
          <Distribution />
        </div>
        <aside className="flex flex-col gap-px bg-line">
          <Schema />
          <Splits />
          <RecentImports />
          <LinkedRuns />
          <ExportOptions />
        </aside>
      </div>
    </div>
  );
}

const EXAMPLES = [
  { id: "ex_4xKfJa", input: "Hi, my keys are getting rate-limited even though I'm under quota — can you check?", label: "billing-quota", conf: 0.92, source: "log_4128471", by: "ai" },
  { id: "ex_8nR2Tq", input: "How do I rotate keys without downtime in production?",                              label: "docs-howto",      conf: 0.98, source: "log_4128184", by: "ai" },
  { id: "ex_3pLm7z", input: "Webhooks haven't fired for 30 minutes — outage?",                                   label: "incident",        conf: 0.84, source: "log_4127412", by: "andreas" },
  { id: "ex_9wQv2p", input: "Can you delete all my data — GDPR request",                                          label: "compliance",      conf: 0.96, source: "log_4127184", by: "andreas" },
  { id: "ex_2bVnPl", input: "Why does verifyKey return 'rate-limited' when budget says 0?",                       label: "bug-report",      conf: 0.78, source: "log_4126841", by: "ai" },
  { id: "ex_5xYqWp", input: "Pricing question — is the team plan still $25 per seat?",                            label: "billing-pricing", conf: 0.94, source: "log_4126412", by: "ai" },
  { id: "ex_7zJmRb", input: "Found a typo on the docs/auth page",                                                  label: "docs-feedback",   conf: 0.92, source: "log_4126184", by: "ai" },
  { id: "ex_6kGhFs", input: "How does sub-second propagation work for revoked keys?",                              label: "docs-howto",      conf: 0.96, source: "log_4125981", by: "ai" },
];

function ExamplesPreview() {
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <span className="text-[13px] font-medium">Examples preview</span>
        <span className="font-mono text-[10px] text-fg-muted">8 of 12,184 · sorted by confidence</span>
      </div>
      <div className="grid grid-cols-[120px_1.4fr_140px_60px_120px_60px] gap-3 border-b border-line bg-surface px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span>
        <span>input · truncated</span>
        <span>expected label</span>
        <span className="text-right">conf</span>
        <span>source</span>
        <span>labeled by</span>
      </div>
      {EXAMPLES.map((e) => (
        <div key={e.id} className="grid grid-cols-[120px_1.4fr_140px_60px_120px_60px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
          <code className="truncate text-fg-dim">{e.id}</code>
          <span className="truncate text-fg-muted">{e.input}</span>
          <span className="rounded border border-cyan/30 bg-cyan/[0.04] px-1.5 py-px text-[10px] text-cyan">{e.label}</span>
          <span className={`mono-num text-right ${e.conf < 0.85 ? "text-amber" : "text-fg"}`}>{e.conf.toFixed(2)}</span>
          <Link to="/app/logs" className="truncate text-fg-dim hover:text-fg">{e.source}</Link>
          <span className="flex items-center gap-1 text-[10px]">
            {e.by === "ai" ? (
              <span className="rounded-full border border-cyan/30 bg-cyan/[0.04] px-1 py-px text-cyan">AI</span>
            ) : (
              <span className="size-3 rounded-full bg-fg-muted" />
            )}
            <span className="truncate text-fg-muted">{e.by}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

function Distribution() {
  const classes = [
    { name: "docs-howto",       n: 4218, pct: 35 },
    { name: "billing-quota",    n: 2418, pct: 20 },
    { name: "billing-pricing",  n: 1842, pct: 15 },
    { name: "bug-report",       n: 1218, pct: 10 },
    { name: "compliance",       n: 842,  pct: 7 },
    { name: "incident",         n: 642,  pct: 5 },
    { name: "docs-feedback",    n: 412,  pct: 3 },
    { name: "other",            n: 612,  pct: 5 },
  ];
  return (
    <div>
      <div className="border-b border-line bg-surface-2 px-5 py-3">
        <span className="text-[13px] font-medium">Distribution</span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-3">
        <div className="bg-surface px-5 py-4">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">class balance</div>
          <div className="space-y-1.5">
            {classes.map((c) => (
              <div key={c.name} className="grid grid-cols-[100px_1fr_50px] items-center gap-2 font-mono text-[10px]">
                <span className="truncate text-fg">{c.name}</span>
                <span className="h-1 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-fg-muted" style={{ width: `${c.pct * 2}%` }} />
                </span>
                <span className="mono-num text-right text-fg-muted">{c.n.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">length distribution</div>
          <svg className="h-[120px] w-full" viewBox="0 0 200 120" preserveAspectRatio="none">
            {[20, 40, 60, 80].map((y) => <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="var(--color-line)" />)}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
              const heights = [12, 32, 64, 92, 84, 62, 48, 38, 28, 18, 12];
              return (
                <rect
                  key={i}
                  x={i * 18 + 4}
                  y={120 - heights[i]}
                  width={14}
                  height={heights[i]}
                  fill="var(--color-fg-muted)"
                  opacity="0.6"
                />
              );
            })}
          </svg>
          <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-fg-dim">
            <span>0</span>
            <span>p50 · 142 chars</span>
            <span>2k</span>
          </div>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">age of examples</div>
          <div className="space-y-2 font-mono text-[11px]">
            <Bar lbl="< 24h"      n={4218} pct={70} />
            <Bar lbl="1–7 days"   n={6418} pct={48} />
            <Bar lbl="7–30 days"  n={1218} pct={18} />
            <Bar lbl="> 30 days"  n={330}  pct={4} />
          </div>
          <div className="mt-3 border-t border-line pt-2 font-mono text-[10px] text-fg-dim">
            median age · <span className="text-fg">3.2 days</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar({ lbl, n, pct }: { lbl: string; n: number; pct: number }) {
  return (
    <div className="grid grid-cols-[80px_1fr_60px] items-center gap-2">
      <span className="text-fg-muted">{lbl}</span>
      <span className="h-1 overflow-hidden rounded bg-surface-2">
        <span className="block h-full bg-fg-muted" style={{ width: `${pct}%` }} />
      </span>
      <span className="mono-num text-right text-fg-muted">{n.toLocaleString()}</span>
    </div>
  );
}

/* =========================================================================
   SIDEBAR
   ========================================================================= */

function Schema() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Schema · v3.1</h4>
      <pre className="overflow-x-auto rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[10px] leading-relaxed">
{`{
  `}<span className="text-cyan">"input"</span>{`: {
    "text":     string,
    "channel":  "email" | "chat" | "ticket",
    "lang":     ISO-639-1
  },
  `}<span className="text-cyan">"output"</span>{`: {
    "label":    enum(12),
    "confidence": float in [0, 1]
  }
}`}
      </pre>
      <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-fg-muted">
        <span>migrated from v3.0</span>
        <a href="#" className="text-fg-dim hover:text-fg">history →</a>
      </div>
    </div>
  );
}

function Splits() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Splits</h4>
      <div className="space-y-2 font-mono text-[11px]">
        <div className="flex items-center justify-between">
          <span className="text-fg-muted">train</span>
          <span className="mono-num text-fg">9,747 · 80%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-muted">dev</span>
          <span className="mono-num text-fg">1,218 · 10%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-muted">test</span>
          <span className="mono-num text-fg">1,219 · 10%</span>
        </div>
      </div>
      <div className="mt-2 flex h-1.5 overflow-hidden rounded bg-surface-2">
        <span className="bg-fg" style={{ width: "80%" }} />
        <span className="bg-fg-muted" style={{ width: "10%" }} />
        <span className="bg-fg-dim" style={{ width: "10%" }} />
      </div>
    </div>
  );
}

function RecentImports() {
  const batches = [
    { src: "/app/logs · tag=support",  n: "1.2k", dur: "8m"  },
    { src: "manual · andreas",          n: "184", dur: "—"   },
    { src: "huggingface://intent-zoo",  n: "418", dur: "12s" },
    { src: "synthetic · gpt-4o",        n: "84",  dur: "2m"  },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Recent imports</h4>
      <div className="space-y-1.5 font-mono text-[11px]">
        {batches.map((b, i) => (
          <div key={i} className="rounded border border-line bg-surface-2 px-2.5 py-1.5">
            <div className="truncate text-fg">{b.src}</div>
            <div className="mt-0.5 flex items-center justify-between text-[10px] text-fg-dim">
              <span><span className="mono-num text-fg-muted">{b.n}</span> rows</span>
              <span>{b.dur}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LinkedRuns() {
  const runs = [
    { name: "ft_haiku-support-v3",    base: "claude-haiku-4.5", status: "training", pct: 47, loss: "0.184", evalScore: "—",   color: "cyan" as const },
    { name: "ft_haiku-support-v2",    base: "claude-haiku-4.5", status: "evaluated", pct: 100, loss: "0.118", evalScore: "94.2", color: "green" as const },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Linked fine-tune runs</h4>
      <div className="space-y-2 font-mono text-[11px]">
        {runs.map((r) => (
          <div key={r.name} className="rounded border border-line bg-surface-2 px-2.5 py-2">
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${r.color === "cyan" ? "bg-cyan ring-3 ring-cyan/15" : "bg-green ring-3 ring-green/15"}`} />
              <code className="truncate text-fg">{r.name}</code>
              <span className={`ml-auto rounded-full px-1.5 py-px text-[9px] uppercase tracking-wider ${r.color === "cyan" ? "border border-cyan/30 bg-cyan/[0.04] text-cyan" : "border border-green/30 bg-green/[0.04] text-green"}`}>{r.status}</span>
            </div>
            <div className="mt-1 text-[10px] text-fg-dim">base · <span className="text-fg-muted">{r.base}</span></div>
            <div className="mt-1.5 h-1 overflow-hidden rounded bg-surface">
              <span className={`block h-full ${r.color === "cyan" ? "bg-cyan" : "bg-green"}`} style={{ width: `${r.pct}%` }} />
            </div>
            <div className="mt-1 flex items-center justify-between text-[10px]">
              <span className="text-fg-muted">val loss <span className="mono-num text-fg">{r.loss}</span></span>
              <span className="text-fg-muted">eval <span className="mono-num text-fg">{r.evalScore}</span></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExportOptions() {
  const opts = [
    { lbl: "Hugging Face", desc: "datasets.push_to_hub" },
    { lbl: "S3", desc: "s3://bucket/path · jsonl" },
    { lbl: "JSONL", desc: "download · 84 MB" },
    { lbl: "CSV", desc: "download · 142 MB" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Export</h4>
      <div className="space-y-1.5 font-mono text-[11px]">
        {opts.map((o) => (
          <a key={o.lbl} href="#" className="flex items-center justify-between rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 hover:bg-line">
            <span className="text-fg">{o.lbl}</span>
            <span className="text-[10px] text-fg-dim">{o.desc}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   FINE-TUNE RUNS STRIP
   ========================================================================= */

const RUNS: Array<{
  id: string;
  name: string;
  base: string;
  dataset: string;
  pct: number;
  evalScore: string;
  status: "running" | "paused" | "done" | "failed";
  cost: string;
}> = [
  { id: "ft_412", name: "ft_haiku-support-v3",        base: "claude-haiku-4.5",   dataset: "support-classify-tickets",     pct: 47,  evalScore: "—",     status: "running", cost: "$8.42" },
  { id: "ft_411", name: "ft_haiku-policy-rules-v2",   base: "claude-haiku-4.5",   dataset: "policy-rules-from-nl",         pct: 88,  evalScore: "—",     status: "running", cost: "$12.18" },
  { id: "ft_410", name: "ft_llama-attack-pattern-v1", base: "llama-3.1-8b",       dataset: "synthetic-attack-patterns",    pct: 38,  evalScore: "—",     status: "paused",  cost: "$4.21" },
  { id: "ft_409", name: "ft_haiku-support-v2",        base: "claude-haiku-4.5",   dataset: "support-classify-tickets",     pct: 100, evalScore: "94.2",  status: "done",    cost: "$24.42" },
];

function FineTuneRuns() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Fine-tune runs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 runs across all datasets · 2 running · 1 paused · 1 done</div>
        </div>
        <a href="#" className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">+ New run</a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        {RUNS.map((r) => <RunCard key={r.id} r={r} />)}
      </div>
    </section>
  );
}

function RunCard({ r }: { r: typeof RUNS[number] }) {
  const stCls = r.status === "running" ? "text-cyan" : r.status === "done" ? "text-green" : r.status === "paused" ? "text-amber" : "text-red";
  const stDot = r.status === "running" ? "bg-cyan ring-cyan/15" : r.status === "done" ? "bg-green ring-green/15" : r.status === "paused" ? "bg-amber ring-amber/15" : "bg-red ring-red/15";
  const barCls = r.status === "running" ? "bg-cyan" : r.status === "done" ? "bg-green" : r.status === "paused" ? "bg-amber" : "bg-red";
  return (
    <div className="bg-surface px-5 py-4 hover:bg-surface-2">
      <div className="flex items-center gap-2">
        <span className={`size-1.5 rounded-full ring-3 ${stDot}`} />
        <code className="truncate font-mono text-[12px] text-fg">{r.name}</code>
        <span className={`ml-auto font-mono text-[10px] uppercase tracking-wider ${stCls}`}>{r.status}</span>
      </div>
      <div className="mt-1 font-mono text-[10px] text-fg-dim">
        base · <span className="text-fg-muted">{r.base}</span> · dataset · <span className="text-fg-muted">{r.dataset}</span>
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded bg-surface-2">
        <span className={`block h-full ${barCls}`} style={{ width: `${r.pct}%` }} />
      </div>
      <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-fg-muted">
        <span><span className="mono-num text-fg">{r.pct}%</span> complete</span>
        <span>cost · <span className="mono-num text-fg">{r.cost}</span></span>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 font-mono text-[10px]">
        <span className="text-fg-muted">eval score · <span className={`mono-num ${r.evalScore === "—" ? "text-fg-dim" : "text-fg"}`}>{r.evalScore}</span></span>
        {r.status === "done" ? (
          <button className="rounded-md border border-green/40 bg-green/[0.06] px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-green hover:bg-green/[0.10]">
            Promote to production
          </button>
        ) : r.status === "running" ? (
          <button className="rounded-md border border-line-strong bg-surface px-2 py-1 text-[10px] uppercase tracking-wider text-fg-muted hover:bg-surface-2">
            View logs →
          </button>
        ) : (
          <button className="rounded-md border border-line-strong bg-surface px-2 py-1 text-[10px] uppercase tracking-wider text-fg-muted hover:bg-surface-2">
            Resume
          </button>
        )}
      </div>
    </div>
  );
}
