import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/datasets")({
  component: DatasetsPage,
});

function DatasetsPage() {
  return (
    <div className="mx-auto flex max-w-[1180px] flex-col gap-14 px-2 py-2">
      <Header />
      <HeroSection />
      <DatasetsSection />
      <FineTuneSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-col gap-8">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Datasets</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Datasets</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Curate, label and ship the data behind every fine-tune.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Import</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Synthesize</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New dataset</button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO SECTION  ·  one big number + supporting context
   ========================================================================= */

function HeroSection() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Workspace at a glance</Eyebrow>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        {/* HERO STAT */}
        <div className="rounded-2xl border border-line bg-surface p-8">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Total examples</div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tighter text-fg">84.2</span>
            <span className="text-[24px] font-medium tracking-tight text-fg-muted">k</span>
          </div>
          <div className="mt-5 text-[14px] text-fg-muted">
            <span className="mono-num text-green">+8.4k</span> labeled this week across <span className="mono-num text-fg">12</span> datasets.
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <svg viewBox="0 0 480 80" className="h-16 w-full">
              <path
                d="M0,68 L40,64 L80,58 L120,52 L160,46 L200,40 L240,34 L280,28 L320,22 L360,16 L400,12 L440,9 L480,7"
                fill="none"
                stroke="var(--color-fg)"
                strokeWidth="1.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <path
                d="M0,68 L40,64 L80,58 L120,52 L160,46 L200,40 L240,34 L280,28 L320,22 L360,16 L400,12 L440,9 L480,7 L480,80 L0,80 Z"
                fill="var(--color-fg)"
                opacity="0.04"
              />
            </svg>
            <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-fg-dim">
              <span>12 weeks ago</span>
              <span>today</span>
            </div>
          </div>
        </div>

        {/* SUPPORTING STATS */}
        <div className="flex flex-col gap-5">
          <SupportingStat
            label="Active fine-tunes"
            value="2"
            note="2 running · 2 paused"
            tone="cyan"
          />
          <SupportingStat
            label="Published models"
            value="4"
            note="1 in production"
          />
          <SupportingStat
            label="Storage"
            value="12.4"
            unit="GB"
            note="of 100 GB plan · 12%"
          />
        </div>
      </div>
    </section>
  );
}

function SupportingStat({
  label,
  value,
  unit,
  note,
  tone,
}: {
  label: string;
  value: string;
  unit?: string;
  note: string;
  tone?: "cyan";
}) {
  return (
    <div className="rounded-xl border border-line bg-surface px-6 py-5">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className={`mono-num text-[28px] font-semibold leading-none tracking-tighter ${tone === "cyan" ? "text-cyan" : "text-fg"}`}>
          {value}
        </span>
        {unit && <span className="text-[14px] text-fg-muted">{unit}</span>}
      </div>
      <div className="mt-2 text-[13px] text-fg-muted">{note}</div>
    </div>
  );
}

