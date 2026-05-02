import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/contracts")({
  component: ContractsPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function ContractsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <CandidatePanel />
      <ServicesTable />
      <VersionTimeline />
      <SdkEcosystem />
      <SpecGroundTruth />
      <PromotionPolicy />
      <ActivityLog />
    </>
  );
}

/* =========================================================================
   1. HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 border-b border-line pb-5">
      <div className="mb-2 flex items-center gap-2 text-xs text-fg-muted">
        <Link to="/app">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Contracts</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">API contracts</h1>
          <p className="mt-2 text-sm text-fg-muted">
            Diff every deployment's OpenAPI spec ·{" "}
            <strong className="text-fg">4 services</strong> ·{" "}
            <strong className="font-mono text-fg">142</strong> deployed versions tracked ·{" "}
            <strong className="text-red">1 breaking change</strong> pending review
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⇄ Compare any two versions</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⌨ Subscribe to spec changes</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">⤓ Download spec history</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   2. KPI STRIP
   ========================================================================= */

function KpiStrip() {
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      <KpiTile lbl="Tracked services">
        <div className="mono-num text-[26px] font-semibold leading-none tracking-tighter text-fg">4</div>
        <div className="mt-1.5 flex -space-x-1">
          <img src={A.chronark} alt="" className="!size-5 ring-2 ring-surface" />
          <img src={A.perkinsjr} alt="" className="!size-5 ring-2 ring-surface" />
          <img src={A.ogzhan} alt="" className="!size-5 ring-2 ring-surface" />
          <img src={A.flo} alt="" className="!size-5 ring-2 ring-surface" />
        </div>
        <div className="font-mono text-[10px] text-fg-dim">auth · billing · mail · gateway</div>
      </KpiTile>
      <KpiTile lbl="Deployed · 30d">
        <div className="mono-num text-[26px] font-semibold leading-none tracking-tighter text-fg">47</div>
        <div className="mono-num text-[11px] text-green">↑ 12% vs prev 30d</div>
        <svg className="absolute bottom-2.5 right-3 h-7 w-20" viewBox="0 0 80 28">
          <path d="M0,22 L10,20 L20,18 L30,16 L40,14 L50,12 L60,11 L70,9 L80,7" fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </KpiTile>
      <KpiTile lbl="Breaking · shipped 30d">
        <div className="mono-num text-[26px] font-semibold leading-none tracking-tighter text-red">3</div>
        <div className="mono-num text-[11px] text-red">2 patched · 1 active</div>
        <svg className="absolute bottom-2.5 right-3 h-7 w-20" viewBox="0 0 80 28">
          <path d="M0,18 L20,18 L30,12 L40,18 L60,18 L70,8 L80,18" fill="none" stroke="var(--color-red)" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </KpiTile>
      <KpiTile lbl="Pending review" accent="cyan">
        <div className="mono-num flex items-baseline gap-2 text-[26px] font-semibold leading-none tracking-tighter text-amber">
          1
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan ring-3 ring-cyan/20" />
          </span>
        </div>
        <div className="mono-num truncate text-[11px] text-cyan">production-api v2.4 → v2.5</div>
      </KpiTile>
      <KpiTile lbl="SDK consumers">
        <div className="mono-num text-[26px] font-semibold leading-none tracking-tighter text-fg">412</div>
        <div className="mono-num text-[11px] text-purple">8 SDK languages tracked</div>
      </KpiTile>
      <KpiTile lbl="Avg time-to-promote">
        <div className="mono-num text-[26px] font-semibold leading-none tracking-tighter text-fg">2h <span className="text-[15px] text-fg-muted">14m</span></div>
        <div className="mono-num text-[11px] text-green">↓ 18% · enforced policy</div>
      </KpiTile>
    </section>
  );
}

function KpiTile({ lbl, children, accent }: { lbl: string; children: React.ReactNode; accent?: "cyan" }) {
  return (
    <div className={`relative flex min-h-[112px] flex-col gap-1.5 px-4 py-4 ${accent === "cyan" ? "bg-cyan/[0.03] ring-1 ring-cyan/30" : "bg-surface hover:bg-surface-2"}`}>
      <span className={`font-mono text-[10px] font-medium uppercase tracking-wider ${accent === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{lbl}</span>
      {children}
    </div>
  );
}

/* =========================================================================
   3. CANDIDATE REVIEW PANEL — centerpiece
   ========================================================================= */

function CandidatePanel() {
  return (
    <section className="mb-5 overflow-hidden rounded-2xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.03] to-surface">
      <CandidateHeader />
      <ChangeSummaryBand />
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-surface">
          <DiffTabs />
          <DiffList />
        </div>
        <aside className="bg-surface">
          <SelectedDiffDetail />
        </aside>
      </div>
    </section>
  );
}

function CandidateHeader() {
  return (
    <div className="grid grid-cols-1 items-center gap-4 border-b border-line bg-surface-2/40 px-6 py-5 lg:grid-cols-[1fr_auto_1fr]">
      {/* LEFT */}
      <div className="min-w-0">
        <div className="mb-1 flex items-center gap-2">
          <span className="rounded-full border border-cyan/30 bg-cyan/[0.08] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan">Candidate</span>
          <span className="font-mono text-[10px] text-fg-dim">⤴ blocked from prod</span>
        </div>
        <div className="flex items-center gap-2">
          <h2 className="text-[20px] font-semibold tracking-tight text-fg">production-api</h2>
          <span className="font-mono text-[18px] font-semibold tracking-tight text-cyan">v2.5</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-fg-muted">
          <Link to="/app/build" className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg hover:bg-line">bld_zk4Kx7</Link>
          <span className="text-fg-dim">·</span>
          <span>push to <span className="font-mono text-fg">main</span></span>
          <span className="text-fg-dim">·</span>
          <span className="text-fg">fix(auth): handle 429 → 503 from upstream</span>
          <span className="text-fg-dim">·</span>
          <span className="inline-flex items-center gap-1.5">
            <img src={A.perkinsjr} alt="" className="!size-4" />
            perkinsjr
          </span>
          <span className="text-fg-dim">·</span>
          <span>2h ago</span>
        </div>
      </div>

      {/* CENTER — flow visual */}
      <div className="flex items-center justify-center gap-2.5">
        <div className="flex flex-col items-end gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">production</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-green/40 bg-green/[0.06] px-3 py-1 font-mono text-[13px] font-semibold text-green">
            <span className="size-1.5 rounded-full bg-green" />
            v2.4
          </span>
        </div>
        <svg width="50" height="22" viewBox="0 0 50 22" className="shrink-0">
          <defs>
            <linearGradient id="flow-g" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-green)" stopOpacity="0.6" />
              <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path d="M0 11 L40 11" stroke="url(#flow-g)" strokeWidth="1.6" strokeDasharray="3 2">
            <animate attributeName="stroke-dashoffset" from="0" to="-10" dur="0.9s" repeatCount="indefinite" />
          </path>
          <path d="M40 6 L48 11 L40 16" fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <div className="flex flex-col items-start gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">candidate</span>
          <span className="relative inline-flex items-center gap-1.5 rounded-full border border-cyan/40 bg-cyan/[0.08] px-3 py-1 font-mono text-[13px] font-semibold text-cyan">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
            </span>
            v2.5
            <span className="ml-1 rounded border border-amber/30 bg-amber/[0.08] px-1 py-px font-sans text-[8px] uppercase tracking-wider text-amber">pending</span>
          </span>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex flex-wrap items-center justify-end gap-2">
        <button disabled className="cursor-not-allowed rounded-md border border-green/25 bg-green/[0.04] px-3 py-1.5 text-xs font-semibold text-green/60" title="1 critical change unresolved">✓ Approve & promote</button>
        <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-1.5 text-xs font-semibold text-amber hover:bg-amber/10">↻ Request changes</button>
        <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-1.5 text-xs font-semibold text-red hover:bg-red/10">✕ Reject</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:bg-surface-2" title="Owner-only · audit-logged">⚠ Override</button>
      </div>
    </div>
  );
}

function ChangeSummaryBand() {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden border-b border-line bg-line md:grid-cols-3 lg:grid-cols-5">
      <SummaryTile count="4" label="breaking" tone="red" hint="block promotion" ring />
      <SummaryTile count="7" label="potentially breaking" tone="amber" hint="review needed" />
      <SummaryTile count="18" label="additive" tone="green" hint="safe to ship" />
      <SummaryTile count="23" label="cosmetic" tone="zinc" hint="no semantic impact" />
      <div className="bg-surface px-4 py-3.5">
        <div className="mb-1 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">API stability</span>
          <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">B+</span>
        </div>
        <div className="mt-1.5 flex h-2 gap-px overflow-hidden rounded">
          <span className="bg-green" style={{ width: "34%" }} />
          <span className="bg-cyan" style={{ width: "33%" }} />
          <span className="bg-amber" style={{ width: "20%" }} />
          <span className="bg-red" style={{ width: "13%" }} />
        </div>
        <div className="mt-1.5 font-mono text-[10px] text-fg-dim">52 changes total · auto-graded</div>
      </div>
    </div>
  );
}

function SummaryTile({ count, label, tone, hint, ring }: { count: string; label: string; tone: "red" | "amber" | "green" | "zinc"; hint: string; ring?: boolean }) {
  const cls =
    tone === "red" ? "text-red" :
    tone === "amber" ? "text-amber" :
    tone === "green" ? "text-green" :
    "text-fg-muted";
  return (
    <div className={`relative bg-surface px-4 py-3.5 ${ring ? "ring-1 ring-red/30 [box-shadow:inset_0_0_0_1px_rgba(248,113,113,0.10)]" : ""}`}>
      <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{label}</span>
      <div className={`mono-num mt-1 text-[26px] font-semibold leading-none tracking-tighter ${cls}`}>{count}</div>
      <div className={`mt-1 font-mono text-[10px] ${cls}`}>{hint}</div>
    </div>
  );
}

/* =========================================================================
   DIFF LIST (LEFT COLUMN)
   ========================================================================= */

function DiffTabs() {
  const tabs: Array<[string, string, boolean?, "red" | "amber" | "green" | "zinc"?]> = [
    ["All", "52", true],
    ["Breaking", "4", false, "red"],
    ["Potentially", "7", false, "amber"],
    ["Additive", "18", false, "green"],
    ["Cosmetic", "23", false, "zinc"],
  ];
  return (
    <div className="flex items-center gap-1 border-b border-line bg-surface-2/30 px-4 py-2.5">
      {tabs.map(([name, count, active, tone]) => {
        const cls = active
          ? "bg-fg/10 text-fg"
          : tone === "red"
          ? "text-red hover:bg-red/[0.08]"
          : tone === "amber"
          ? "text-amber hover:bg-amber/[0.08]"
          : tone === "green"
          ? "text-green hover:bg-green/[0.08]"
          : "text-fg-muted hover:bg-surface-2";
        return (
          <button key={name} className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] ${cls}`}>
            {name}
            <span className="font-mono text-[10px] opacity-70">{count}</span>
          </button>
        );
      })}
      <span className="ml-auto font-mono text-[10px] text-fg-dim">sorted · severity desc</span>
    </div>
  );
}

