import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/prompts")({
  component: PromptsPage,
});

function PromptsPage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <Registry />
      <DetailSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Prompts</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">
            Prompts
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            A registry of every prompt your workspace runs in production, with
            versions, evals, and live A/B tests.
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Import
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New prompt
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
      {/* Lead stat — daily evaluations */}
      <div className="flex flex-col gap-6 bg-surface p-8 lg:col-span-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          Last 24 hours
        </span>

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline gap-3">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tighter">
              84.2
            </span>
            <span className="text-[24px] font-medium text-fg-muted tracking-tight">
              k evaluations
            </span>
          </div>
          <p className="text-[14px] text-fg-muted">
            <span className="mono-num text-green">+12%</span> vs previous week.
            Costs down <span className="mono-num text-green">14%</span> via
            cache.
          </p>
        </div>

        {/* Sparkline */}
        <svg
          className="mt-2 h-16 w-full"
          viewBox="0 0 400 64"
          preserveAspectRatio="none"
        >
          <path
            d="M0,48 L40,46 L80,40 L120,38 L160,30 L200,28 L240,22 L280,18 L320,14 L360,10 L400,6"
            fill="none"
            stroke="var(--color-fg-dim)"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Supporting stats stack */}
      <div className="flex flex-col gap-px bg-line">
        <div className="flex flex-1 flex-col gap-2 bg-surface p-6">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Prompts in registry
          </span>
          <span className="mono-num text-[32px] font-semibold leading-none tracking-tighter">
            47
          </span>
          <span className="text-[13px] text-fg-muted">
            <span className="text-green">12 production</span>
            <span className="text-fg-dim"> · </span>
            28 staging
            <span className="text-fg-dim"> · </span>
            7 draft
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-2 bg-surface p-6">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Active A/B tests
          </span>
          <span className="mono-num text-[32px] font-semibold leading-none tracking-tighter text-cyan">
            8
          </span>
          <span className="text-[13px] text-fg-muted">
            412 versions tracked, 18 new this week
          </span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   REGISTRY (filters + table)
   ========================================================================= */

