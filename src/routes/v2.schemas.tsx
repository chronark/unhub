import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/schemas")({
  component: SchemasPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function SchemasPage() {
  return (
    <div className="space-y-16 pb-20">
      <Header />
      <HeroInsight />
      <CandidateReview />
      <RegistryBrowser />
      <CompatibilityEvolution />
      <LintingRules />
      <CrossLanguageMatrix />
      <AiMigration />
    </div>
  );
}

/* =========================================================================
   Eyebrow label — small uppercase section header used throughout
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </div>
  );
}

/* =========================================================================
   1. HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-6 flex items-center gap-2 text-[13px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Schemas</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">Schemas</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            One registry for every event, stream, and API contract — versioned, lint-checked, and code-generated for every consumer.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Compare versions</button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Lint config</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Register schema</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   2. HERO INSIGHT — the one thing that matters today
   ========================================================================= */

function HeroInsight() {
  return (
    <section>
      <Eyebrow>Today</Eyebrow>
      <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="bg-surface p-8">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">Awaiting review</span>
          </div>
          <div className="mono-num mt-5 text-[34px] font-semibold tracking-tight text-fg">4</div>
          <h2 className="mt-1 text-[18px] font-semibold leading-snug">
            Breaking changes blocking promotion
          </h2>
          <p className="mt-2 max-w-md text-[14px] leading-relaxed text-fg-muted">
            Four shadow schemas have failed compatibility checks. They cannot ship to production until consumers migrate or the changes are reverted.
          </p>
          <a href="#candidate" className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-cyan hover:underline">
            Review candidates
            <span aria-hidden>→</span>
          </a>
        </div>
        <div className="bg-surface p-8">
          <Eyebrow>Registry</Eyebrow>
          <div className="mono-num mt-4 text-[34px] font-semibold tracking-tight">142</div>
          <div className="mt-1 text-[14px] text-fg-muted">schemas across 28 subjects</div>
          <div className="mt-6 grid grid-cols-2 gap-y-2 text-[13px]">
            <span className="text-fg-muted">Versions tracked</span>
            <span className="mono-num text-right text-fg">1,284</span>
            <span className="text-fg-muted">Avg per schema</span>
            <span className="mono-num text-right text-fg">9.0</span>
            <span className="text-fg-muted">Added · 30d</span>
            <span className="mono-num text-right text-green">+12</span>
          </div>
        </div>
        <div className="bg-surface p-8">
          <Eyebrow>Compatibility · 24h</Eyebrow>
          <div className="mt-4 flex items-baseline gap-2">
            <div className="mono-num text-[34px] font-semibold tracking-tight text-green">408</div>
            <div className="text-[14px] text-fg-muted">/ 412 pass</div>
          </div>
          <div className="mt-1 text-[14px] text-amber">4 failed checks</div>
          <div className="mt-6 grid grid-cols-2 gap-y-2 text-[13px]">
            <span className="text-fg-muted">Lint violations</span>
            <span className="mono-num text-right text-amber">4</span>
            <span className="text-fg-muted">Active rules</span>
            <span className="mono-num text-right text-fg">11 / 12</span>
            <span className="text-fg-muted">Breaking · 6mo</span>
            <span className="mono-num text-right text-green">↓ 14pp</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   3. CANDIDATE REVIEW — Selected schema (key.created.v3)
   ========================================================================= */

function CandidateReview() {
  return (
    <section id="candidate" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Candidate review</Eyebrow>
          <h2 className="mt-2 text-[24px] font-semibold tracking-tight">key.created.v3</h2>
          <p className="mt-1 text-[14px] text-fg-muted">
            Shadow candidate · introduces 1 breaking change to <span className="font-mono text-fg">events / unkey-events</span>.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">Re-run compat checks</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-1.5 text-[13px] font-medium text-amber hover:bg-amber/10">Request changes</button>
          <button disabled className="cursor-not-allowed rounded-md border border-green/25 bg-green/[0.04] px-3.5 py-1.5 text-[13px] font-medium text-green/60">Promote to production</button>
        </div>
      </div>

      <CandidateMeta />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-8">
          <SchemaSource />
          <DiffViewer />
          <CompatibilityResults />
        </div>
        <div className="space-y-8">
          <PromotionChecklist />
          <Consumers />
          <VersionHistory />
          <CodeGen />
        </div>
      </div>
    </section>
  );
}

function CandidateMeta() {
  return (
    <div className="rounded-xl border border-cyan/30 bg-cyan/[0.03] px-6 py-5">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px]">
        <span className="inline-flex items-center gap-2">
          <span className="rounded-full border border-cyan/30 bg-cyan/[0.08] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">Shadow</span>
          <span className="rounded border border-blue/30 bg-blue/[0.04] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-blue">Protobuf</span>
          <span className="rounded border border-red/30 bg-red/[0.04] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-red">1 breaking</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-fg-muted">
          <img src={A.chronark} alt="" className="!size-4 rounded-full" />
          <span>chronark</span>
        </span>
        <span className="text-fg-muted">Published 4h ago</span>
        <span className="text-fg-muted">v2 → v3 · 1 field type narrowed</span>
      </div>
    </div>
  );
}

/* ---------- Schema source ---------- */

function SchemaSource() {
  type Tok = { t: string; cls?: string };
  const lines: Tok[][] = [
    [{ t: "syntax", cls: "text-purple" }, { t: " = " }, { t: "\"proto3\"", cls: "text-amber" }, { t: ";" }],
    [],
    [{ t: "package", cls: "text-purple" }, { t: " unkey.events.v3" }, { t: ";" }],
    [],
    [{ t: "import", cls: "text-purple" }, { t: " " }, { t: "\"google/protobuf/timestamp.proto\"", cls: "text-amber" }, { t: ";" }],
    [{ t: "import", cls: "text-purple" }, { t: " " }, { t: "\"unkey/common.proto\"", cls: "text-amber" }, { t: ";" }],
    [],
    [{ t: "// Emitted whenever a new API key is provisioned.", cls: "text-fg-dim" }],
    [{ t: "message", cls: "text-purple" }, { t: " " }, { t: "KeyCreated", cls: "text-cyan" }, { t: " {" }],
    [{ t: "  string", cls: "text-blue" }, { t: " key_id = " }, { t: "1", cls: "text-amber" }, { t: ";" }],
    [{ t: "  string", cls: "text-blue" }, { t: " api_id = " }, { t: "2", cls: "text-amber" }, { t: ";" }],
    [{ t: "  string", cls: "text-blue" }, { t: " workspace_id = " }, { t: "3", cls: "text-amber" }, { t: ";" }],
    [{ t: "  string", cls: "text-blue" }, { t: " identity_id = " }, { t: "4", cls: "text-amber" }, { t: ";" }],
    [{ t: "  google.protobuf.Timestamp", cls: "text-cyan" }, { t: " created_at = " }, { t: "5", cls: "text-amber" }, { t: ";" }],
    [{ t: "  // BREAKING (v3): expires changed from int64 → Timestamp", cls: "text-red" }],
    [{ t: "  google.protobuf.Timestamp", cls: "text-cyan" }, { t: " expires_at = " }, { t: "6", cls: "text-amber" }, { t: ";" }],
    [{ t: "  KeyState", cls: "text-cyan" }, { t: " state = " }, { t: "7", cls: "text-amber" }, { t: ";" }],
    [{ t: "  repeated", cls: "text-purple" }, { t: " " }, { t: "string", cls: "text-blue" }, { t: " roles = " }, { t: "8", cls: "text-amber" }, { t: ";" }],
    [{ t: "  repeated", cls: "text-purple" }, { t: " " }, { t: "string", cls: "text-blue" }, { t: " policies = " }, { t: "9", cls: "text-amber" }, { t: ";" }],
    [{ t: "  map", cls: "text-purple" }, { t: "<" }, { t: "string", cls: "text-blue" }, { t: ", " }, { t: "string", cls: "text-blue" }, { t: "> meta = " }, { t: "10", cls: "text-amber" }, { t: ";" }],
    [{ t: "}" }],
    [],
    [{ t: "enum", cls: "text-purple" }, { t: " " }, { t: "KeyState", cls: "text-cyan" }, { t: " {" }],
    [{ t: "  KEY_STATE_UNSPECIFIED = " }, { t: "0", cls: "text-amber" }, { t: ";" }],
    [{ t: "  KEY_STATE_ENABLED = " }, { t: "1", cls: "text-amber" }, { t: ";" }],
    [{ t: "  KEY_STATE_DISABLED = " }, { t: "2", cls: "text-amber" }, { t: ";" }],
    [{ t: "  KEY_STATE_EXPIRED = " }, { t: "3", cls: "text-amber" }, { t: ";" }],
    [{ t: "}" }],
  ];
  return (
    <div>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Source</Eyebrow>
          <div className="mt-1.5 font-mono text-[14px] text-fg">key.created.v3.proto</div>
        </div>
        <div className="flex items-center gap-3 text-[12px] text-fg-muted">
          <a href="#" className="hover:text-fg">Download</a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="hover:text-fg">Open in /app/build</a>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface px-4 py-4 font-mono text-[12px] leading-[1.75]">
        {lines.map((line, i) => (
          <div key={i} className="grid grid-cols-[28px_1fr] items-baseline gap-3">
            <span className="select-none text-right font-mono text-[10px] text-fg-dim/70">{i + 1}</span>
            <code className="whitespace-pre">
              {line.length === 0 ? " " : line.map((tok, j) => (
                <span key={j} className={tok.cls ?? "text-fg-muted"}>{tok.t}</span>
              ))}
            </code>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Diff viewer ---------- */

function DiffViewer() {
  return (
    <div>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Diff</Eyebrow>
          <div className="mt-1.5 text-[14px] text-fg">v2 → v3</div>
        </div>
        <div className="flex gap-3 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-red/40" />removed</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-green/40" />added</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-amber/40" />breaking</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
        <div className="bg-surface">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-red/80">v2 · prior</span>
            <span className="font-mono text-[10px] text-fg-dim">key.created.v2.proto</span>
          </div>
          <div className="px-2 py-3 font-mono text-[11px] leading-[1.85]">
            <DiffLine n="9">message KeyCreated {"{"}</DiffLine>
            <DiffLine n="10">  string key_id = 1;</DiffLine>
            <DiffLine n="11">  string api_id = 2;</DiffLine>
            <DiffLine n="12">  string workspace_id = 3;</DiffLine>
            <DiffLine n="13" tone="red">  string identity = 4;</DiffLine>
            <DiffLine n="14">  Timestamp created_at = 5;</DiffLine>
            <DiffLine n="15" tone="red" highlight>  int64 expires = 6;</DiffLine>
            <DiffLine n="16" tone="red">  bool enabled = 7;</DiffLine>
            <DiffLine n="17">  repeated string roles = 8;</DiffLine>
            <DiffLine n="18" tone="red">  string meta = 9;</DiffLine>
            <DiffLine n="19">{"}"}</DiffLine>
          </div>
        </div>
        <div className="bg-surface">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-green/80">v3 · candidate</span>
            <span className="font-mono text-[10px] text-fg-dim">key.created.v3.proto</span>
          </div>
          <div className="px-2 py-3 font-mono text-[11px] leading-[1.85]">
            <DiffLine n="9">message KeyCreated {"{"}</DiffLine>
            <DiffLine n="10">  string key_id = 1;</DiffLine>
            <DiffLine n="11">  string api_id = 2;</DiffLine>
            <DiffLine n="12">  string workspace_id = 3;</DiffLine>
            <DiffLine n="13" tone="green">  string identity_id = 4;</DiffLine>
            <DiffLine n="14">  Timestamp created_at = 5;</DiffLine>
            <DiffLine n="15" tone="green" highlight>  Timestamp expires_at = 6;</DiffLine>
            <DiffLine n="16" tone="green">  KeyState state = 7;</DiffLine>
            <DiffLine n="17">  repeated string roles = 8;</DiffLine>
            <DiffLine n="18" tone="green">  map&lt;string, string&gt; meta = 10;</DiffLine>
            <DiffLine n="19">{"}"}</DiffLine>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <Callout tone="red">
          <strong>Breaking</strong> · field <code className="font-mono">expires</code> changed type <code className="font-mono">int64</code> → <code className="font-mono">Timestamp</code>. Field number 6 reused with incompatible type — protobuf decoders <strong>will</strong> fail on legacy payloads.
        </Callout>
        <Callout tone="amber">
          <strong>Potentially breaking</strong> · <code className="font-mono">enabled: bool</code> replaced by <code className="font-mono">state: enum</code>. Decoders strict on field name will silently drop data.
        </Callout>
        <Callout tone="amber">
          <strong>Potentially breaking</strong> · <code className="font-mono">meta</code> changed from <code className="font-mono">string</code> to <code className="font-mono">map</code>; field number bumped 9 → 10.
        </Callout>
      </div>
    </div>
  );
}

function DiffLine({ n, tone, highlight, children }: { n: string; tone?: "red" | "green" | "amber"; highlight?: boolean; children: React.ReactNode }) {
  const cls =
    tone === "red"
      ? `bg-red/[0.06] text-red/90 ${highlight ? "bg-red/[0.14] [box-shadow:inset_2px_0_0_var(--color-red)]" : ""}`
      : tone === "green"
      ? `bg-green/[0.06] text-green/90 ${highlight ? "bg-green/[0.14] [box-shadow:inset_2px_0_0_var(--color-green)]" : ""}`
      : tone === "amber"
      ? `bg-amber/[0.06] text-amber/90 ${highlight ? "bg-amber/[0.14] [box-shadow:inset_2px_0_0_var(--color-amber)]" : ""}`
      : "text-fg-muted";
  return (
    <div className={`grid grid-cols-[28px_1fr] items-baseline gap-2 px-1 ${cls}`}>
      <span className="select-none text-right font-mono text-[10px] text-fg-dim/70">{n}</span>
      <code className="whitespace-pre">{children}</code>
    </div>
  );
}

function Callout({ tone, children }: { tone: "red" | "amber"; children: React.ReactNode }) {
  const cls =
    tone === "red"
      ? "border-red/40 bg-red/[0.05] text-red/90"
      : "border-amber/40 bg-amber/[0.05] text-amber/90";
  return (
    <div className={`rounded-lg border px-4 py-2.5 text-[12px] leading-relaxed ${cls}`}>
      {children}
    </div>
  );
}

/* ---------- Compatibility test results ---------- */

function CompatibilityResults() {
  type Result = { sample: string; size: string; tsBack: boolean; tsFwd: boolean; goBack: boolean; goFwd: boolean; pyBack: boolean; pyFwd: boolean };
  const rows: Result[] = [
    { sample: "key.created.v1 · payload", size: "184 B", tsBack: true, tsFwd: false, goBack: true, goFwd: false, pyBack: true, pyFwd: false },
    { sample: "key.created.v2 · payload", size: "212 B", tsBack: true, tsFwd: false, goBack: true, goFwd: false, pyBack: true, pyFwd: false },
    { sample: "key.created.v3 · canonical", size: "246 B", tsBack: true, tsFwd: true, goBack: true, goFwd: true, pyBack: true, pyFwd: true },
    { sample: "v2 · expires=null edge case", size: "194 B", tsBack: true, tsFwd: false, goBack: false, goFwd: false, pyBack: true, pyFwd: false },
    { sample: "v2 · meta=empty edge case", size: "180 B", tsBack: true, tsFwd: false, goBack: true, goFwd: false, pyBack: false, pyFwd: false },
    { sample: "v3 · enterprise · large meta", size: "4.2 KB", tsBack: true, tsFwd: true, goBack: true, goFwd: true, pyBack: true, pyFwd: true },
  ];
  const cell = (v: boolean) => v
    ? <span className="grid size-5 place-items-center rounded-sm bg-green/15 font-mono text-[11px] text-green">✓</span>
    : <span className="grid size-5 place-items-center rounded-sm bg-red/15 font-mono text-[11px] text-red">✕</span>;
  return (
    <div>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Compatibility tests</Eyebrow>
          <div className="mt-1.5 text-[14px] text-fg">26 of 36 pass</div>
        </div>
        <div className="font-mono text-[11px] text-fg-muted">6 samples · backward + forward · 3 consumers</div>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_60px_repeat(6,minmax(0,1fr))] gap-2 border-b border-line px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
          <span>sample</span>
          <span className="text-right">size</span>
          <span className="text-center">ts ←</span>
          <span className="text-center">ts →</span>
          <span className="text-center">go ←</span>
          <span className="text-center">go →</span>
          <span className="text-center">py ←</span>
          <span className="text-center">py →</span>
        </div>
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[1.6fr_60px_repeat(6,minmax(0,1fr))] items-center gap-2 border-t border-line px-5 py-3 text-[12px] hover:bg-surface-2">
            <span className="truncate font-mono text-fg-muted">{r.sample}</span>
            <span className="mono-num text-right font-mono text-[11px] text-fg-dim">{r.size}</span>
            <span className="flex justify-center">{cell(r.tsBack)}</span>
            <span className="flex justify-center">{cell(r.tsFwd)}</span>
            <span className="flex justify-center">{cell(r.goBack)}</span>
            <span className="flex justify-center">{cell(r.goFwd)}</span>
            <span className="flex justify-center">{cell(r.pyBack)}</span>
            <span className="flex justify-center">{cell(r.pyFwd)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Promotion checklist ---------- */

function PromotionChecklist() {
  const checks: Array<{ k: string; v: string; pass: boolean }> = [
    { k: "Compatibility check", v: "BACKWARD passes for production consumers", pass: true },
    { k: "Consumer notification", v: "7d notice emitted · 5/7 acknowledged", pass: false },
    { k: "Code-gen published", v: "TS · Go · Python · Rust shipped · Java behind", pass: false },
    { k: "Integration test", v: "Regression suite passing across 3 consumers", pass: true },
  ];
  return (
    <div>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Promotion checklist</Eyebrow>
          <div className="mt-1.5 text-[14px] text-amber">2 of 4 pending · cannot promote</div>
        </div>
      </div>
      <div className="space-y-2">
        {checks.map((c) => (
          <div key={c.k} className={`flex items-start gap-3 rounded-lg border px-4 py-3 ${c.pass ? "border-green/25 bg-green/[0.03]" : "border-amber/25 bg-amber/[0.03]"}`}>
            <span className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded-full font-mono text-[10px] ${c.pass ? "bg-green text-canvas" : "border border-amber/40 bg-amber/[0.10] text-amber"}`}>{c.pass ? "✓" : "·"}</span>
            <div className="min-w-0 flex-1">
              <div className={`text-[13px] font-medium ${c.pass ? "text-green" : "text-amber"}`}>{c.k}</div>
              <div className="mt-0.5 text-[12px] text-fg-muted">{c.v}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Consumers ---------- */

function Consumers() {
  type Cons = { name: string; kind: "subscriber" | "stream" | "function"; pin: string; needsMig: boolean; href: "/v2/queues" | "/v2/functions" | "/v2/workflows" };
  const consumers: Cons[] = [
    { name: "verifications-aggregator", kind: "stream", pin: "v3", needsMig: false, href: "/v2/queues" },
    { name: "audit-emit-worker", kind: "subscriber", pin: "v2", needsMig: true, href: "/v2/queues" },
    { name: "billing-events-rollup", kind: "stream", pin: "v3", needsMig: false, href: "/v2/queues" },
    { name: "ai-inference-tagger", kind: "function", pin: "v2", needsMig: true, href: "/v2/functions" },
    { name: "key-lifecycle-fn", kind: "function", pin: "v3", needsMig: false, href: "/v2/functions" },
    { name: "webhook-dispatch", kind: "function", pin: "v2", needsMig: true, href: "/v2/workflows" },
    { name: "search-reindex-worker", kind: "subscriber", pin: "v2", needsMig: true, href: "/v2/queues" },
  ];
  const needCount = consumers.filter((c) => c.needsMig).length;
  return (
    <div>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Consumers</Eyebrow>
          <div className="mt-1.5 text-[14px] text-fg">{consumers.length} pinned · <span className="text-amber">{needCount} need migration</span></div>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {consumers.map((c, i) => (
          <Link
            key={c.name}
            to={c.href}
            className={`flex items-center gap-3 px-4 py-3 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <span className={`size-1.5 shrink-0 rounded-full ${c.needsMig ? "bg-amber" : "bg-green"}`} />
            <code className="min-w-0 flex-1 truncate font-mono text-[12px] text-fg">{c.name}</code>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">{c.kind}</span>
            <span className={`mono-num font-mono text-[11px] ${c.pin === "v3" ? "text-green" : "text-amber"}`}>pin {c.pin}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ---------- Version history ---------- */

type VersionEntry = {
  v: string;
  date: string;
  author: string;
  av: string;
  summary: string;
  verdict: "PASS" | "BREAKING";
  current?: boolean;
  candidate?: boolean;
};

const HISTORY: VersionEntry[] = [
  { v: "v3", date: "May 01 · 4h ago", author: "chronark", av: A.chronark, summary: "expires → expires_at (Timestamp), enabled → state enum, meta → map", verdict: "BREAKING", candidate: true },
  { v: "v2.4", date: "Apr 18", author: "perkinsjr", av: A.perkinsjr, summary: "Added optional roles[] field", verdict: "PASS", current: true },
  { v: "v2.3", date: "Apr 02", author: "ogzhanolguncu", av: A.ogzhan, summary: "Added optional policies[] field", verdict: "PASS" },
  { v: "v2.2", date: "Mar 18", author: "chronark", av: A.chronark, summary: "Field documentation cleanup", verdict: "PASS" },
  { v: "v2.1", date: "Feb 28", author: "Flo4604", av: A.flo, summary: "Added workspace_id (was inferred from api_id)", verdict: "PASS" },
  { v: "v2", date: "Feb 04", author: "perkinsjr", av: A.perkinsjr, summary: "Renamed identity_id → identity (now reverted in v3)", verdict: "BREAKING" },
  { v: "v1.1", date: "Jan 22", author: "chronark", av: A.chronark, summary: "Added created_at Timestamp", verdict: "PASS" },
  { v: "v1", date: "Jan 08", author: "chronark", av: A.chronark, summary: "Initial schema", verdict: "PASS" },
];

function VersionHistory() {
  return (
    <div>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Version history</Eyebrow>
          <div className="mt-1.5 text-[14px] text-fg">8 versions</div>
        </div>
        <a href="#" className="text-[12px] text-fg-muted hover:text-fg">All versions →</a>
      </div>
      <div className="relative space-y-5 pl-6">
        <span className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />
        {HISTORY.map((h) => {
          const dot =
            h.candidate ? "bg-cyan ring-2 ring-cyan/30" :
            h.current ? "bg-green ring-2 ring-green/30" :
            "bg-fg-dim ring-2 ring-fg-dim/20";
          return (
            <div key={h.v} className="relative">
              <span className={`absolute -left-[19px] top-1.5 size-2 rounded-full ${dot}`} />
              <div className="flex items-baseline gap-2">
                <span className={`font-mono text-[14px] font-semibold tracking-tight ${
                  h.candidate ? "text-cyan" :
                  h.current ? "text-green" :
                  "text-fg-muted"
                }`}>{h.v}</span>
                {h.candidate && <span className="rounded-full border border-cyan/30 bg-cyan/[0.08] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-cyan">candidate</span>}
                {h.current && <span className="rounded-full border border-green/30 bg-green/[0.06] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-green">production</span>}
                <span className={`ml-auto font-mono text-[10px] uppercase tracking-[0.14em] ${h.verdict === "BREAKING" ? "text-red" : "text-green/80"}`}>{h.verdict}</span>
              </div>
              <div className="mt-1 text-[13px] leading-snug text-fg-muted">{h.summary}</div>
              <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-fg-dim">
                <img src={h.av} alt="" className="!size-3.5 rounded-full" />
                <span className="font-mono">{h.author}</span>
                <span>·</span>
                <span className="font-mono">{h.date}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Code-gen artifacts ---------- */

function CodeGen() {
  const arts = [
    { lang: "TypeScript", file: "@unkey/events/key-created.ts", ver: "v3.0.0", behind: false },
    { lang: "Go", file: "github.com/unkeyed/events/keycreated", ver: "v3.0.0", behind: false },
    { lang: "Python", file: "unkey-events/key_created.py", ver: "v3.0.0", behind: false },
    { lang: "Rust", file: "unkey-events/key_created.rs", ver: "v3.0.0", behind: false },
    { lang: "Java", file: "com.unkey.events.KeyCreated", ver: "v2.4.0", behind: true },
  ];
  return (
    <div>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Code-gen artifacts</Eyebrow>
          <div className="mt-1.5 text-[14px] text-fg">5 languages · auto-published</div>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {arts.map((a, i) => (
          <div key={a.lang} className={`flex items-center gap-3 px-4 py-3 ${i > 0 ? "border-t border-line" : ""}`}>
            <span className="w-20 text-[13px] text-fg">{a.lang}</span>
            <code className="min-w-0 flex-1 truncate font-mono text-[11px] text-fg-muted">{a.file}</code>
            <span className={`mono-num font-mono text-[11px] ${a.behind ? "text-amber" : "text-fg-muted"}`}>{a.ver}</span>
            <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Open →</a>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   4. REGISTRY BROWSER — filter bar + schemas table
   ========================================================================= */

type Format = "Protobuf" | "Avro" | "JSON-Schema" | "OpenAPI" | "GraphQL";
type Compat = "BACKWARD" | "FORWARD" | "FULL" | "NONE";
type SchemaStatus = "production" | "shadow" | "draft" | "deprecated";

type SchemaRow = {
  name: string;
  format: Format;
  subject: string;
  latest: string;
  versions: number;
  compat: Compat;
  breaking: number;
  owner: string;
  ownerAv: string;
  status: SchemaStatus;
  selected?: boolean;
};

const SCHEMAS: SchemaRow[] = [
  { name: "key.created.v3", format: "Protobuf", subject: "events / unkey-events", latest: "v3", versions: 8, compat: "BACKWARD", breaking: 1, owner: "chronark", ownerAv: A.chronark, status: "shadow", selected: true },
  { name: "key.verified.v8", format: "Protobuf", subject: "streams / verifications", latest: "v8", versions: 12, compat: "FULL", breaking: 0, owner: "perkinsjr", ownerAv: A.perkinsjr, status: "production" },
  { name: "identity.proto", format: "Protobuf", subject: "events / identity-events", latest: "v4", versions: 9, compat: "BACKWARD", breaking: 0, owner: "ogzhanolguncu", ownerAv: A.ogzhan, status: "production" },
  { name: "incident.opened.v2", format: "Avro", subject: "events / ops-events", latest: "v2", versions: 4, compat: "BACKWARD", breaking: 1, owner: "Flo4604", ownerAv: A.flo, status: "shadow" },
  { name: "customer.upgraded.v1", format: "JSON-Schema", subject: "events / billing-events", latest: "v1", versions: 1, compat: "NONE", breaking: 0, owner: "chronark", ownerAv: A.chronark, status: "draft" },
  { name: "policy.decision.v4", format: "Protobuf", subject: "streams / policy-evals", latest: "v4", versions: 7, compat: "BACKWARD", breaking: 0, owner: "perkinsjr", ownerAv: A.perkinsjr, status: "production" },
  { name: "payment.completed.v2", format: "Avro", subject: "events / billing-events", latest: "v2", versions: 3, compat: "FORWARD", breaking: 0, owner: "ogzhanolguncu", ownerAv: A.ogzhan, status: "production" },
  { name: "verifications-stream.proto", format: "Protobuf", subject: "streams / verifications", latest: "v6", versions: 11, compat: "BACKWARD", breaking: 0, owner: "chronark", ownerAv: A.chronark, status: "production" },
  { name: "audit-events.avro", format: "Avro", subject: "topics / audit", latest: "v9", versions: 14, compat: "FULL", breaking: 0, owner: "Flo4604", ownerAv: A.flo, status: "production" },
  { name: "clickstream.proto", format: "Protobuf", subject: "topics / analytics", latest: "v3", versions: 5, compat: "BACKWARD", breaking: 1, owner: "ogzhanolguncu", ownerAv: A.ogzhan, status: "shadow" },
  { name: "ratelimit.exceeded.v2", format: "Protobuf", subject: "events / unkey-events", latest: "v2", versions: 4, compat: "BACKWARD", breaking: 0, owner: "perkinsjr", ownerAv: A.perkinsjr, status: "production" },
  { name: "webhook.delivery.v1", format: "JSON-Schema", subject: "events / webhook-events", latest: "v1", versions: 2, compat: "BACKWARD", breaking: 0, owner: "chronark", ownerAv: A.chronark, status: "production" },
  { name: "openapi.production-api", format: "OpenAPI", subject: "api-routes / production-api", latest: "v2.4", versions: 47, compat: "BACKWARD", breaking: 0, owner: "perkinsjr", ownerAv: A.perkinsjr, status: "production" },
  { name: "graphql.public-api", format: "GraphQL", subject: "api-routes / graphql", latest: "v1.4", versions: 6, compat: "BACKWARD", breaking: 0, owner: "Flo4604", ownerAv: A.flo, status: "production" },
  { name: "key.deleted.v1", format: "Protobuf", subject: "events / unkey-events", latest: "v1", versions: 1, compat: "BACKWARD", breaking: 1, owner: "chronark", ownerAv: A.chronark, status: "shadow" },
  { name: "legacy.identity.v1", format: "Avro", subject: "events / identity-events", latest: "v1", versions: 1, compat: "NONE", breaking: 0, owner: "ogzhanolguncu", ownerAv: A.ogzhan, status: "deprecated" },
];

function RegistryBrowser() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Registry</Eyebrow>
          <h2 className="mt-2 text-[24px] font-semibold tracking-tight">All schemas</h2>
          <p className="mt-1 text-[14px] text-fg-muted">
            142 schemas across 28 subjects. Showing 16 most recently active.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">Export registry</button>
        </div>
      </div>
      <FilterBar />
      <SchemasTable />
    </section>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-1">
        {[["All", "142", true], ["Protobuf", "84"], ["Avro", "32"], ["JSON-Schema", "18"], ["OpenAPI", "6"], ["GraphQL", "2"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-[12px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by name, subject, or field
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <select className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2">
        <option>Any subject</option>
        <option>events</option>
        <option>streams</option>
        <option>topics</option>
        <option>api-routes</option>
      </select>
      <select className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2">
        <option>Any compatibility</option>
        <option>BACKWARD</option>
        <option>FORWARD</option>
        <option>FULL</option>
        <option>NONE</option>
      </select>
    </div>
  );
}

function SchemasTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[2fr_1.4fr_80px_120px_140px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
        <span>Name</span>
        <span>Subject</span>
        <span className="text-right">Latest</span>
        <span>Owner</span>
        <span className="text-right">Status</span>
      </div>
      {SCHEMAS.map((s) => <SchemaRowEl key={s.name} s={s} />)}
    </div>
  );
}

function SchemaRowEl({ s }: { s: SchemaRow }) {
  const fmtPill =
    s.format === "Protobuf" ? "border-blue/30 bg-blue/[0.04] text-blue" :
    s.format === "Avro" ? "border-amber/30 bg-amber/[0.04] text-amber" :
    s.format === "JSON-Schema" ? "border-fg-muted/30 bg-surface-2 text-fg-muted" :
    s.format === "OpenAPI" ? "border-green/30 bg-green/[0.04] text-green" :
    "border-purple/30 bg-purple/[0.04] text-purple";
  const statusCls =
    s.status === "production" ? "text-green" :
    s.status === "shadow" ? "text-cyan" :
    s.status === "draft" ? "text-amber" :
    "text-fg-dim";
  const dotCls =
    s.status === "production" ? "bg-green" :
    s.status === "shadow" ? "bg-cyan" :
    s.status === "draft" ? "bg-amber" :
    "bg-fg-dim";
  const rowSel = s.selected ? "bg-cyan/[0.04]" : "";
  return (
    <div className={`grid grid-cols-[2fr_1.4fr_80px_120px_140px] items-center gap-4 border-t border-line px-6 py-3.5 hover:bg-surface-2 ${rowSel}`}>
      <div className="flex min-w-0 items-center gap-3">
        <span className={`size-1.5 shrink-0 rounded-full ${dotCls}`} />
        <code className={`truncate font-mono text-[13px] ${s.selected ? "text-cyan" : "text-fg"}`}>{s.name}</code>
        <span className={`shrink-0 rounded border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${fmtPill}`}>{s.format}</span>
        {s.breaking > 0 && (
          <span className="shrink-0 rounded border border-red/30 bg-red/[0.04] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-red">
            {s.breaking} breaking
          </span>
        )}
      </div>
      <span className="truncate font-mono text-[12px] text-fg-muted">{s.subject}</span>
      <span className="mono-num text-right font-mono text-[12px] text-fg">
        {s.latest}
        <span className="ml-1 text-fg-dim">/ {s.versions}</span>
      </span>
      <span className="flex items-center gap-2 truncate">
        <img src={s.ownerAv} alt="" className="!size-5 rounded-full" />
        <span className="truncate text-[12px] text-fg-muted">{s.owner}</span>
      </span>
      <span className={`text-right font-mono text-[10px] uppercase tracking-[0.14em] ${statusCls}`}>{s.status}</span>
    </div>
  );
}

/* =========================================================================
   5. COMPATIBILITY EVOLUTION
   ========================================================================= */

function CompatibilityEvolution() {
  const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"];
  const pct = [18, 16, 14, 11, 9, 6, 4];
  const max = 22;
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Trajectory · 6 months</Eyebrow>
          <h2 className="mt-2 text-[24px] font-semibold tracking-tight">Compatibility evolution</h2>
          <p className="mt-1 text-[14px] text-fg-muted">
            Breaking-change rate down <strong className="text-green">14 percentage points</strong> — keep enforcing BACKWARD as default.
          </p>
        </div>
        <div className="flex gap-4 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-red" />breaking %</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-green" />trend</span>
        </div>
      </div>
      <div className="rounded-xl border border-line bg-surface p-6">
        <svg className="h-[220px] w-full" viewBox="0 0 720 180" preserveAspectRatio="none">
          {[20, 60, 100, 140].map((y) => <line key={y} x1="40" y1={y} x2="720" y2={y} stroke="var(--color-line)" />)}
          <text x="32" y="24" textAnchor="end" className="font-mono text-[10px]" fill="var(--color-fg-dim)">22%</text>
          <text x="32" y="64" textAnchor="end" className="font-mono text-[10px]" fill="var(--color-fg-dim)">15%</text>
          <text x="32" y="104" textAnchor="end" className="font-mono text-[10px]" fill="var(--color-fg-dim)">8%</text>
          <text x="32" y="144" textAnchor="end" className="font-mono text-[10px]" fill="var(--color-fg-dim)">0%</text>
          <path
            d={"M40," + (180 - (pct[0] / max) * 160) + " " + pct.map((v, i) => `L${40 + (i / (pct.length - 1)) * 680},${180 - (v / max) * 160}`).join(" ") + " L720,180 L40,180 Z"}
            fill="rgba(248,113,113,0.10)"
          />
          <path
            d={"M40," + (180 - (pct[0] / max) * 160) + " " + pct.map((v, i) => `L${40 + (i / (pct.length - 1)) * 680},${180 - (v / max) * 160}`).join(" ")}
            stroke="var(--color-red)"
            strokeWidth="1.6"
            fill="none"
          />
          {pct.map((v, i) => (
            <circle key={i} cx={40 + (i / (pct.length - 1)) * 680} cy={180 - (v / max) * 160} r="3.5" fill="var(--color-canvas)" stroke="var(--color-red)" strokeWidth="1.4" />
          ))}
          {months.map((m, i) => (
            <text key={m} x={40 + (i / (months.length - 1)) * 680} y="172" textAnchor="middle" className="font-mono text-[10px]" fill="var(--color-fg-dim)">{m}</text>
          ))}
          <path
            d={`M40,${180 - (pct[0] / max) * 160} L720,${180 - (pct[pct.length - 1] / max) * 160}`}
            stroke="var(--color-green)"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.6"
          />
        </svg>
      </div>
    </section>
  );
}

/* =========================================================================
   6. LINTING RULES
   ========================================================================= */

function LintingRules() {
  const rules: Array<{ id: string; rule: string; format: string; enabled: boolean; viol24h: number; severity: "error" | "warn" }> = [
    { id: "L01", rule: "no required field added without default", format: "Avro · JSON-Schema", enabled: true, viol24h: 0, severity: "error" },
    { id: "L02", rule: "no field type narrowed", format: "Protobuf · Avro · JSON-Schema", enabled: true, viol24h: 1, severity: "error" },
    { id: "L03", rule: "no enum value removed", format: "Protobuf · Avro · OpenAPI", enabled: true, viol24h: 0, severity: "error" },
    { id: "L04", rule: "field numbers must be stable in proto", format: "Protobuf", enabled: true, viol24h: 1, severity: "error" },
    { id: "L05", rule: "no required field made optional", format: "JSON-Schema", enabled: true, viol24h: 0, severity: "warn" },
    { id: "L06", rule: "no semver minor on breaking change", format: "all", enabled: true, viol24h: 0, severity: "error" },
    { id: "L07", rule: "documentation required for top-level types", format: "all", enabled: true, viol24h: 2, severity: "warn" },
    { id: "L08", rule: "field names must be snake_case (proto)", format: "Protobuf", enabled: true, viol24h: 0, severity: "warn" },
    { id: "L09", rule: "no nullable + optional combo", format: "JSON-Schema · OpenAPI", enabled: true, viol24h: 0, severity: "warn" },
    { id: "L10", rule: "max nesting depth · 5 levels", format: "all", enabled: true, viol24h: 0, severity: "warn" },
    { id: "L11", rule: "deprecated fields must include x-replaced-by", format: "OpenAPI · GraphQL", enabled: true, viol24h: 0, severity: "warn" },
    { id: "L12", rule: "no anonymous nested types in proto", format: "Protobuf", enabled: false, viol24h: 0, severity: "warn" },
  ];
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Linting</Eyebrow>
          <h2 className="mt-2 text-[24px] font-semibold tracking-tight">Active ruleset</h2>
          <p className="mt-1 text-[14px] text-fg-muted">
            <strong className="text-fg">11 of 12</strong> rules enabled · <strong className="text-amber">4 violations</strong> in the last 24h.
          </p>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">Edit ruleset</button>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {rules.map((r, i) => (
          <div key={r.id} className={`grid grid-cols-[60px_1fr_1.2fr_100px_70px] items-center gap-4 px-6 py-4 ${i > 0 ? "border-t border-line" : ""} ${!r.enabled ? "opacity-50" : ""}`}>
            <span className="font-mono text-[11px] text-fg-dim">{r.id}</span>
            <span className="text-[13px] text-fg">{r.rule}</span>
            <code className="truncate font-mono text-[11px] text-fg-muted">{r.format}</code>
            <span className={`mono-num font-mono text-[11px] ${r.viol24h > 0 ? (r.severity === "error" ? "text-red" : "text-amber") : "text-fg-dim"}`}>
              {r.viol24h > 0 ? `${r.viol24h} viol · 24h` : "0 viol · 24h"}
            </span>
            <span className={`text-right font-mono text-[10px] uppercase tracking-[0.14em] ${!r.enabled ? "text-fg-dim" : r.severity === "error" ? "text-red" : "text-amber"}`}>
              {!r.enabled ? "off" : r.severity}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   7. CROSS-LANGUAGE COMPATIBILITY MATRIX
   ========================================================================= */

function CrossLanguageMatrix() {
  type CrossRow = { schema: string; ts: "ok" | "behind" | "missing"; go: "ok" | "behind" | "missing"; py: "ok" | "behind" | "missing"; rust: "ok" | "behind" | "missing"; java: "ok" | "behind" | "missing"; note?: string };
  const rows: CrossRow[] = [
    { schema: "key.created.v3", ts: "ok", go: "ok", py: "ok", rust: "ok", java: "behind", note: "Java client behind on key.created.v3" },
    { schema: "key.verified.v8", ts: "ok", go: "ok", py: "ok", rust: "ok", java: "ok" },
    { schema: "identity.proto", ts: "ok", go: "ok", py: "ok", rust: "ok", java: "ok" },
    { schema: "incident.opened.v2", ts: "ok", go: "ok", py: "ok", rust: "ok", java: "ok" },
    { schema: "policy.decision.v4", ts: "ok", go: "ok", py: "ok", rust: "ok", java: "ok" },
    { schema: "audit-events.avro", ts: "ok", go: "ok", py: "ok", rust: "ok", java: "ok" },
    { schema: "verifications-stream.proto", ts: "ok", go: "ok", py: "ok", rust: "ok", java: "ok" },
    { schema: "clickstream.proto", ts: "ok", go: "ok", py: "ok", rust: "ok", java: "ok" },
  ];
  const cell = (v: "ok" | "behind" | "missing") =>
    v === "ok"
      ? <span className="grid size-6 place-items-center rounded-sm bg-green/15 font-mono text-[11px] text-green">✓</span>
      : v === "behind"
      ? <span className="grid size-6 place-items-center rounded-sm bg-amber/15 font-mono text-[11px] text-amber">⌛</span>
      : <span className="grid size-6 place-items-center rounded-sm bg-red/15 font-mono text-[11px] text-red">✕</span>;
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Code-gen pipeline</Eyebrow>
          <h2 className="mt-2 text-[24px] font-semibold tracking-tight">Cross-language compatibility</h2>
          <p className="mt-1 text-[14px] text-fg-muted">
            8 schemas × 5 languages — 1 client behind.
          </p>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">Open code-gen pipeline →</a>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_repeat(5,minmax(0,1fr))_1.4fr] gap-3 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
          <span>Schema</span>
          <span className="text-center">TS</span>
          <span className="text-center">Go</span>
          <span className="text-center">Python</span>
          <span className="text-center">Rust</span>
          <span className="text-center">Java</span>
          <span>Notes</span>
        </div>
        {rows.map((r) => (
          <div key={r.schema} className="grid grid-cols-[1.6fr_repeat(5,minmax(0,1fr))_1.4fr] items-center gap-3 border-t border-line px-6 py-3 hover:bg-surface-2">
            <code className="truncate font-mono text-[12px] text-fg">{r.schema}</code>
            <span className="flex justify-center">{cell(r.ts)}</span>
            <span className="flex justify-center">{cell(r.go)}</span>
            <span className="flex justify-center">{cell(r.py)}</span>
            <span className="flex justify-center">{cell(r.rust)}</span>
            <span className="flex justify-center">{cell(r.java)}</span>
            <span className={`truncate text-[12px] ${r.note ? "text-amber" : "text-fg-dim"}`}>{r.note ?? "—"}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   8. AI MIGRATION
   ========================================================================= */

function AiMigration() {
  return (
    <section>
      <Eyebrow>Suggested by AI</Eyebrow>
      <div className="mt-4 overflow-hidden rounded-2xl border border-purple/30 bg-purple/[0.03]">
        <div className="grid grid-cols-1 gap-8 p-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-full bg-purple/15 font-mono text-[10px] font-bold text-purple">AI</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-purple">Suggested migration · 92% confidence</span>
            </div>
            <h3 className="mt-4 text-[20px] font-semibold leading-tight tracking-tight text-fg">
              Auto-generate a translation shim from <code className="font-mono text-purple">key.created.v2 → v3</code> for legacy consumers.
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
              The shim maps <code className="font-mono text-fg">expires</code> (int64 seconds) → <code className="font-mono text-fg">expires_at</code> (Timestamp), <code className="font-mono text-fg">enabled: bool</code> → <code className="font-mono text-fg">state: KEY_STATE_ENABLED | KEY_STATE_DISABLED</code>, and parses legacy JSON-blob <code className="font-mono text-fg">meta</code> into <code className="font-mono text-fg">map&lt;string, string&gt;</code>. Deploys as a sidecar consumer next to{" "}
              <Link to="/v2/queues" className="text-purple underline-offset-2 hover:underline">audit-emit-worker</Link>,{" "}
              <Link to="/v2/queues" className="text-purple underline-offset-2 hover:underline">search-reindex-worker</Link>,{" "}
              <Link to="/v2/functions" className="text-purple underline-offset-2 hover:underline">ai-inference-tagger</Link>, and{" "}
              <Link to="/v2/workflows" className="text-purple underline-offset-2 hover:underline">webhook-dispatch</Link> — no producer changes.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <span className="rounded-md border border-purple/20 bg-purple/[0.04] px-3 py-2 font-mono text-[11px] text-purple">+ shim_v2_to_v3.proto</span>
              <span className="rounded-md border border-purple/20 bg-purple/[0.04] px-3 py-2 font-mono text-[11px] text-purple">+ TS · Go · Python · Rust translators</span>
              <span className="rounded-md border border-purple/20 bg-purple/[0.04] px-3 py-2 font-mono text-[11px] text-purple">+ regression suite · 84 sample payloads</span>
              <span className="rounded-md border border-purple/20 bg-purple/[0.04] px-3 py-2 font-mono text-[11px] text-purple">+ feature flag · 7-day grace window</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 lg:items-stretch">
            <button className="rounded-md border border-purple bg-purple px-4 py-2.5 text-[13px] font-semibold text-canvas hover:bg-purple/90">Apply migration shim</button>
            <button className="rounded-md border border-purple/30 bg-purple/[0.06] px-4 py-2.5 text-[13px] font-medium text-purple hover:bg-purple/10">Preview generated code</button>
            <Link to="/v2/build" className="rounded-md border border-line-strong bg-surface px-4 py-2.5 text-center text-[13px] text-fg-muted hover:bg-surface-2">See in /app/build</Link>
            <div className="mt-3 border-t border-purple/15 pt-3 font-mono text-[11px] text-fg-muted">
              4 consumers affected
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