type DiffSeverity = "breaking" | "deprecation" | "additive" | "cosmetic";
type DiffOp = "RESPONSE" | "REQUEST" | "SCHEMA" | "ENDPOINT" | "SECURITY" | "SERVER";
type DiffSymbol = "✕" | "+" | "△" | "~";

type DiffEntry = {
  id: string;
  sev: DiffSeverity;
  op: DiffOp;
  sym: DiffSymbol;
  path: string;
  title: string;
  snippet: React.ReactNode;
  why: string;
  consumers?: number;
  selected?: boolean;
};

const DIFFS: DiffEntry[] = [
  {
    id: "d1",
    sev: "breaking",
    op: "ENDPOINT",
    sym: "✕",
    path: "DELETE /v1/keys.verify",
    title: "Removed endpoint — use POST /v1/keys.verify instead",
    snippet: (
      <>
        <DiffLine n="142" tone="red" prefix="-">  /v1/keys.verify:</DiffLine>
        <DiffLine n="143" tone="red" prefix="-">    delete:</DiffLine>
        <DiffLine n="144" tone="red" prefix="-">      operationId: keys.verify.delete</DiffLine>
        <DiffLine n="145" tone="red" prefix="-">      deprecated: true</DiffLine>
        <DiffLine n="146" tone="red" prefix="-">      summary: "Verify a key (legacy DELETE form)"</DiffLine>
      </>
    ),
    why: "Endpoint deprecated 6 months ago is now removed. Clients still calling DELETE will receive 405.",
    consumers: 12,
  },
  {
    id: "d2",
    sev: "breaking",
    op: "RESPONSE",
    sym: "△",
    path: "POST /v1/keys.verify",
    title: "Response field result.enabled: boolean removed — replaced by result.state enum",
    snippet: (
      <>
        <DiffLine n="412" tone="dim">      result:</DiffLine>
        <DiffLine n="413" tone="dim">        type: object</DiffLine>
        <DiffLine n="414" tone="dim">        properties:</DiffLine>
        <DiffLine n="415" tone="red" prefix="-">          enabled:</DiffLine>
        <DiffLine n="416" tone="red" prefix="-">            type: boolean</DiffLine>
        <DiffLine n="417" tone="green" prefix="+">          state:</DiffLine>
        <DiffLine n="418" tone="green" prefix="+">            type: string</DiffLine>
        <DiffLine n="419" tone="green" prefix="+">            enum: [enabled, disabled, expired]</DiffLine>
      </>
    ),
    why: "Required response field shape changed. Clients that read result.enabled will see undefined.",
    consumers: 38,
    selected: true,
  },
  {
    id: "d3",
    sev: "breaking",
    op: "REQUEST",
    sym: "△",
    path: "POST /v1/ratelimit.limit",
    title: "Identifier regex narrowed — colon character disallowed",
    snippet: (
      <>
        <DiffLine n="218" tone="dim">    identifier:</DiffLine>
        <DiffLine n="219" tone="dim">      type: string</DiffLine>
        <DiffLine n="220" tone="red" prefix="-">      pattern: "^[a-zA-Z0-9_\\-:]+$"</DiffLine>
        <DiffLine n="221" tone="green" prefix="+">      pattern: "^[a-zA-Z0-9_\\-]+$"</DiffLine>
        <DiffLine n="222" tone="green" prefix="+">      format: utf8-normalized</DiffLine>
      </>
    ),
    why: "Existing identifiers containing ':' will be rejected with 400.",
    consumers: 4,
  },
  {
    id: "d4",
    sev: "breaking",
    op: "RESPONSE",
    sym: "△",
    path: "POST /v1/keys.create",
    title: "Status code 200 removed — endpoint now returns 201 only",
    snippet: (
      <>
        <DiffLine n="98" tone="dim">    responses:</DiffLine>
        <DiffLine n="99" tone="red" prefix="-">      "200":</DiffLine>
        <DiffLine n="100" tone="red" prefix="-">        description: Key created</DiffLine>
        <DiffLine n="101" tone="green" prefix="+">      "201":</DiffLine>
        <DiffLine n="102" tone="green" prefix="+">        description: Key created (RESTful)</DiffLine>
      </>
    ),
    why: "Clients matching status === 200 will treat success as failure.",
    consumers: 18,
  },
  {
    id: "d5",
    sev: "deprecation",
    op: "REQUEST",
    sym: "~",
    path: "GET /v1/api.list",
    title: "Pagination default limit changed from 100 → 50",
    snippet: (
      <>
        <DiffLine n="312" tone="dim">    limit:</DiffLine>
        <DiffLine n="313" tone="red" prefix="-">      default: 100</DiffLine>
        <DiffLine n="314" tone="green" prefix="+">      default: 50</DiffLine>
      </>
    ),
    why: "Clients that don't pass limit will receive half as many rows. Pagination loops still work.",
    consumers: 24,
  },
  {
    id: "d6",
    sev: "deprecation",
    op: "REQUEST",
    sym: "~",
    path: "POST /v1/keys.create",
    title: "meta required when plan=enterprise (conditional schema)",
    snippet: (
      <>
        <DiffLine n="84" tone="dim">    allOf:</DiffLine>
        <DiffLine n="85" tone="green" prefix="+">{"      - if: { properties: { plan: { const: enterprise } } }"}</DiffLine>
        <DiffLine n="86" tone="green" prefix="+">{"        then: { required: [meta] }"}</DiffLine>
      </>
    ),
    why: "Enterprise plan key creation will 400 without meta.",
    consumers: 4,
  },
  {
    id: "d7",
    sev: "deprecation",
    op: "REQUEST",
    sym: "~",
    path: "POST /v1/keys.update",
    title: "expires field deprecated — will be removed in v3",
    snippet: (
      <>
        <DiffLine n="184" tone="dim">    expires:</DiffLine>
        <DiffLine n="185" tone="dim">      type: integer</DiffLine>
        <DiffLine n="186" tone="amber" prefix="~">      deprecated: true</DiffLine>
        <DiffLine n="187" tone="amber" prefix="~">      x-deprecated-replaced-by: expiresAt</DiffLine>
      </>
    ),
    why: "expires marked deprecated; expiresAt is the replacement. No-op until v3.",
    consumers: 84,
  },
  {
    id: "d8",
    sev: "deprecation",
    op: "SCHEMA",
    sym: "~",
    path: "POST /v1/identities.update",
    title: "Enum ratelimitStrategy adds new value 'token-bucket'",
    snippet: (
      <>
        <DiffLine n="248" tone="dim">    ratelimitStrategy:</DiffLine>
        <DiffLine n="249" tone="dim">      enum:</DiffLine>
        <DiffLine n="250" tone="dim">        - sliding-window</DiffLine>
        <DiffLine n="251" tone="dim">        - fixed-window</DiffLine>
        <DiffLine n="252" tone="green" prefix="+">        - token-bucket</DiffLine>
      </>
    ),
    why: "Strict enum decoders (e.g. typed Go SDK) may reject token-bucket from API responses.",
    consumers: 6,
  },
  {
    id: "d9",
    sev: "deprecation",
    op: "RESPONSE",
    sym: "+",
    path: "POST /v1/keys.verify",
    title: "Response now includes cache: 'hit' | 'miss' field",
    snippet: (
      <>
        <DiffLine n="448" tone="dim">    properties:</DiffLine>
        <DiffLine n="449" tone="green" prefix="+">      cache:</DiffLine>
        <DiffLine n="450" tone="green" prefix="+">        type: string</DiffLine>
        <DiffLine n="451" tone="green" prefix="+">        enum: [hit, miss]</DiffLine>
      </>
    ),
    why: "Additive but listed required-on-response per spec — strict clients may not allow unknown fields.",
    consumers: 38,
  },
  {
    id: "d10",
    sev: "deprecation",
    op: "RESPONSE",
    sym: "+",
    path: "POST /v1/keys.verify",
    title: "X-Unkey-Region response header added",
    snippet: (
      <>
        <DiffLine n="478" tone="dim">    headers:</DiffLine>
        <DiffLine n="479" tone="green" prefix="+">      X-Unkey-Region:</DiffLine>
        <DiffLine n="480" tone="green" prefix="+">{"        schema: { type: string }"}</DiffLine>
      </>
    ),
    why: "Additive header; safe for most clients. Strict CORS allow-list configs may need updating.",
    consumers: 38,
  },
  {
    id: "d11",
    sev: "deprecation",
    op: "SERVER",
    sym: "+",
    path: "servers[]",
    title: "Added https://api.unkey.app as additional server URL",
    snippet: (
      <>
        <DiffLine n="4" tone="dim">  servers:</DiffLine>
        <DiffLine n="5" tone="dim">    - url: https://api.unkey.dev</DiffLine>
        <DiffLine n="6" tone="green" prefix="+">    - url: https://api.unkey.app</DiffLine>
      </>
    ),
    why: "Code-generated SDKs that pin to a single server URL won't see the new host.",
  },
  {
    id: "d12",
    sev: "additive",
    op: "ENDPOINT",
    sym: "+",
    path: "POST /v1/keys.batch",
    title: "New endpoint",
    snippet: (
      <>
        <DiffLine n="612" tone="green" prefix="+">  /v1/keys.batch:</DiffLine>
        <DiffLine n="613" tone="green" prefix="+">    post:</DiffLine>
        <DiffLine n="614" tone="green" prefix="+">      operationId: keys.batch</DiffLine>
        <DiffLine n="615" tone="green" prefix="+">      summary: Verify up to 100 keys in a single call</DiffLine>
      </>
    ),
    why: "New endpoint — opt-in only. No risk to existing clients.",
  },
  {
    id: "d13",
    sev: "additive",
    op: "ENDPOINT",
    sym: "+",
    path: "POST /v1/identities.search",
    title: "New endpoint",
    snippet: (
      <>
        <DiffLine n="724" tone="green" prefix="+">  /v1/identities.search:</DiffLine>
        <DiffLine n="725" tone="green" prefix="+">    post:</DiffLine>
        <DiffLine n="726" tone="green" prefix="+">      summary: Full-text search across identities</DiffLine>
      </>
    ),
    why: "Opt-in. No risk.",
  },
  {
    id: "d14",
    sev: "additive",
    op: "ENDPOINT",
    sym: "+",
    path: "POST /v1/policies.evaluate",
    title: "New endpoint (preview)",
    snippet: (
      <>
        <DiffLine n="812" tone="green" prefix="+">  /v1/policies.evaluate:</DiffLine>
        <DiffLine n="813" tone="green" prefix="+">    post:</DiffLine>
        <DiffLine n="814" tone="green" prefix="+">      x-preview: true</DiffLine>
      </>
    ),
    why: "Preview endpoint, behind feature flag.",
  },
  {
    id: "d15",
    sev: "additive",
    op: "RESPONSE",
    sym: "+",
    path: "POST /v1/keys.verify",
    title: "New optional response field result.policies: string[]",
    snippet: (
      <>
        <DiffLine n="438" tone="green" prefix="+">      policies:</DiffLine>
        <DiffLine n="439" tone="green" prefix="+">        type: array</DiffLine>
        <DiffLine n="440" tone="green" prefix="+">{"        items: { type: string }"}</DiffLine>
      </>
    ),
    why: "Optional new field. Safe.",
  },
  {
    id: "d16",
    sev: "additive",
    op: "REQUEST",
    sym: "+",
    path: "POST /v1/keys.create",
    title: "New optional request field tags: string[]",
    snippet: (
      <>
        <DiffLine n="64" tone="green" prefix="+">      tags:</DiffLine>
        <DiffLine n="65" tone="green" prefix="+">        type: array</DiffLine>
        <DiffLine n="66" tone="green" prefix="+">{"        items: { type: string }"}</DiffLine>
      </>
    ),
    why: "Optional. Safe.",
  },
  {
    id: "d17",
    sev: "additive",
    op: "REQUEST",
    sym: "+",
    path: "POST /v1/keys.create",
    title: "New optional request field recoverable: boolean",
    snippet: (
      <>
        <DiffLine n="72" tone="green" prefix="+">      recoverable:</DiffLine>
        <DiffLine n="73" tone="green" prefix="+">        type: boolean</DiffLine>
        <DiffLine n="74" tone="green" prefix="+">        default: false</DiffLine>
      </>
    ),
    why: "Optional. Safe.",
  },
];