/* =========================================================================
   EYEBROW
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </span>
  );
}

/* =========================================================================
   DATASETS SECTION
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

function DatasetsSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <Eyebrow>Datasets</Eyebrow>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">All datasets</h2>
          <p className="mt-1 text-[14px] text-fg-muted">
            10 of 12 shown — click any to inspect, label or fine-tune.
          </p>
        </div>
        <FilterTabs />
      </div>

      <FilterBar />
      <DatasetsTable />
    </section>
  );
}

function FilterTabs() {
  const tabs: Array<[string, string, boolean?]> = [
    ["All", "12", true],
    ["instruction", "4"],
    ["chat", "3"],
    ["classification", "3"],
    ["preferences", "2"],
  ];
  return (
    <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
      {tabs.map(([l, n, a]) => (
        <a key={l} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
          {l}
          <span className="font-mono text-[10px] text-fg-dim">{n}</span>
        </a>
      ))}
    </div>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        Search dataset, schema or source
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Source</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Owner</a>
    </div>
  );
}

function DatasetsTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[1.6fr_120px_100px_120px_100px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>name</span>
        <span>type</span>
        <span className="text-right">examples</span>
        <span>updated</span>
        <span className="text-right">status</span>
      </div>
      {DATASETS.map((d) => (
        <div key={d.id}>
          <DatasetRow d={d} />
          {d.expanded && <ExpandedDataset />}
        </div>
      ))}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-6 py-3 text-[12px] text-fg-muted">
        <span>10 of 12 datasets</span>
        <a href="#" className="hover:text-fg">show archived (2)</a>
      </div>
    </div>
  );
}

function DatasetRow({ d }: { d: typeof DATASETS[number] }) {
  const stCls = d.status === "ready" ? "text-green" : d.status === "labeling" ? "text-amber" : "text-fg-dim";
  const stDot = d.status === "ready" ? "bg-green" : d.status === "labeling" ? "bg-amber" : "bg-fg-dim";
  return (
    <div className={`grid grid-cols-[1.6fr_120px_100px_120px_100px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2 ${d.expanded ? "bg-surface-2" : ""}`}>
      <div className="flex min-w-0 items-center gap-2.5">
        <span className={`size-1.5 rounded-full ${stDot}`} />
        <code className="truncate font-mono text-[13px] text-fg">{d.name}</code>
      </div>
      <span className="font-mono text-[12px] text-fg-muted">{d.type}</span>
      <span className="mono-num text-right text-[13px] text-fg">{d.count}</span>
      <span className="font-mono text-[12px] text-fg-dim">{d.appended}</span>
      <span className={`text-right font-mono text-[11px] uppercase tracking-wider ${stCls}`}>{d.status}</span>
    </div>
  );
}

/* =========================================================================
   EXPANDED DATASET
   ========================================================================= */