function Registry() {
  return (
    <section className="flex flex-col gap-5">
      <SectionHeader
        eyebrow="Registry"
        title="Prompt catalog"
        sub="14 of 47 prompts shown. Click a row to inspect, version, or A/B test."
      />
      <FilterBar />
      <PromptsTable />
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        {eyebrow}
      </span>
      <h2 className="text-[22px] font-semibold tracking-tight">{title}</h2>
      {sub && <p className="text-[14px] text-fg-muted">{sub}</p>}
    </div>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[
          ["All", "47", true],
          ["production", "12"],
          ["staging", "28"],
          ["draft", "7"],
        ].map(([l, n, a]) => (
          <a
            key={l as string}
            href="#"
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1 text-[13px] font-medium ${
              a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {l}
            <span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>

      <div className="flex max-w-[400px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted">
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-fg-dim"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        Search prompts, variables, models
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">
          /
        </kbd>
      </div>

      <span className="ml-auto font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        workspace · chronark
      </span>
    </div>
  );
}

const PROMPTS: Array<{
  id: string;
  name: string;
  desc: string;
  version: number;
  model: string;
  evals: string;
  success: number;
  cost: string;
  ab?: string;
  owner: string;
  status: "production" | "staging" | "draft";
  expanded?: boolean;
}> = [
  { id: "p_412", name: "support.classify-intent",          desc: "Map incoming support thread to one of 12 intents",       version: 14, model: "claude-haiku-4.5",   evals: "8.2k",  success: 96.4, cost: "$0.84",  ab: "—",          owner: "andreas",  status: "production" },
  { id: "p_411", name: "support.summarize-thread",         desc: "TL;DR for long support threads with key entities",      version: 8,  model: "claude-3.5-sonnet",  evals: "1.8k",  success: 99.1, cost: "$1.84",  ab: "—",          owner: "andreas",  status: "production" },
  { id: "p_410", name: "code.generate-rule-from-nl",       desc: "Compile natural-language firewall description → policy", version: 4,  model: "claude-3.5-sonnet",  evals: "412",   success: 92.8, cost: "$3.42",  ab: "v3 vs v4",   owner: "chronark", status: "production", expanded: true },
  { id: "p_409", name: "code.diff-explain",                desc: "Explain a unified diff in 3 sentences",                  version: 2,  model: "claude-haiku-4.5",   evals: "284",   success: 98.2, cost: "$0.21",  ab: "—",          owner: "chronark", status: "production" },
  { id: "p_408", name: "email.welcome",                    desc: "Welcome email body — name, plan, getting-started",       version: 12, model: "gpt-4o-mini",        evals: "2.4k",  success: 99.6, cost: "$0.18",  ab: "v12 vs v13", owner: "andreas",  status: "production" },
  { id: "p_407", name: "email.usage-warning",              desc: "Usage approaching cap · empathic, action-oriented",      version: 6,  model: "claude-haiku-4.5",   evals: "412",   success: 99.0, cost: "$0.21",  ab: "—",          owner: "andreas",  status: "production" },
  { id: "p_406", name: "policy.draft-from-description",    desc: "Draft a structured policy YAML from prose",              version: 3,  model: "claude-3.5-sonnet",  evals: "84",    success: 84.2, cost: "$1.42",  ab: "—",          owner: "chronark", status: "staging" },
  { id: "p_405", name: "audit.summarize-incident",         desc: "Pull together a 1-paragraph postmortem from events",     version: 5,  model: "claude-3.5-sonnet",  evals: "12",    success: 100,  cost: "$2.84",  ab: "—",          owner: "chronark", status: "production" },
  { id: "p_404", name: "security.classify-attack-pattern", desc: "Bucket suspicious request bursts into known patterns",   version: 7,  model: "claude-haiku-4.5",   evals: "1.2k",  success: 94.1, cost: "$0.42",  ab: "v6 vs v7",   owner: "andreas",  status: "production" },
  { id: "p_403", name: "customer.churn-predict-features",  desc: "Generate feature deltas for churn ML model",             version: 11, model: "gpt-4o-mini",        evals: "8.4k",  success: 92.4, cost: "$0.84",  ab: "—",          owner: "chronark", status: "production" },
  { id: "p_402", name: "docs.tldr-snippet",                desc: "TL;DR a docs page for /assistant context",               version: 9,  model: "claude-haiku-4.5",   evals: "12k",   success: 98.4, cost: "$0.32",  ab: "—",          owner: "andreas",  status: "production" },
  { id: "p_401", name: "billing.draft-dispute-reply",      desc: "Draft polite reply to a billing dispute",                version: 4,  model: "gpt-4o",             evals: "84",    success: 96.4, cost: "$0.84",  ab: "—",          owner: "andreas",  status: "staging" },
  { id: "p_400", name: "rag.rerank-snippets",              desc: "Rerank top-k snippets given a user query · 1-of-N",      version: 2,  model: "command-r-plus",     evals: "8.4k",  success: 99.2, cost: "$0.42",  ab: "v1 vs v2",   owner: "chronark", status: "production" },
  { id: "p_399", name: "tools.choose-action",              desc: "Pick a tool from registry given a step plan",            version: 6,  model: "claude-3.5-sonnet",  evals: "412",   success: 91.8, cost: "$1.21",  ab: "—",          owner: "chronark", status: "draft" },
];

function PromptsTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[1.6fr_80px_1fr_90px_90px_90px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>Prompt</span>
        <span className="text-right">Version</span>
        <span>Model</span>
        <span className="text-right">Evals · 24h</span>
        <span className="text-right">Success</span>
        <span className="text-right">Status</span>
      </div>

      {PROMPTS.map((p) => (
        <div key={p.id}>
          <PromptRow p={p} />
          {p.expanded && <ExpandedPrompt p={p} />}
        </div>
      ))}

      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
        <span>Showing 14 of 47 prompts</span>
        <div className="flex gap-1">
          {["←", "1", "2", "3", "4", "→"].map((p, i) => (
            <a
              key={p + i}
              href="#"
              className={`rounded border px-2.5 py-0.5 font-mono text-[11px] ${
                i === 1
                  ? "border-fg bg-fg text-canvas"
                  : "border-line-strong bg-surface text-fg-muted hover:text-fg"
              }`}
            >
              {p}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function PromptRow({ p }: { p: typeof PROMPTS[number] }) {
  const stCls =
    p.status === "production"
      ? "text-green"
      : p.status === "staging"
      ? "text-cyan"
      : "text-fg-dim";
  const stDot =
    p.status === "production"
      ? "bg-green"
      : p.status === "staging"
      ? "bg-cyan"
      : "bg-fg-dim";
  return (
    <div
      className={`grid grid-cols-[1.6fr_80px_1fr_90px_90px_90px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2 ${
        p.expanded ? "bg-surface-2" : ""
      }`}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className={`size-1.5 rounded-full ${stDot}`} />
          <code className="truncate font-mono text-[13px] font-medium text-fg">
            {p.name}
          </code>
          {p.ab && p.ab !== "—" && (
            <span className="rounded border border-cyan/30 bg-cyan/[0.04] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
              A/B
            </span>
          )}
        </div>
        <div className="mt-1 truncate text-[12px] text-fg-muted">{p.desc}</div>
      </div>

      <span className="mono-num text-right text-[13px] text-fg">v{p.version}</span>
      <span className="truncate font-mono text-[12px] text-cyan">{p.model}</span>
      <span className="mono-num text-right text-[13px] text-fg-muted">{p.evals}</span>
      <span
        className={`mono-num text-right text-[13px] ${
          p.success < 90
            ? "text-amber"
            : p.success > 99
            ? "text-green"
            : "text-fg"
        }`}
      >
        {p.success.toFixed(1)}%
      </span>
      <span
        className={`text-right font-mono text-[11px] uppercase tracking-wider ${stCls}`}
      >
        {p.status}
      </span>
    </div>
  );
}

/* =========================================================================
   EXPANDED PROMPT — DETAIL SECTION
   ========================================================================= */

function DetailSection() {
  const p = PROMPTS.find((x) => x.expanded)!;
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Inspecting"
        title={p.name}
        sub={p.desc}
      />
      <ExpandedPrompt p={p} compact />
    </section>
  );
}

function ExpandedPrompt({
  p,
  compact = false,
}: {
  p: typeof PROMPTS[number];
  compact?: boolean;
}) {
  // When rendered inside the registry table, keep a slim layout.
  if (!compact) {
    return (
      <div className="border-t border-line bg-canvas px-6 py-5 text-[12px] text-fg-muted">
        Open the dedicated panel below for full details.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
      <div className="flex flex-col gap-6">
        <PromptPreview p={p} />
        <Variables />
        <EvalSuite />
        <VersionHistory />
      </div>
      <aside className="flex flex-col gap-6">
        <BoundModel p={p} />
        <ABTest />
        <RecentEvals />
        <UsedBy />
      </aside>
    </div>
  );
}

function Card({
  eyebrow,
  title,
  meta,
  children,
}: {
  eyebrow: string;
  title?: string;
  meta?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            {eyebrow}
          </span>
          {title && (
            <span className="text-[15px] font-medium text-fg">{title}</span>
          )}
        </div>
        {meta && <div className="shrink-0">{meta}</div>}
      </div>
      {children}
    </div>
  );
}

const VERSIONS = [
  { v: 4, ts: "2d ago",  author: "chronark", note: "Add `target_state` slot · simplify constraint examples" },
  { v: 3, ts: "1w ago",  author: "chronark", note: "Lower temperature 0.4 → 0.2 · improved JSON validity" },
  { v: 2, ts: "2w ago",  author: "andreas",  note: "Switch from Markdown output to YAML · downstream parser" },
  { v: 1, ts: "1mo ago", author: "andreas",  note: "Initial draft · 1-shot example only" },
  { v: 0, ts: "1mo ago", author: "andreas",  note: "Imported from sandbox · v0 baseline" },
];

function VersionHistory() {
  return (
    <Card
      eyebrow="History"
      title="Versions"
      meta={
        <span className="font-mono text-[11px] text-fg-muted">
          5 of 12 · current{" "}
          <span className="text-fg mono-num">v4</span>
        </span>
      }
    >
      <div className="px-6 py-2">
        {VERSIONS.map((v, i) => (
          <div
            key={v.v}
            className="grid grid-cols-[60px_80px_100px_1fr_60px] items-center gap-4 border-t border-line py-3 first:border-t-0 font-mono text-[12px]"
          >
            <span
              className={`mono-num ${
                i === 0
                  ? "rounded-full border border-cyan/40 bg-cyan/[0.06] px-2 py-0.5 text-center text-cyan"
                  : "text-fg-muted"
              }`}
            >
              v{v.v}
            </span>
            <span className="text-fg-dim">{v.ts}</span>
            <span className="text-fg-muted">{v.author}</span>
            <span className="truncate text-fg">{v.note}</span>
            <a href="#" className="text-right text-[11px] text-fg-muted hover:text-fg">
              diff →
            </a>
          </div>
        ))}
      </div>
    </Card>
  );
}

function PromptPreview({ p }: { p: typeof PROMPTS[number] }) {
  return (
    <Card
      eyebrow="Latest version"
      title={`${p.name}@v${p.version}`}
      meta={
        <div className="flex items-center gap-1 font-mono text-[11px]">
          <button className="rounded border border-fg/40 bg-surface px-2.5 py-1 text-fg">
            prompt
          </button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">
            system
          </button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">
            examples
          </button>
        </div>
      }
    >
      <pre className="overflow-x-auto px-6 py-5 font-mono text-[12px] leading-[1.7] text-fg-muted">
{`You are a security engineer at unkey. Compile the user's
firewall description into a structured policy YAML.

Inputs:
  description: `}<span className="text-cyan">{`{{description}}`}</span>{`
  target_state: `}<span className="text-cyan">{`{{target_state}}`}</span>{`   `}<span className="text-fg-dim"># shadow | enforce</span>{`
  workspace_id: `}<span className="text-cyan">{`{{workspace_id}}`}</span>{`

Output schema:
  id:         "wf_XXXXX"
  name:       short title
  state:      same as target_state
  priority:   integer in [0, 1000]
  when:
    - { match: { path: REGEX } }
    - { rate: { of: source.ip, threshold: "200/min" } }
  then:
    action:   `}<span className="text-amber">{`block | challenge | ratelimit`}</span>{`
    response: { status: int, body: object }

Constraints:
  - Output ONLY valid YAML. No commentary.
  - If `}<span className="text-cyan">{`{{description}}`}</span>{` is ambiguous, pick the most
    conservative interpretation (challenge over block).
  - Always include audit + slack#sec-alerts emit.

`}<span className="text-fg-dim">{`# 1-shot example removed for brevity (87 tokens cached)`}</span>{`
`}
      </pre>
    </Card>
  );
}

function Variables() {
  const vars = [
    { name: "description",  type: "string", req: true,  ex: "Block bursts on /v1/keys.* > 200/min from non-browsers" },
    { name: "target_state", type: "enum",   req: true,  ex: "shadow" },
    { name: "workspace_id", type: "string", req: true,  ex: "ws_4xKf2pNm" },
    { name: "examples_n",   type: "int",    req: false, ex: "1" },
  ];
  return (
    <Card
      eyebrow="Schema"
      title="Variables"
      meta={
        <span className="font-mono text-[11px] text-fg-muted">
          4 declared · 3 required
        </span>
      }
    >
      <div className="px-6 pb-2">
        {vars.map((v) => (
          <div
            key={v.name}
            className="grid grid-cols-[160px_80px_80px_1fr] items-center gap-4 border-t border-line py-3 first:border-t-0 font-mono text-[12px]"
          >
            <code className="text-fg">{v.name}</code>
            <span className="text-fg-muted">{v.type}</span>
            <span className={v.req ? "text-amber" : "text-fg-dim"}>
              {v.req ? "required" : "optional"}
            </span>
            <span className="truncate text-fg-muted">{v.ex}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

const TEST_CASES = [
  { id: "tc_01", name: "burst on keys endpoint",       pass: true,  ms: 1842 },
  { id: "tc_02", name: "block sanctioned regions",     pass: true,  ms: 1218 },
  { id: "tc_03", name: "challenge missing UA",         pass: true,  ms: 1124 },
  { id: "tc_04", name: "ratelimit per-key auth fails", pass: true,  ms: 1418 },
  { id: "tc_05", name: "block path traversal",         pass: true,  ms:  982 },
  { id: "tc_06", name: "ambiguous · 'be safe'",        pass: false, ms: 1842 },
  { id: "tc_07", name: "ASN reputation < 30",          pass: true,  ms: 1242 },
  { id: "tc_08", name: "body size cap > 4MB",          pass: true,  ms: 1142 },
  { id: "tc_09", name: "geo-IP allow list",            pass: true,  ms: 1184 },
  { id: "tc_10", name: "shadow then enforce",          pass: true,  ms: 1284 },
  { id: "tc_11", name: "TTL on response cache",        pass: false, ms: 1542 },
  { id: "tc_12", name: "schema · valid YAML output",   pass: true,  ms: 1018 },
];

function EvalSuite() {
  const passed = TEST_CASES.filter((t) => t.pass).length;
  const rate = (passed / TEST_CASES.length) * 100;
  return (
    <Card
      eyebrow="Quality"
      title="Eval suite"
      meta={
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="text-fg-muted">
            <span className="text-green mono-num">{passed}</span>
            <span className="text-fg-dim"> / </span>
            <span className="mono-num">{TEST_CASES.length}</span> passed ·{" "}
            <span className="mono-num">{rate.toFixed(0)}%</span>
          </span>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1 uppercase tracking-wider text-fg-muted hover:text-fg">
            run all
          </button>
        </div>
      }
    >
      <div className="px-6 pb-2">
        {TEST_CASES.map((t) => (
          <div
            key={t.id}
            className="grid grid-cols-[80px_1fr_80px_80px] items-center gap-4 border-t border-line py-3 first:border-t-0 font-mono text-[12px]"
          >
            <code className="text-fg-dim">{t.id}</code>
            <span className="truncate text-fg">{t.name}</span>
            <span className="mono-num text-right text-fg-muted">{t.ms}ms</span>
            <span
              className={`text-right text-[11px] uppercase tracking-wider ${
                t.pass ? "text-green" : "text-red"
              }`}
            >
              {t.pass ? "pass" : "fail"}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* =========================================================================
   SIDEBAR
   ========================================================================= */

function BoundModel({ p }: { p: typeof PROMPTS[number] }) {
  const rows = [
    ["model", <span className="text-cyan">{p.model}</span>],
    ["temperature", <span className="mono-num text-fg">0.20</span>],
    ["max_tokens", <span className="mono-num text-fg">1024</span>],
    ["top_p", <span className="mono-num text-fg">0.95</span>],
    ["cache", <span className="text-green">enabled · 87t</span>],
  ] as const;
  return (
    <Card eyebrow="Runtime" title="Bound model">
      <div className="px-6 py-2">
        {rows.map(([k, v], i) => (
          <div
            key={i}
            className="flex items-center justify-between border-t border-line py-3 first:border-t-0 font-mono text-[12px]"
          >
            <span className="text-fg-muted">{k}</span>
            {v}
          </div>
        ))}
      </div>
    </Card>
  );
}

function ABTest() {
  return (
    <Card
      eyebrow="Experiment"
      title="A/B test"
      meta={
        <span className="rounded-full border border-cyan/30 bg-cyan/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan">
          live
        </span>
      }
    >
      <div className="flex flex-col gap-3 px-6 py-5 font-mono text-[12px]">
        <div className="rounded-lg border border-line bg-surface-2 px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="text-fg-muted">control · v3</span>
            <span className="mono-num text-fg">50%</span>
          </div>
          <div className="mt-2 flex items-baseline justify-between text-[11px]">
            <span className="text-fg-dim">success</span>
            <span className="mono-num text-fg">90.2%</span>
          </div>
        </div>

        <div className="rounded-lg border border-cyan/30 bg-cyan/[0.04] px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="text-cyan">candidate · v4</span>
            <span className="mono-num text-fg">50%</span>
          </div>
          <div className="mt-2 flex items-baseline justify-between text-[11px]">
            <span className="text-fg-dim">success</span>
            <span className="mono-num text-cyan">94.8% (+4.6)</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line pt-3 text-[11px] text-fg-muted">
          <div className="flex items-center justify-between">
            <span>metric</span>
            <span className="text-fg">success-rate</span>
          </div>
          <div className="flex items-center justify-between">
            <span>significance</span>
            <span className="text-green">p &lt; 0.01</span>
          </div>
          <div className="flex items-center justify-between">
            <span>elapsed</span>
            <span className="text-fg">3d 12h · 412 evals</span>
          </div>
        </div>

        <button className="mt-1 w-full rounded-md border border-cyan/40 bg-cyan/[0.06] py-2 text-[12px] font-semibold text-cyan hover:bg-cyan/[0.10]">
          Promote v4 to 100%
        </button>
      </div>
    </Card>
  );
}

const RECENT_EVALS = [
  { ts: "now", input: "Block bursts on /v1/keys when from low-rep ASN…", output: "id: wf_03kx · state: enforce · action: block", rating: "good" },
  { ts: "12s", input: "Challenge requests with empty UA on POST routes", output: "id: wf_022b · action: challenge · 1.1ms",       rating: "good" },
  { ts: "1m",  input: "Block path traversal heuristics",                 output: "id: wf_012d · regex /(\\.{2}|%2e%2e)/",          rating: "good" },
  { ts: "8m",  input: "Be safe with EU users",                            output: "FAIL · ambiguous",                                rating: "bad"  },
  { ts: "12m", input: "Ratelimit auth fails per-key > 10/m",              output: "id: wf_017c · ratelimit 10/m",                   rating: "good" },
];

function RecentEvals() {
  return (
    <Card eyebrow="Live" title="Recent evaluations">
      <div className="px-6 py-2 font-mono text-[12px]">
        {RECENT_EVALS.map((e, i) => (
          <div
            key={i}
            className="flex flex-col gap-1 border-t border-line py-3 first:border-t-0"
          >
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="text-fg-dim">{e.ts}</span>
              <span
                className={`rounded-full px-1.5 py-px text-[10px] uppercase tracking-wider ${
                  e.rating === "good"
                    ? "border border-green/30 bg-green/[0.04] text-green"
                    : "border border-red/30 bg-red/[0.04] text-red"
                }`}
              >
                {e.rating}
              </span>
            </div>
            <div className="truncate text-fg-muted">{e.input}</div>
            <div className="truncate text-[11px] text-fg-dim">→ {e.output}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function UsedBy() {
  const services = [
    { name: "production-api",             env: "production", calls: "412/d" },
    { name: "assistant-rules-translator", env: "production", calls: "84/d"  },
    { name: "internal-deploy-bot",        env: "production", calls: "12/d"  },
  ];
  return (
    <Card eyebrow="Consumers" title="Used by">
      <div className="flex flex-col gap-2 px-6 py-5">
        {services.map((s) => (
          <Link
            key={s.name}
            to="/v2/api"
            className="flex items-center gap-3 rounded-lg border border-line bg-surface-2 px-3 py-2.5 hover:bg-line"
          >
            <span className="size-1.5 rounded-full bg-green" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium">{s.name}</div>
              <div className="font-mono text-[11px] text-fg-dim">
                {s.env} · {s.calls}
              </div>
            </div>
            <span className="text-fg-dim">→</span>
          </Link>
        ))}
      </div>
    </Card>
  );
}