function DiffLine({ n, tone, prefix = " ", children }: { n: string; tone: "red" | "green" | "amber" | "dim"; prefix?: string; children: React.ReactNode }) {
  const lineCls =
    tone === "red" ? "bg-red/[0.08] text-red" :
    tone === "green" ? "bg-green/[0.08] text-green" :
    tone === "amber" ? "bg-amber/[0.08] text-amber" :
    "text-fg-dim";
  const prefixCls =
    tone === "red" ? "text-red" :
    tone === "green" ? "text-green" :
    tone === "amber" ? "text-amber" :
    "text-fg-dim";
  return (
    <div className={`grid grid-cols-[28px_10px_1fr] items-baseline gap-1 px-2 ${lineCls}`}>
      <span className="select-none text-right font-mono text-[9.5px] text-fg-dim/70">{n}</span>
      <span className={`select-none font-mono text-[10px] ${prefixCls}`}>{prefix}</span>
      <code className="whitespace-pre font-mono text-[10.5px]">{children}</code>
    </div>
  );
}

function DiffList() {
  return (
    <div className="max-h-[1080px] overflow-y-auto px-4 py-3">
      <div className="flex flex-col gap-2">
        {DIFFS.map((d) => (
          <DiffCard key={d.id} d={d} />
        ))}
        {/* additive expand */}
        <button className="rounded-md border border-dashed border-line-strong bg-surface-2/40 px-3 py-2 text-left font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          + 12 more additive changes (new optional fields, new endpoints) ↓
        </button>
        {/* cosmetic expand */}
        <button className="rounded-md border border-dashed border-line bg-surface-2/40 px-3 py-2 text-left font-mono text-[11px] text-fg-dim hover:bg-surface-2 hover:text-fg-muted">
          + 23 cosmetic changes (renames in descriptions, example fixes) ↓
        </button>
      </div>
    </div>
  );
}