function ExpandedDataset() {
  return (
    <div className="border-t border-line bg-canvas">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-2 px-6 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
          <span className="text-[14px] font-medium">support-classify-tickets</span>
          <span className="font-mono text-[11px] text-fg-dim">12,184 examples · 12 classes · v3.1 schema</span>
        </div>
        <button className="rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">collapse</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr]">
        <div className="border-b border-line lg:border-b-0 lg:border-r">
          <ExamplesPreview />
          <Distribution />
        </div>
        <aside className="flex flex-col">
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
    <div className="border-b border-line bg-surface px-6 py-6">
      <div className="flex items-center justify-between">
        <Eyebrow>Examples preview</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">8 of 12,184 · sorted by confidence</span>
      </div>

      <div className="mt-5 flex flex-col">
        {EXAMPLES.map((e, i) => (
          <div
            key={e.id}
            className={`grid grid-cols-[1fr_140px_60px] items-start gap-4 py-3 ${i !== 0 ? "border-t border-line" : ""}`}
          >
            <div className="min-w-0">
              <div className="truncate text-[13px] text-fg">{e.input}</div>
              <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-fg-dim">
                <code>{e.id}</code>
                <span>·</span>
                <Link to="/v2/logs" className="hover:text-fg">{e.source}</Link>
                <span>·</span>
                {e.by === "ai" ? (
                  <span className="text-cyan">labeled by AI</span>
                ) : (
                  <span>labeled by {e.by}</span>
                )}
              </div>
            </div>
            <span className="mt-0.5 inline-flex justify-self-start rounded border border-cyan/30 bg-cyan/[0.04] px-1.5 py-px font-mono text-[11px] text-cyan">
              {e.label}
            </span>
            <span className={`mt-0.5 mono-num text-right text-[13px] ${e.conf < 0.85 ? "text-amber" : "text-fg"}`}>
              {e.conf.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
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
    <div className="bg-surface px-6 py-6">
      <Eyebrow>Distribution</Eyebrow>

      <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <h4 className="text-[14px] font-medium">Class balance</h4>
          <div className="mt-4 space-y-2.5">
            {classes.map((c) => (
              <div key={c.name} className="grid grid-cols-[120px_1fr_60px] items-center gap-3 font-mono text-[11px]">
                <span className="truncate text-fg">{c.name}</span>
                <span className="h-1 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-fg-muted" style={{ width: `${c.pct * 2}%` }} />
                </span>
                <span className="mono-num text-right text-fg-muted">{c.n.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[14px] font-medium">Length & age</h4>
          <div className="mt-4">
            <svg className="h-[100px] w-full" viewBox="0 0 200 100" preserveAspectRatio="none">
              {[20, 40, 60, 80].map((y) => <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="var(--color-line)" />)}
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
                const heights = [10, 28, 56, 80, 72, 54, 42, 32, 24, 16, 10];
                return (
                  <rect
                    key={i}
                    x={i * 18 + 4}
                    y={100 - heights[i]}
                    width={14}
                    height={heights[i]}
                    fill="var(--color-fg-muted)"
                    opacity="0.6"
                  />
                );
              })}
            </svg>
            <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-fg-dim">
              <span>0</span>
              <span>p50 · 142 chars</span>
              <span>2k</span>
            </div>
          </div>

          <div className="mt-6 space-y-2 font-mono text-[11px]">
            <Bar lbl="< 24h"      n={4218} pct={70} />
            <Bar lbl="1–7 days"   n={6418} pct={48} />
            <Bar lbl="7–30 days"  n={1218} pct={18} />
            <Bar lbl="> 30 days"  n={330}  pct={4} />
          </div>
          <div className="mt-3 font-mono text-[11px] text-fg-dim">
            median age · <span className="text-fg">3.2 days</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar({ lbl, n, pct }: { lbl: string; n: number; pct: number }) {
  return (
    <div className="grid grid-cols-[80px_1fr_60px] items-center gap-3">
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

function SidebarBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line bg-surface px-6 py-6 last:border-b-0">
      <Eyebrow>{label}</Eyebrow>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Schema() {
  return (
    <SidebarBlock label="Schema · v3.1">
      <pre className="overflow-x-auto rounded border border-line bg-surface-2 px-3 py-2.5 font-mono text-[11px] leading-relaxed">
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
      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-fg-muted">
        <span>migrated from v3.0</span>
        <a href="#" className="hover:text-fg">history</a>
      </div>
    </SidebarBlock>
  );
}

function Splits() {
  return (
    <SidebarBlock label="Splits">
      <div className="space-y-2.5 font-mono text-[12px]">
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
      <div className="mt-3 flex h-1.5 overflow-hidden rounded bg-surface-2">
        <span className="bg-fg" style={{ width: "80%" }} />
        <span className="bg-fg-muted" style={{ width: "10%" }} />
        <span className="bg-fg-dim" style={{ width: "10%" }} />
      </div>
    </SidebarBlock>
  );
}

function RecentImports() {
  const batches = [
    { src: "/v2/logs · tag=support",  n: "1.2k", dur: "8m"  },
    { src: "manual · andreas",          n: "184", dur: "—"   },
    { src: "huggingface://intent-zoo",  n: "418", dur: "12s" },
    { src: "synthetic · gpt-4o",        n: "84",  dur: "2m"  },
  ];
  return (
    <SidebarBlock label="Recent imports">
      <div className="space-y-3 font-mono text-[12px]">
        {batches.map((b, i) => (
          <div key={i} className="flex items-baseline justify-between gap-3">
            <span className="truncate text-fg">{b.src}</span>
            <span className="shrink-0 text-[11px] text-fg-dim">
              <span className="mono-num text-fg-muted">{b.n}</span> rows · {b.dur}
            </span>
          </div>
        ))}
      </div>
    </SidebarBlock>
  );
}

function LinkedRuns() {
  const runs = [
    { name: "ft_haiku-support-v3",    base: "claude-haiku-4.5", status: "training", pct: 47, loss: "0.184", evalScore: "—",   color: "cyan" as const },
    { name: "ft_haiku-support-v2",    base: "claude-haiku-4.5", status: "evaluated", pct: 100, loss: "0.118", evalScore: "94.2", color: "green" as const },
  ];
  return (
    <SidebarBlock label="Linked fine-tune runs">
      <div className="space-y-4 font-mono text-[12px]">
        {runs.map((r) => (
          <div key={r.name}>
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${r.color === "cyan" ? "bg-cyan ring-3 ring-cyan/15" : "bg-green ring-3 ring-green/15"}`} />
              <code className="truncate text-fg">{r.name}</code>
              <span className={`ml-auto text-[10px] uppercase tracking-wider ${r.color === "cyan" ? "text-cyan" : "text-green"}`}>{r.status}</span>
            </div>
            <div className="mt-1.5 text-[11px] text-fg-dim">base · <span className="text-fg-muted">{r.base}</span></div>
            <div className="mt-2 h-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${r.color === "cyan" ? "bg-cyan" : "bg-green"}`} style={{ width: `${r.pct}%` }} />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-fg-muted">
              <span>val loss <span className="mono-num text-fg">{r.loss}</span></span>
              <span>eval <span className="mono-num text-fg">{r.evalScore}</span></span>
            </div>
          </div>
        ))}
      </div>
    </SidebarBlock>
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
    <SidebarBlock label="Export">
      <div className="flex flex-col font-mono text-[12px]">
        {opts.map((o, i) => (
          <a
            key={o.lbl}
            href="#"
            className={`flex items-baseline justify-between py-2.5 hover:text-fg ${i !== 0 ? "border-t border-line" : ""}`}
          >
            <span className="text-fg">{o.lbl}</span>
            <span className="text-[11px] text-fg-dim">{o.desc}</span>
          </a>
        ))}
      </div>
    </SidebarBlock>
  );
}

/* =========================================================================
   FINE-TUNE RUNS SECTION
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

function FineTuneSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Fine-tunes</Eyebrow>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Active runs</h2>
          <p className="mt-1 text-[14px] text-fg-muted">
            <span className="mono-num text-cyan">2</span> running ·{" "}
            <span className="mono-num text-amber">1</span> paused ·{" "}
            <span className="mono-num text-green">1</span> ready to promote
          </p>
        </div>
        <a href="#" className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          New run
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
    <div className="rounded-xl border border-line bg-surface p-6 hover:bg-surface-2">
      <div className="flex items-center gap-2">
        <span className={`size-1.5 rounded-full ring-3 ${stDot}`} />
        <code className="truncate font-mono text-[13px] text-fg">{r.name}</code>
        <span className={`ml-auto font-mono text-[11px] uppercase tracking-wider ${stCls}`}>{r.status}</span>
      </div>
      <div className="mt-2 font-mono text-[11px] text-fg-dim">
        base · <span className="text-fg-muted">{r.base}</span>
      </div>
      <div className="font-mono text-[11px] text-fg-dim">
        dataset · <span className="text-fg-muted">{r.dataset}</span>
      </div>

      <div className="mt-5 h-1.5 overflow-hidden rounded bg-surface-2">
        <span className={`block h-full ${barCls}`} style={{ width: `${r.pct}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-fg-muted">
        <span><span className="mono-num text-fg">{r.pct}%</span> complete</span>
        <span>cost · <span className="mono-num text-fg">{r.cost}</span></span>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-line pt-4 font-mono text-[11px]">
        <span className="text-fg-muted">
          eval score ·{" "}
          <span className={`mono-num ${r.evalScore === "—" ? "text-fg-dim" : "text-fg"}`}>{r.evalScore}</span>
        </span>
        {r.status === "done" ? (
          <button className="rounded-md border border-green/40 bg-green/[0.06] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-green hover:bg-green/[0.10]">
            Promote
          </button>
        ) : r.status === "running" ? (
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] uppercase tracking-wider text-fg-muted hover:bg-surface-2">
            View logs
          </button>
        ) : (
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] uppercase tracking-wider text-fg-muted hover:bg-surface-2">
            Resume
          </button>
        )}
      </div>
    </div>
  );
}