function DiffCard({ d }: { d: DiffEntry }) {
  const ribbon =
    d.sev === "breaking" ? "bg-red" :
    d.sev === "deprecation" ? "bg-amber" :
    d.sev === "additive" ? "bg-green" :
    "bg-fg-dim";
  const sevPill =
    d.sev === "breaking" ? "border-red/40 bg-red/[0.08] text-red" :
    d.sev === "deprecation" ? "border-amber/40 bg-amber/[0.08] text-amber" :
    d.sev === "additive" ? "border-green/40 bg-green/[0.08] text-green" :
    "border-line-strong bg-surface-2 text-fg-muted";
  const sevLabel =
    d.sev === "breaking" ? "BREAKING" :
    d.sev === "deprecation" ? "DEPRECATION" :
    d.sev === "additive" ? "ADDITIVE" :
    "COSMETIC";
  const symCls =
    d.sym === "✕" ? "text-red" :
    d.sym === "+" ? "text-green" :
    d.sym === "△" ? "text-amber" :
    "text-fg-muted";
  const cardCls = d.selected ? "ring-2 ring-cyan/40 bg-cyan/[0.03]" : "hover:bg-surface-2";

  return (
    <div className={`relative overflow-hidden rounded-md border border-line bg-surface ${cardCls}`}>
      <span className={`absolute inset-y-0 left-0 w-[3px] ${ribbon}`} />
      <div className="px-3 py-2.5 pl-4">
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          <span className={`rounded border px-1.5 py-px font-mono text-[9px] font-semibold uppercase tracking-wider ${sevPill}`}>{sevLabel}</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">{d.op}</span>
          <span className={`font-mono text-[12px] font-semibold ${symCls}`}>{d.sym}</span>
          <code className="truncate font-mono text-[11px] text-fg">{d.path}</code>
          {d.consumers !== undefined && (
            <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[9.5px] text-purple">
              <span className="size-1 rounded-full bg-purple" />
              {d.consumers} consumers
            </span>
          )}
        </div>
        <div className="mb-2 text-[12.5px] leading-snug text-fg">{d.title}</div>
        <div className="overflow-hidden rounded border border-line bg-surface-2/60 py-1.5">{d.snippet}</div>
        <div className="mt-2 flex items-start gap-1.5 font-mono text-[10.5px] text-fg-muted">
          <span className="text-fg-dim">why:</span>
          <span>{d.why}</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <button className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[9.5px] text-fg-muted hover:text-fg">Mark reviewed</button>
          <button className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[9.5px] text-fg-muted hover:text-fg">+ Migration note</button>
          <button className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[9.5px] text-fg-muted hover:text-fg">⏭ Defer to v3</button>
          <a href="#" className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[9.5px] text-fg-muted hover:text-fg">Open in spec →</a>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SELECTED DIFF DETAIL (RIGHT COLUMN)
   ========================================================================= */

function SelectedDiffDetail() {
  return (
    <div className="flex flex-col">
      {/* banner */}
      <div className="flex items-start gap-3 border-b border-red/20 bg-red/[0.04] px-5 py-4">
        <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md border border-red/40 bg-red/[0.08] font-mono text-[12px] font-bold text-red">!</span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="rounded border border-red/40 bg-red/[0.08] px-1.5 py-px font-mono text-[10px] font-semibold uppercase tracking-wider text-red">Breaking</span>
            <span className="font-mono text-[10.5px] text-fg-muted">d2 · v2.4 → v2.5</span>
          </div>
          <h3 className="mt-1 text-[14px] font-semibold leading-tight text-fg">Response field result.enabled changed from boolean to enum</h3>
          <p className="mt-1 text-[11.5px] text-red/80">Required response field shape changed · clients reading result.enabled will see undefined.</p>
        </div>
      </div>

      <SchemaDiffViewer />
      <ClientImpact />
      <ConsumerImpact />
      <AutoMitigation />
      <MigrationGuidePreview />
      <LinkedDiscussions />
      <ReviewsStrip />
    </div>
  );
}

function SchemaDiffViewer() {
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Schema diff · OpenAPI</h4>
        <div className="flex gap-1.5 font-mono text-[10px] text-fg-muted">
          <span><span className="mr-1 inline-block size-2 translate-y-[1px] rounded-sm bg-red/30" />removed</span>
          <span><span className="mr-1 inline-block size-2 translate-y-[1px] rounded-sm bg-green/30" />added</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line">
        <div className="bg-surface-2/40">
          <div className="flex items-center justify-between border-b border-line px-2.5 py-1.5">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-red/80">v2.4 · current</span>
            <span className="font-mono text-[9.5px] text-fg-dim">openapi.yaml</span>
          </div>
          <div className="px-1 py-1.5 font-mono text-[10px] leading-[1.7]">
            <YamlLine n="408">  paths:</YamlLine>
            <YamlLine n="409">    /v1/keys.verify:</YamlLine>
            <YamlLine n="410">      post:</YamlLine>
            <YamlLine n="411">        responses:</YamlLine>
            <YamlLine n="412">          "200":</YamlLine>
            <YamlLine n="413">            content:</YamlLine>
            <YamlLine n="414">              application/json:</YamlLine>
            <YamlLine n="415">                schema:</YamlLine>
            <YamlLine n="416">                  type: object</YamlLine>
            <YamlLine n="417">                  required:</YamlLine>
            <YamlLine n="418">                    - valid</YamlLine>
            <YamlLine n="419">                    - result</YamlLine>
            <YamlLine n="420">                  properties:</YamlLine>
            <YamlLine n="421" tone="red">                    valid:</YamlLine>
            <YamlLine n="422" tone="red">                      type: boolean</YamlLine>
            <YamlLine n="423" tone="red">                    result:</YamlLine>
            <YamlLine n="424" tone="red">                      type: object</YamlLine>
            <YamlLine n="425" tone="red">                      required:</YamlLine>
            <YamlLine n="426" tone="red">                        - enabled</YamlLine>
            <YamlLine n="427" tone="red">                        - remaining</YamlLine>
            <YamlLine n="428" tone="red">                      properties:</YamlLine>
            <YamlLine n="429" tone="red" highlight>                        enabled:</YamlLine>
            <YamlLine n="430" tone="red" highlight>                          type: boolean</YamlLine>
            <YamlLine n="431" tone="red">                        remaining:</YamlLine>
            <YamlLine n="432" tone="red">                          type: integer</YamlLine>
          </div>
        </div>
        <div className="bg-surface-2/40">
          <div className="flex items-center justify-between border-b border-line px-2.5 py-1.5">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-green/80">v2.5 · candidate</span>
            <span className="font-mono text-[9.5px] text-fg-dim">openapi.yaml</span>
          </div>
          <div className="px-1 py-1.5 font-mono text-[10px] leading-[1.7]">
            <YamlLine n="408">  paths:</YamlLine>
            <YamlLine n="409">    /v1/keys.verify:</YamlLine>
            <YamlLine n="410">      post:</YamlLine>
            <YamlLine n="411">        responses:</YamlLine>
            <YamlLine n="412">          "200":</YamlLine>
            <YamlLine n="413">            content:</YamlLine>
            <YamlLine n="414">              application/json:</YamlLine>
            <YamlLine n="415">                schema:</YamlLine>
            <YamlLine n="416">                  type: object</YamlLine>
            <YamlLine n="417">                  required:</YamlLine>
            <YamlLine n="418">                    - valid</YamlLine>
            <YamlLine n="419">                    - result</YamlLine>
            <YamlLine n="420">                  properties:</YamlLine>
            <YamlLine n="421" tone="green">                    valid:</YamlLine>
            <YamlLine n="422" tone="green">                      type: boolean</YamlLine>
            <YamlLine n="423" tone="green">                    result:</YamlLine>
            <YamlLine n="424" tone="green">                      type: object</YamlLine>
            <YamlLine n="425" tone="green">                      required:</YamlLine>
            <YamlLine n="426" tone="green">                        - state</YamlLine>
            <YamlLine n="427" tone="green">                        - remaining</YamlLine>
            <YamlLine n="428" tone="green">                      properties:</YamlLine>
            <YamlLine n="429" tone="green" highlight>                        state:</YamlLine>
            <YamlLine n="430" tone="green" highlight>                          type: string</YamlLine>
            <YamlLine n="431" tone="green" highlight>                          enum: [enabled,</YamlLine>
            <YamlLine n="432" tone="green" highlight>                            disabled, expired]</YamlLine>
          </div>
        </div>
      </div>
    </div>
  );
}

function YamlLine({ n, tone, highlight, children }: { n: string; tone?: "red" | "green"; highlight?: boolean; children: React.ReactNode }) {
  const cls =
    tone === "red"
      ? `bg-red/[0.06] text-red/90 ${highlight ? "bg-red/[0.14] [box-shadow:inset_2px_0_0_var(--color-red)]" : ""}`
      : tone === "green"
      ? `bg-green/[0.06] text-green/90 ${highlight ? "bg-green/[0.14] [box-shadow:inset_2px_0_0_var(--color-green)]" : ""}`
      : "text-fg-muted";
  return (
    <div className={`grid grid-cols-[24px_1fr] items-baseline gap-1.5 ${cls}`}>
      <span className="select-none text-right font-mono text-[9px] text-fg-dim/70">{n}</span>
      <code className="whitespace-pre">{children}</code>
    </div>
  );
}

function ClientImpact() {
  return (
    <div className="border-b border-line px-5 py-4">
      <h4 className="mb-2 text-[12px] font-semibold">What clients see</h4>
      <div className="space-y-2">
        <div>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-red/70">before · v2.4</div>
          <pre className="overflow-x-auto rounded border border-red/20 bg-red/[0.04] px-3 py-2 font-mono text-[10.5px] leading-[1.7] text-fg-muted">
{`{ "valid": `}<span className="text-green">true</span>{`, "result": { "enabled": `}<span className="text-green">true</span>{`, "remaining": `}<span className="text-green">412</span>{` } }`}
          </pre>
        </div>
        <div>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-green/70">after · v2.5</div>
          <pre className="overflow-x-auto rounded border border-green/20 bg-green/[0.04] px-3 py-2 font-mono text-[10.5px] leading-[1.7] text-fg-muted">
{`{ "valid": `}<span className="text-green">true</span>{`, "result": { "state": `}<span className="text-amber">"enabled"</span>{`, "remaining": `}<span className="text-green">412</span>{` } }`}
          </pre>
        </div>
      </div>
    </div>
  );
}

function ConsumerImpact() {
  const rows: Array<{ name: string; sdk: string; lang: string; ver: string; lastSeen: string; sev: "would-break" | "safe" | "no-ref"; fix: string }> = [
    { name: "fireworks-ai", sdk: "TypeScript", lang: "ts", ver: "0.18", lastSeen: "4m ago", sev: "would-break", fix: "Map result.enabled → state==='enabled'" },
    { name: "cal.com", sdk: "Python", lang: "py", ver: "1.2", lastSeen: "1h", sev: "would-break", fix: "Update pydantic model" },
    { name: "midday", sdk: "Go", lang: "go", ver: "0.4", lastSeen: "now", sev: "safe", fix: "Already uses union type" },
    { name: "papermark", sdk: "raw curl", lang: "sh", ver: "—", lastSeen: "3h", sev: "would-break", fix: "Notify · no SDK update path" },
    { name: "dub", sdk: "TypeScript", lang: "ts", ver: "0.20", lastSeen: "12m", sev: "would-break", fix: "SDK auto-bump on regen" },
    { name: "mintlify", sdk: "TypeScript", lang: "ts", ver: "0.21", lastSeen: "2h", sev: "no-ref", fix: "No reference to enabled · ok" },
    { name: "resend", sdk: "Go", lang: "go", ver: "0.4", lastSeen: "8h", sev: "would-break", fix: "Regen SDK from v2.5 spec" },
    { name: "formbricks", sdk: "TypeScript", lang: "ts", ver: "0.18", lastSeen: "2d", sev: "would-break", fix: "Migrate then bump SDK" },
  ];
  return (
    <div className="border-b border-line bg-purple/[0.02] px-5 py-4">
      <div className="mb-2.5 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold text-fg">
            Consumer impact <span className="ml-1.5 font-mono text-[10px] font-normal text-purple">38 reference this field</span>
          </h4>
          <div className="font-mono text-[10px] text-fg-dim">last 24h · grouped by workspace</div>
        </div>
        <a href="#" className="font-mono text-[10px] text-purple hover:underline">Open consumer report →</a>
      </div>
      <div className="overflow-hidden rounded-md border border-purple/15 bg-surface">
        <div className="grid grid-cols-[1fr_70px_55px_60px_70px] gap-2 border-b border-purple/15 bg-surface-2/40 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <span>customer / SDK</span>
          <span>lang · ver</span>
          <span className="text-right">last</span>
          <span className="text-right">severity</span>
          <span className="truncate">suggested fix</span>
        </div>
        {rows.map((r) => {
          const sevPill =
            r.sev === "would-break" ? "border-red/40 bg-red/[0.06] text-red" :
            r.sev === "safe" ? "border-green/30 bg-green/[0.05] text-green" :
            "border-line bg-surface-2 text-fg-dim";
          return (
            <div key={r.name} className="grid grid-cols-[1fr_70px_55px_60px_70px] items-center gap-2 border-t border-purple/10 px-2.5 py-1.5 text-[10.5px] hover:bg-purple/[0.03] first:border-t-0">
              <div className="min-w-0">
                <div className="truncate text-fg">{r.name}</div>
                <div className="truncate font-mono text-[9.5px] text-fg-dim">{r.sdk}</div>
              </div>
              <span className="font-mono text-[10px] text-fg-muted">{r.lang} · {r.ver}</span>
              <span className="mono-num text-right text-[10px] text-fg-dim">{r.lastSeen}</span>
              <span className={`inline-flex items-center justify-center rounded-full border px-1 py-px font-mono text-[8.5px] uppercase tracking-wider ${sevPill}`}>
                {r.sev === "would-break" ? "break" : r.sev === "safe" ? "safe" : "no-ref"}
              </span>
              <span className="truncate font-mono text-[9.5px] text-fg-muted">{r.fix}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AutoMitigation() {
  const opts: Array<{ k: string; t: string; sub: string; rec?: boolean }> = [
    { k: "A", t: "Keep enabled as deprecated alias alongside state until v3", sub: "Backwards compatible · 90-day migration window", rec: true },
    { k: "B", t: "Ship dual-field response for 90-day grace period", sub: "Both enabled and state present in payload" },
    { k: "C", t: "Force major version bump — break compatibility cleanly", sub: "v3.0.0 · all SDKs regenerated · clear changelog" },
  ];
  return (
    <div className="border-b border-cyan/20 bg-cyan/[0.02] px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <h4 className="flex items-center gap-2 text-[12px] font-semibold text-cyan">
            <span className="grid size-4 place-items-center rounded-full bg-cyan/15 font-mono text-[8px] font-bold text-cyan">AI</span>
            Auto-suggested mitigation
          </h4>
          <div className="font-mono text-[10px] text-fg-dim">3 strategies · ranked by impact / effort</div>
        </div>
      </div>
      <div className="space-y-2">
        {opts.map((o) => (
          <div key={o.k} className={`flex items-start gap-2.5 rounded-md border px-3 py-2 ${o.rec ? "border-cyan/40 bg-cyan/[0.04]" : "border-line bg-surface"}`}>
            <span className={`grid size-5 shrink-0 place-items-center rounded-full font-mono text-[10px] font-bold ${o.rec ? "bg-cyan text-canvas" : "border border-line-strong bg-surface-2 text-fg-muted"}`}>{o.k}</span>
            <div className="min-w-0 flex-1">
              <div className={`text-[11.5px] font-medium ${o.rec ? "text-cyan" : "text-fg"}`}>{o.t}</div>
              <div className="font-mono text-[10px] text-fg-dim">{o.sub}</div>
            </div>
            <button className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[10px] ${o.rec ? "border-cyan/40 bg-cyan/[0.10] text-cyan hover:bg-cyan/15" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>Apply</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function MigrationGuidePreview() {
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Migration guide preview</h4>
        <Link to="/app/changelog" className="font-mono text-[10px] text-fg-muted hover:text-fg">Open in /app/changelog →</Link>
      </div>
      <div className="overflow-hidden rounded-md border border-line bg-surface-2/60 px-3 py-2.5 font-mono text-[10.5px] leading-[1.75] text-fg-muted">
        <span className="text-fg">## v2.5 · result.enabled → result.state</span>
        <br />
        <br />
        <span className="text-fg-dim">The boolean</span> <code className="text-fg">result.enabled</code> <span className="text-fg-dim">has been replaced by an enum</span> <code className="text-fg">result.state: "enabled" | "disabled" | "expired"</code><span className="text-fg-dim">.</span>
        <br />
        <br />
        <span className="text-cyan">### Before</span>
        <br />
        <code>{'if (res.result.enabled) { /* ok */ }'}</code>
        <br />
        <br />
        <span className="text-cyan">### After</span>
        <br />
        <code>{'if (res.result.state === "enabled") { /* ok */ }'}</code>
        <br />
        <br />
        <span className="text-fg-dim">Deprecation timeline:</span> <span className="text-amber">90 days</span><span className="text-fg-dim">. SDKs published from this release map both forms transparently.</span>
      </div>
    </div>
  );
}

function LinkedDiscussions() {
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Linked discussions</h4>
        <span className="font-mono text-[10px] text-fg-muted">2 PR comments · 1 Slack thread</span>
      </div>
      <div className="space-y-2">
        <Discussion
          src="PR #5804"
          author="chronark"
          avatar={A.chronark}
          ts="2h"
          text="We need to keep the boolean form alive for at least 90 days — too many SDKs in the wild rely on result.enabled to be a bool. Let's go with mitigation A."
        />
        <Discussion
          src="PR #5804"
          author="ogzhanolguncu"
          avatar={A.ogzhan}
          ts="1h"
          text="Agree. I'll add the dual-field response in a follow-up so older SDKs don't crash on missing field."
        />
        <Discussion
          src="Slack #unkey-api"
          author="perkinsjr"
          avatar={A.perkinsjr}
          ts="14m"
          text="Already messaged fireworks-ai and cal.com about the upcoming change. Both said they'll regen SDKs once we announce."
          slack
        />
      </div>
    </div>
  );
}

function Discussion({ src, author, avatar, ts, text, slack }: { src: string; author: string; avatar: string; ts: string; text: string; slack?: boolean }) {
  return (
    <div className={`flex gap-2.5 rounded-md border px-3 py-2 ${slack ? "border-purple/15 bg-purple/[0.02]" : "border-line bg-surface-2/40"}`}>
      <img src={avatar} alt="" className="!size-6 shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="mb-0.5 flex items-center gap-2 text-[11px]">
          <span className="font-medium text-fg">{author}</span>
          <span className={`font-mono text-[9.5px] ${slack ? "text-purple" : "text-fg-dim"}`}>on {src}</span>
          <span className="ml-auto font-mono text-[9.5px] text-fg-dim">{ts} ago</span>
        </div>
        <div className="text-[11.5px] leading-snug text-fg-muted">{text}</div>
      </div>
    </div>
  );
}

function ReviewsStrip() {
  return (
    <div className="px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Reviews</h4>
        <span className="font-mono text-[10px] text-fg-muted">2 reviewers required for breaking changes</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-2.5 rounded-md border border-green/30 bg-green/[0.04] px-3 py-2">
          <img src={A.chronark} alt="" className="!size-7" />
          <div className="min-w-0 flex-1">
            <div className="text-[12px] font-medium text-fg">chronark</div>
            <div className="font-mono text-[10px] text-green">approved · 14m ago</div>
          </div>
          <span className="grid size-5 place-items-center rounded-full bg-green text-canvas">✓</span>
        </div>
        <div className="flex items-center gap-2.5 rounded-md border border-amber/30 bg-amber/[0.04] px-3 py-2">
          <img src={A.flo} alt="" className="!size-7" />
          <div className="min-w-0 flex-1">
            <div className="text-[12px] font-medium text-fg">Flo4604</div>
            <div className="font-mono text-[10px] text-amber">pending · auto-pinged 4m ago</div>
          </div>
          <span className="grid size-5 place-items-center rounded-full border border-amber/40 bg-amber/[0.08] font-mono text-[10px] text-amber">···</span>
        </div>
      </div>
      <button className="mt-3 w-full rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-2 font-mono text-[11px] font-semibold text-cyan hover:bg-cyan/10">✓ Mark this change reviewed</button>
    </div>
  );
}

/* =========================================================================
   4. ALL SERVICES TABLE
   ========================================================================= */

type ServiceRow = {
  name: string;
  prod: string;
  candidate: string;
  red: number;
  amber: number;
  green: number;
  lastPublished: string;
  owner: string;
  ownerAv: string;
  status: "live" | "pending" | "uptodate" | "drift";
  highlight?: boolean;
};

const SERVICES: ServiceRow[] = [
  { name: "production-api", prod: "v2.4", candidate: "v2.5", red: 4, amber: 7, green: 18, lastPublished: "2h ago", owner: "perkinsjr", ownerAv: A.perkinsjr, status: "pending", highlight: true },
  { name: "billing-api", prod: "v1.18.2", candidate: "v1.18.2", red: 0, amber: 0, green: 0, lastPublished: "3d ago", owner: "chronark", ownerAv: A.chronark, status: "uptodate" },
  { name: "mail-api", prod: "v0.7.4", candidate: "v0.7.5", red: 0, amber: 1, green: 4, lastPublished: "6h ago", owner: "ogzhanolguncu", ownerAv: A.ogzhan, status: "live" },
  { name: "gateway-api", prod: "v3.2.1", candidate: "(runtime drift)", red: 0, amber: 2, green: 0, lastPublished: "8d ago", owner: "Flo4604", ownerAv: A.flo, status: "drift" },
];

function ServicesTable() {
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div>
          <h3 className="text-[13px] font-semibold">All API services · contracts</h3>
          <div className="mt-0.5 font-mono text-[10.5px] text-fg-dim">4 services · click row to scroll into review</div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Export</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Track service</button>
        </div>
      </div>
      <div className="grid grid-cols-[1.4fr_85px_120px_1fr_85px_85px_100px] gap-3 border-b border-line bg-surface-2/40 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>service</span>
        <span>prod</span>
        <span>candidate</span>
        <span>changes pending (red / amber / green)</span>
        <span className="text-right">last published</span>
        <span>owner</span>
        <span className="text-right">status</span>
      </div>
      {SERVICES.map((s) => <ServiceRow key={s.name} s={s} />)}
    </section>
  );
}

function ServiceRow({ s }: { s: ServiceRow }) {
  const statusPill =
    s.status === "pending" ? "border-amber/40 bg-amber/[0.06] text-amber" :
    s.status === "live" ? "border-green/40 bg-green/[0.05] text-green" :
    s.status === "drift" ? "border-amber/40 bg-amber/[0.08] text-amber" :
    "border-line-strong bg-surface-2 text-fg-muted";
  const statusLabel =
    s.status === "pending" ? "pending review" :
    s.status === "live" ? "live" :
    s.status === "drift" ? "drift detected" :
    "up to date";
  const dot =
    s.status === "pending" ? "bg-amber" :
    s.status === "live" ? "bg-green" :
    s.status === "drift" ? "bg-amber" :
    "bg-fg-muted";
  const total = s.red + s.amber + s.green;
  return (
    <div className={`grid grid-cols-[1.4fr_85px_120px_1fr_85px_85px_100px] items-center gap-3 border-t border-line px-5 py-3 text-[12px] hover:bg-surface-2 ${s.highlight ? "ring-1 ring-cyan/30 bg-cyan/[0.025]" : ""}`}>
      <div className="flex items-center gap-2 min-w-0">
        <span className={`size-1.5 rounded-full ${s.highlight ? "bg-cyan ring-3 ring-cyan/15" : "bg-fg-muted"}`} />
        <span className={`truncate font-medium ${s.highlight ? "text-cyan" : "text-fg"}`}>{s.name}</span>
      </div>
      <span className="font-mono text-[11px] text-fg">{s.prod}</span>
      <span className={`font-mono text-[11px] ${s.status === "drift" ? "text-amber" : s.highlight ? "text-cyan" : "text-fg-muted"}`}>{s.candidate}</span>
      <div className="min-w-0">
        {total === 0 ? (
          <span className="font-mono text-[10.5px] text-fg-dim">no pending changes</span>
        ) : (
          <div className="flex items-center gap-2">
            <div className="flex h-1.5 flex-1 overflow-hidden rounded">
              {s.red > 0 && <span className="bg-red" style={{ width: `${(s.red / total) * 100}%` }} />}
              {s.amber > 0 && <span className="bg-amber" style={{ width: `${(s.amber / total) * 100}%` }} />}
              {s.green > 0 && <span className="bg-green" style={{ width: `${(s.green / total) * 100}%` }} />}
            </div>
            <span className="mono-num font-mono text-[10.5px]">
              <span className="text-red">{s.red}</span>
              <span className="text-fg-dim"> · </span>
              <span className="text-amber">{s.amber}</span>
              <span className="text-fg-dim"> · </span>
              <span className="text-green">{s.green}</span>
            </span>
          </div>
        )}
      </div>
      <span className="mono-num text-right text-[10.5px] text-fg-muted">{s.lastPublished}</span>
      <span className="flex items-center gap-1.5 truncate">
        <img src={s.ownerAv} alt="" className="!size-4" />
        <span className="truncate text-[11px] text-fg-muted">{s.owner}</span>
      </span>
      <span className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider ${statusPill}`}>
        <span className={`size-1 rounded-full ${dot}`} />
        {statusLabel}
        {s.status === "drift" && <Link to="/app/playground" className="ml-0.5 underline-offset-2 hover:underline">→</Link>}
      </span>
    </div>
  );
}

/* =========================================================================
   5. VERSION TIMELINE
   ========================================================================= */

type VersionMarker = { ver: string; date: string; tone: "green" | "amber" | "red" | "cyan"; breaking: number };

const MARKERS: VersionMarker[] = [
  { ver: "v2.0.0", date: "Nov 02", tone: "amber", breaking: 0 },
  { ver: "v2.0.4", date: "Nov 14", tone: "green", breaking: 0 },
  { ver: "v2.0.119", date: "Dec 01", tone: "red", breaking: 1 },
  { ver: "v2.1", date: "Dec 12", tone: "green", breaking: 0 },
  { ver: "v2.1.4", date: "Dec 22", tone: "green", breaking: 0 },
  { ver: "v2.2", date: "Jan 08", tone: "amber", breaking: 0 },
  { ver: "v2.2.6", date: "Jan 22", tone: "green", breaking: 0 },
  { ver: "v2.3", date: "Feb 04", tone: "red", breaking: 1 },
  { ver: "v2.3.2", date: "Feb 16", tone: "green", breaking: 0 },
  { ver: "v2.3.8", date: "Feb 28", tone: "amber", breaking: 0 },
  { ver: "v2.4", date: "Mar 18", tone: "red", breaking: 1 },
  { ver: "v2.4.1", date: "Apr 02", tone: "green", breaking: 0 },
  { ver: "v2.4.3", date: "Apr 18", tone: "green", breaking: 0 },
  { ver: "v2.5", date: "May 01", tone: "cyan", breaking: 4 },
];

function VersionTimeline() {
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-semibold">production-api · version history</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">47 deployed versions over 6 months</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <Swatch color="var(--color-green)" label="additive" />
          <Swatch color="var(--color-amber)" label="deprecation" />
          <Swatch color="var(--color-red)" label="breaking" />
          <Swatch color="var(--color-cyan)" label="candidate" />
        </div>
      </div>

      {/* horizontal timeline */}
      <div className="relative px-5 py-6">
        <div className="absolute inset-x-5 top-1/2 h-px bg-line-strong" />
        <div className="relative grid grid-cols-[repeat(14,minmax(0,1fr))] items-center gap-0">
          {MARKERS.map((m, i) => (
            <div key={m.ver} className="relative flex flex-col items-center" style={{ gridColumn: i + 1 }}>
              <span className={`mb-1 font-mono text-[10px] ${m.tone === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{m.ver}</span>
              <span className={`relative grid size-3 place-items-center rounded-full ${
                m.tone === "green" ? "bg-green" :
                m.tone === "amber" ? "bg-amber" :
                m.tone === "red" ? "bg-red" :
                "bg-cyan ring-3 ring-cyan/20 [box-shadow:0_0_8px_rgba(34,211,238,0.5)]"
              }`}>
                {m.tone === "cyan" && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                )}
              </span>
              <span className="mt-1.5 font-mono text-[9.5px] text-fg-dim">{m.date}</span>
              {m.breaking > 0 && (
                <span className={`mt-1 rounded border px-1 py-px font-mono text-[8.5px] uppercase tracking-wider ${
                  m.tone === "cyan" ? "border-cyan/30 bg-cyan/[0.08] text-cyan" : "border-red/30 bg-red/[0.05] text-red"
                }`}>
                  {m.breaking} brk
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <RecentReleases />
    </section>
  );
}

function Swatch({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-block size-1.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

type Release = {
  ver: string;
  date: string;
  by: string;
  avatar: string;
  summary: string;
  brk: number;
  dep: number;
  add: number;
  rollback?: boolean;
};

const RELEASES: Release[] = [
  { ver: "v2.5", date: "May 1, 14:02", by: "perkinsjr", avatar: A.perkinsjr, summary: "result.enabled → state enum · keys.batch · /v1/identities.search", brk: 4, dep: 7, add: 18 },
  { ver: "v2.4.3", date: "Apr 18", by: "chronark", avatar: A.chronark, summary: "Cosmetic doc fixes · clarified ratelimit fields", brk: 0, dep: 0, add: 6 },
  { ver: "v2.4.1", date: "Apr 02", by: "ogzhanolguncu", avatar: A.ogzhan, summary: "Added optional metadata field on /v1/keys.update", brk: 0, dep: 0, add: 1 },
  { ver: "v2.4", date: "Mar 18", by: "perkinsjr", avatar: A.perkinsjr, summary: "Removed legacy /v1/auth.legacy endpoint · replaced by /v1/keys.verify", brk: 1, dep: 2, add: 3 },
  { ver: "v2.3.8", date: "Feb 28", by: "chronark", avatar: A.chronark, summary: "Deprecated expires field · added expiresAt", brk: 0, dep: 1, add: 0 },
  { ver: "v2.3", date: "Feb 04", by: "perkinsjr", avatar: A.perkinsjr, summary: "Renamed /v1/identity.* → /v1/identities.* (with redirect)", brk: 1, dep: 4, add: 0 },
  { ver: "v2.0.119", date: "Dec 01, 14:18", by: "ogzhanolguncu", avatar: A.ogzhan, summary: "Removed JWT cold-path · ROLLED BACK after 14m due to unreviewed breaking change", brk: 1, dep: 0, add: 0, rollback: true },
  { ver: "v2.0.4", date: "Nov 14", by: "Flo4604", avatar: A.flo, summary: "Added optional cache header · purely additive", brk: 0, dep: 0, add: 2 },
];

function RecentReleases() {
  return (
    <div className="border-t border-line px-5 py-4">
      <div className="mb-2.5 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">8 most recent releases</h4>
        <Link to="/app/changelog" className="font-mono text-[11px] text-fg-muted hover:text-fg">All releases →</Link>
      </div>
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
        {RELEASES.map((r) => (
          <Link
            key={r.ver}
            to="/app/changelog"
            className={`flex items-start gap-3 rounded-md border px-3 py-2.5 text-[12px] hover:bg-surface-2 ${
              r.rollback ? "border-red/30 bg-red/[0.03]" : "border-line bg-surface"
            }`}
          >
            <span className="font-mono text-[12px] font-semibold tracking-tight text-fg">{r.ver}</span>
            <div className="min-w-0 flex-1">
              <div className="mb-0.5 flex items-center gap-1.5 text-[11px]">
                <img src={r.avatar} alt="" className="!size-3.5" />
                <span className="text-fg-muted">{r.by}</span>
                <span className="text-fg-dim">·</span>
                <span className="font-mono text-[10px] text-fg-dim">{r.date}</span>
                {r.rollback && (
                  <span className="ml-auto rounded border border-red/40 bg-red/[0.08] px-1.5 py-px font-mono text-[8.5px] uppercase tracking-wider text-red">rolled back</span>
                )}
              </div>
              <div className={`truncate text-[11.5px] ${r.rollback ? "text-red/85" : "text-fg-muted"}`}>{r.summary}</div>
              <div className="mt-1 flex gap-1.5 font-mono text-[9.5px]">
                <span className={`rounded border px-1 py-px ${r.brk > 0 ? "border-red/30 bg-red/[0.05] text-red" : "border-line bg-surface-2 text-fg-dim"}`}>{r.brk} breaking</span>
                <span className={`rounded border px-1 py-px ${r.dep > 0 ? "border-amber/30 bg-amber/[0.05] text-amber" : "border-line bg-surface-2 text-fg-dim"}`}>{r.dep} deprec.</span>
                <span className={`rounded border px-1 py-px ${r.add > 0 ? "border-green/30 bg-green/[0.05] text-green" : "border-line bg-surface-2 text-fg-dim"}`}>{r.add} additive</span>
                {r.rollback && (
                  <Link to="/app/incident" className="ml-auto rounded border border-red/30 bg-red/[0.05] px-1 py-px text-red hover:bg-red/10">incident →</Link>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   6. CONSUMER SDK ECOSYSTEM
   ========================================================================= */

type SdkCard = {
  name: string;
  ver: string;
  downloads: string;
  workspaces: string;
  lastPublished: string;
  ready: boolean;
  autoPublish: boolean;
  preview?: boolean;
  lang: string;
};

const SDKS: SdkCard[] = [
  { name: "TypeScript", ver: "0.20.4", downloads: "1.4M", workspaces: "184", lastPublished: "2d", ready: true, autoPublish: true, lang: "ts" },
  { name: "Python", ver: "0.18.0", downloads: "412k", workspaces: "92", lastPublished: "3d", ready: true, autoPublish: true, lang: "py" },
  { name: "Go", ver: "0.4.2", downloads: "84k", workspaces: "48", lastPublished: "5d", ready: true, autoPublish: true, lang: "go" },
  { name: "Rust", ver: "0.2.1", downloads: "12k", workspaces: "18", lastPublished: "8d", ready: false, autoPublish: true, lang: "rs" },
  { name: "PHP", ver: "0.6.0", downloads: "28k", workspaces: "32", lastPublished: "6d", ready: true, autoPublish: true, lang: "php" },
  { name: "Ruby", ver: "0.3.1", downloads: "8.4k", workspaces: "14", lastPublished: "12d", ready: false, autoPublish: false, lang: "rb" },
  { name: "Java", ver: "0.1.0", downloads: "2.1k", workspaces: "6", lastPublished: "21d", ready: false, autoPublish: false, lang: "java", preview: true },
  { name: ".NET", ver: "0.1.0", downloads: "1.4k", workspaces: "4", lastPublished: "21d", ready: false, autoPublish: false, lang: "cs", preview: true },
];

function SdkEcosystem() {
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-semibold">Consumer SDKs we generate from this spec</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">412 downstream consumers across 8 languages</div>
        </div>
        <span className="font-mono text-[11px] text-purple">8 SDKs · auto-regen on promote</span>
      </div>

      <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
        {SDKS.map((s) => <SdkCardView key={s.name} s={s} />)}
      </div>

      <SdkPipeline />
    </section>
  );
}

function SdkCardView({ s }: { s: SdkCard }) {
  return (
    <div className="bg-surface px-4 py-3.5">
      <div className="mb-1.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid size-5 place-items-center rounded border border-line-strong bg-surface-2 font-mono text-[8.5px] font-bold text-fg-muted">{s.lang}</span>
          <span className="text-[12.5px] font-medium text-fg">{s.name}</span>
        </div>
        {s.preview && <span className="rounded border border-purple/30 bg-purple/[0.06] px-1 py-px font-mono text-[8.5px] uppercase tracking-wider text-purple">preview</span>}
      </div>
      <div className="font-mono text-[14px] font-semibold tracking-tight text-fg">{s.ver}</div>
      <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-0.5 font-mono text-[10px]">
        <span className="text-fg-dim">downloads</span>
        <span className="text-right text-fg">{s.downloads}/mo</span>
        <span className="text-fg-dim">workspaces</span>
        <span className="text-right text-fg-muted">{s.workspaces}</span>
        <span className="text-fg-dim">last pub</span>
        <span className="text-right text-fg-muted">{s.lastPublished}</span>
      </div>
      <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2 font-mono text-[9.5px]">
        <span className={`inline-flex items-center gap-1 ${s.ready ? "text-green" : "text-amber"}`}>
          <span className={s.ready ? "" : "animate-pulse"}>{s.ready ? "✓" : "✗"}</span> v2.5 ready
        </span>
        <span className={`inline-flex items-center gap-1 ${s.autoPublish ? "text-cyan" : "text-fg-dim"}`}>
          {s.autoPublish ? "✓ auto" : "✗ manual"}
        </span>
      </div>
    </div>
  );
}

function SdkPipeline() {
  const stages: Array<{ name: string; sub: string; active?: boolean }> = [
    { name: "OpenAPI spec change", sub: "v2.4 → v2.5" },
    { name: "SDK regen", sub: "8 languages", active: true },
    { name: "Publish", sub: "npm · pypi · crates · pkg" },
    { name: "Notify customers", sub: "412 workspaces" },
  ];
  return (
    <div className="border-t border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">SDK publish pipeline · current state</h4>
        <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1 text-[11px] font-semibold text-cyan hover:bg-cyan/10">↻ Force regenerate all SDKs</button>
      </div>
      <div className="flex items-stretch gap-1.5 overflow-x-auto">
        {stages.map((s, i) => (
          <div key={s.name} className="flex items-center gap-1.5">
            <div className={`flex w-[160px] flex-col gap-0.5 rounded-md border px-3 py-2 ${
              s.active ? "border-cyan/40 bg-cyan/[0.05] [box-shadow:0_0_12px_rgba(34,211,238,0.15)]" : "border-line-strong bg-surface-2"
            }`}>
              <div className="flex items-center gap-1.5">
                {s.active && (
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
                  </span>
                )}
                <span className={`font-mono text-[10.5px] uppercase tracking-wider ${s.active ? "text-cyan" : "text-fg-muted"}`}>{s.name}</span>
              </div>
              <span className="font-mono text-[10px] text-fg-dim">{s.sub}</span>
            </div>
            {i < stages.length - 1 && (
              <svg width="22" height="14" viewBox="0 0 22 14" className="shrink-0 text-fg-dim">
                <path d="M0 7 L18 7" stroke="currentColor" strokeWidth="1.2" />
                <path d="M14 3 L18 7 L14 11" stroke="currentColor" strokeWidth="1.2" fill="none" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   7. SPEC GROUND-TRUTH
   ========================================================================= */

function SpecGroundTruth() {
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-semibold">Where this spec comes from</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Three views must agree — source vs runtime vs tested</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10.5px] text-fg-dim">last validated 12m ago</span>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5 text-xs font-semibold text-cyan hover:bg-cyan/10">↻ Validate spec against runtime</button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-3">
        <SourceSpecCard />
        <GeneratedSpecCard />
        <TestedSpecCard />
      </div>
    </section>
  );
}

function SourceSpecCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold text-fg">Source spec</h4>
        <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[9.5px] uppercase tracking-wider text-green">
          source of truth
        </span>
      </div>
      <code className="block truncate font-mono text-[11px] text-fg">apps/api/openapi.yaml</code>
      <div className="mt-1 font-mono text-[10px] text-fg-dim">4,283 lines · YAML</div>
      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-2.5 font-mono text-[10px]">
        <div>
          <div className="text-fg-dim">latest commit</div>
          <Link to="/app/build" className="text-fg hover:underline">7zJ2cKx</Link>
        </div>
        <div>
          <div className="text-fg-dim">authored by</div>
          <span className="inline-flex items-center gap-1 text-fg">
            <img src={A.perkinsjr} alt="" className="!size-3" /> perkinsjr
          </span>
        </div>
        <div>
          <div className="text-fg-dim">edited</div>
          <span className="text-fg-muted">2h ago</span>
        </div>
        <div>
          <div className="text-fg-dim">prev edits</div>
          <span className="text-fg-muted">14 in 30d</span>
        </div>
      </div>
      <a href="#" className="mt-3 block border-t border-line pt-2.5 font-mono text-[10.5px] text-fg-muted hover:text-fg">Open openapi.yaml →</a>
    </div>
  );
}

function GeneratedSpecCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold text-fg">Generated spec</h4>
        <span className="rounded border border-amber/30 bg-amber/[0.05] px-1.5 py-px font-mono text-[9.5px] uppercase tracking-wider text-amber">
          drift · 2 paths
        </span>
      </div>
      <div className="font-mono text-[11px] text-fg">runtime introspection</div>
      <div className="mt-1 font-mono text-[10px] text-fg-dim">derived from live traffic on auth-api</div>
      <div className="mt-3 space-y-1.5 border-t border-line pt-2.5">
        <div className="flex items-start gap-1.5 text-[10.5px]">
          <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-amber" />
          <div className="min-w-0 flex-1">
            <code className="font-mono text-[10px] text-fg">/v1/identity.update</code>
            <div className="font-mono text-[9.5px] text-fg-dim">runtime returns 503 not in spec</div>
          </div>
        </div>
        <div className="flex items-start gap-1.5 text-[10.5px]">
          <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-amber" />
          <div className="min-w-0 flex-1">
            <code className="font-mono text-[10px] text-fg">/v1/keys.create</code>
            <div className="font-mono text-[9.5px] text-fg-dim">spec lists 200, runtime returns 201</div>
          </div>
        </div>
      </div>
      <a href="#" className="mt-3 block border-t border-line pt-2.5 font-mono text-[10.5px] text-fg-muted hover:text-fg">View introspected spec →</a>
    </div>
  );
}

function TestedSpecCard() {
  const coverage: Array<[string, number]> = [
    ["/v1/keys.verify", 100],
    ["/v1/keys.create", 100],
    ["/v1/keys.update", 84],
    ["/v1/keys.delete", 92],
    ["/v1/keys.batch", 0],
    ["/v1/identities.search", 0],
    ["/v1/ratelimit.limit", 100],
    ["/v1/policies.evaluate", 60],
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold text-fg">Tested spec</h4>
        <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[9.5px] uppercase tracking-wider text-green">
          47/52 passing
        </span>
      </div>
      <div className="font-mono text-[11px] text-fg">contract tests</div>
      <div className="mt-1 font-mono text-[10px] text-fg-dim">5 skipped · pending v2.5 implementation</div>
      <div className="mt-3 space-y-1 border-t border-line pt-2.5">
        {coverage.map(([path, pct]) => (
          <div key={path} className="grid grid-cols-[1fr_50px] items-center gap-2 text-[10px]">
            <code className="truncate font-mono text-[10px] text-fg-muted">{path}</code>
            <div className="flex items-center gap-1.5">
              <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                <span className={`block h-full ${pct === 100 ? "bg-green" : pct > 0 ? "bg-amber" : "bg-fg-dim"}`} style={{ width: `${pct || 4}%` }} />
              </span>
              <span className={`mono-num text-right font-mono text-[9.5px] ${pct === 100 ? "text-green" : pct > 0 ? "text-amber" : "text-fg-dim"}`}>{pct}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   8. PROMOTION POLICY
   ========================================================================= */

function PromotionPolicy() {
  const rules: Array<{ text: string; status: "ok" | "pending" | "fail" }> = [
    { text: "Breaking changes require 2 reviewer approvals", status: "pending" },
    { text: "Major version bump required for breaking changes (currently: minor → blocked)", status: "fail" },
    { text: "All affected consumers must be notified ≥7 days before promotion", status: "fail" },
    { text: "Must include a migration guide entry in /app/changelog", status: "ok" },
  ];
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2">
          <h3 className="text-[13px] font-semibold">Promotion policy</h3>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
            <span className="size-1 rounded-full bg-green" />
            enforced
          </span>
        </div>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">Edit policy →</a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        {rules.map((r, i) => {
          const ind =
            r.status === "ok" ? <span className="grid size-5 place-items-center rounded-full bg-green text-canvas">✓</span> :
            r.status === "pending" ? <span className="grid size-5 place-items-center rounded-full border border-amber/40 bg-amber/[0.08] font-mono text-[10px] text-amber">···</span> :
            <span className="grid size-5 place-items-center rounded-full bg-red font-mono text-[10px] font-bold text-canvas">✕</span>;
          const tone =
            r.status === "ok" ? "text-fg" :
            r.status === "pending" ? "text-amber" :
            "text-red";
          return (
            <div key={i} className="flex items-start gap-3 bg-surface px-5 py-3.5">
              {ind}
              <div className="min-w-0 flex-1">
                <div className={`text-[12px] ${tone}`}>{r.text}</div>
                <div className="mt-0.5 font-mono text-[10px] text-fg-dim">
                  {r.status === "ok" && "passing"}
                  {r.status === "pending" && "1 of 2 approvers · awaiting Flo4604"}
                  {r.status === "fail" && i === 1 && "candidate version is v2.5 (minor) but contains 4 breaking changes"}
                  {r.status === "fail" && i === 2 && "0 of 412 consumers notified · earliest send: 7d before promote"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="border-t border-line bg-surface-2/40 px-5 py-2.5 font-mono text-[10.5px] text-fg-muted">
        <span className="text-red">1 of 4 rules failing</span> · promotion blocked · override requires Owner role + audit log entry
      </div>
    </section>
  );
}

/* =========================================================================
   9. ACTIVITY LOG
   ========================================================================= */

const ACTIVITY: Array<{ who: string; avatar?: string; what: string; when: string; tone?: "cyan" | "purple" | "green" | "amber" }> = [
  { who: "perkinsjr", avatar: A.perkinsjr, what: "proposed breaking change in v2.5", when: "2h ago", tone: "amber" },
  { who: "Unkey AI", what: "auto-suggested mitigation generated · 3 strategies", when: "2h ago", tone: "purple" },
  { who: "chronark", avatar: A.chronark, what: "approved review · marked d2 reviewed", when: "14m ago", tone: "green" },
  { who: "perkinsjr", avatar: A.perkinsjr, what: "added migration note for result.enabled → state", when: "8m ago", tone: "cyan" },
  { who: "system", what: "affected consumers report computed · 38 consumers", when: "4m ago", tone: "purple" },
  { who: "system", what: "awaiting 2nd reviewer (Flo4604) · auto-pinged", when: "now", tone: "amber" },
];

function ActivityLog() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <h3 className="text-[13px] font-semibold">Activity</h3>
        <Link to="/app/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">Open full audit log →</Link>
      </div>
      <ul>
        {ACTIVITY.map((e, i) => {
          const dotCls =
            e.tone === "cyan" ? "bg-cyan" :
            e.tone === "green" ? "bg-green" :
            e.tone === "amber" ? "bg-amber" :
            e.tone === "purple" ? "bg-purple" :
            "bg-fg-muted";
          return (
            <li key={i} className="grid grid-cols-[14px_1fr_70px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] first:border-t-0 hover:bg-surface-2">
              <span className={`size-1.5 rounded-full ${dotCls}`} />
              <div className="flex min-w-0 items-center gap-2">
                {e.avatar ? (
                  <img src={e.avatar} alt="" className="!size-4" />
                ) : e.who === "Unkey AI" ? (
                  <span className="grid size-4 place-items-center rounded-full bg-purple/15 font-mono text-[8px] font-bold text-purple">AI</span>
                ) : (
                  <span className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[8px] text-fg-dim">⚙</span>
                )}
                <span className="font-medium text-fg">{e.who}</span>
                <span className="truncate text-fg-muted">{e.what}</span>
              </div>
              <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{e.when}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
