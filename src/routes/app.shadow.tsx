import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/shadow")({
  component: ShadowPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function ShadowPage() {
  return (
    <>
      <Header />
      <ActiveRunStrip />
      <RunConfiguration />
      <LiveDivergenceStream />
      <SelectedDivergenceDetail />
      <DivergenceChart />
      <ConsumerImpact />
      <ReplaySets />
      <PastRuns />
      <SafetyFooter />
    </>
  );
}

/* =========================================================================
   1 · HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Shadow</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Shadow traffic</h1>
          <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">1 run live</span>
        </div>
        <p className="mt-2 max-w-[860px] text-sm text-fg-muted">
          Mirror live production traffic to candidate deployments and compare responses
          <span className="text-fg-dim"> · </span>
          <span className="text-purple">safe by default</span>
          <span className="text-fg-dim"> — no side effects, prod response is the source of truth</span>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">View past runs</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New shadow run</button>
      </div>
    </section>
  );
}

/* =========================================================================
   2 · ACTIVE SHADOW RUN STRIP
   ========================================================================= */

function ActiveRunStrip() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-r from-cyan/[0.05] via-cyan/[0.02] to-transparent">
      <div className="grid grid-cols-1 items-center gap-5 px-5 py-4 lg:grid-cols-[auto_1fr_auto]">
        {/* LEFT — status + run label */}
        <div className="flex items-center gap-3">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-cyan" />
          </span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="rounded border border-cyan/40 bg-cyan/[0.08] px-2 py-px font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan">running</span>
              <span className="font-mono text-[10px] text-fg-dim">28m 14s</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 font-mono text-[12px]">
              <span className="text-fg">auth-api v2.4</span>
              <span className="rounded border border-line-strong bg-surface-2 px-1 py-px text-[9px] uppercase tracking-wider text-fg-muted">prod</span>
              <span className="text-fg-dim">→</span>
              <span className="text-cyan">v2.5</span>
              <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1 py-px text-[9px] uppercase tracking-wider text-cyan">candidate</span>
            </div>
          </div>
        </div>

        {/* CENTER — live counters */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <CounterBlock v="4,213" sub="req/s mirrored" tone="cyan" />
          <CounterBlock v="412k" sub="requests sampled" />
          <CounterBlock v="47" sub="divergences" tone="red" />
          <CounterBlock v="99.94%" sub="match rate" tone="green" />
        </div>

        {/* RIGHT — actions */}
        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] text-fg-muted hover:text-fg">Pause</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] text-fg-muted hover:text-fg">Stop</button>
          <button
            className="cursor-not-allowed rounded-md border border-green/20 bg-green/[0.04] px-2.5 py-1.5 text-[12px] text-green/50"
            title="47 unresolved divergences — promotion blocked"
            disabled
          >
            Promote candidate
          </button>
          <Link to="/app/build" className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-2.5 py-1.5 text-[12px] font-medium text-cyan hover:bg-cyan/15">
            Open candidate build →
          </Link>
        </div>
      </div>
    </section>
  );
}

function CounterBlock({ v, sub, tone }: { v: string; sub: string; tone?: "cyan" | "red" | "green" }) {
  const cls = tone === "cyan" ? "text-cyan" : tone === "red" ? "text-red" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="flex flex-col">
      <span className={`mono-num text-3xl font-semibold leading-none tracking-tighter ${cls}`}>{v}</span>
      <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">{sub}</span>
    </div>
  );
}

/* =========================================================================
   3 · RUN CONFIGURATION
   ========================================================================= */

function RunConfiguration() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Run configuration</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Started <span className="text-fg">28m ago</span> by <span className="text-fg">chronark</span> · run id <code className="font-mono text-[10px] text-fg-dim">shadow_xKj4Bt</code>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">↻ Edit</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">⤓ Export config</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-2">
        {/* LEFT — Source & target */}
        <div className="bg-surface px-5 py-4">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">source &amp; target</div>

          <div className="space-y-3">
            {/* SOURCE */}
            <div className="rounded-md border border-line bg-surface-2/40 px-3 py-3">
              <div className="mb-1 flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">source · production</span>
                <span className="size-1 rounded-full bg-green" />
                <span className="font-mono text-[10px] text-green">live</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[12px]">
                <Link to="/app/api" className="text-fg hover:underline">auth-api</Link>
                <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[10px] text-fg-muted">v2.4</span>
                <span className="text-fg-dim">·</span>
                <Link to="/app/deploy" className="text-fg-muted hover:text-fg">dpl_92Knx7</Link>
              </div>
              <div className="mt-1.5 font-mono text-[10px] text-fg-dim">regions: iad1 · lhr1 · bom1 · gru1</div>
            </div>

            {/* ARROW */}
            <div className="flex items-center justify-center text-cyan">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 12.5a.75.75 0 0 1-.75-.75V4.56L4.03 7.78a.75.75 0 1 1-1.06-1.06l4.5-4.5a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 1 1-1.06 1.06L8.75 4.56v7.19A.75.75 0 0 1 8 12.5Z" transform="rotate(180 8 8)" />
              </svg>
            </div>

            {/* TARGET */}
            <div className="rounded-md border border-cyan/30 bg-cyan/[0.04] px-3 py-3">
              <div className="mb-1 flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">target · candidate</span>
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
                </span>
                <span className="font-mono text-[10px] text-cyan">mirroring</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[12px]">
                <Link to="/app/api" className="text-fg hover:underline">auth-api</Link>
                <span className="rounded border border-cyan/40 bg-cyan/[0.06] px-1.5 py-px text-[10px] text-cyan">v2.5</span>
                <span className="text-fg-dim">·</span>
                <Link to="/app/environments" className="text-fg-muted hover:text-fg">staging</Link>
              </div>
              <div className="mt-1.5 flex items-center gap-2 font-mono text-[10px]">
                <Link to="/app/contracts" className="rounded border border-red/30 bg-red/[0.05] px-1.5 py-px text-red hover:bg-red/10">⚠ contract has breaking changes</Link>
              </div>
            </div>
          </div>

          {/* SAMPLE RATE */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">sample rate</span>
              <span className="mono-num text-[12px] text-cyan">10%</span>
            </div>
            <div className="relative h-2 overflow-hidden rounded-full bg-surface-2">
              <span className="block h-full bg-cyan" style={{ width: "10%" }} />
              <span className="absolute -top-px h-[calc(100%+2px)] w-[2px] rounded-full bg-cyan" style={{ left: "calc(10% - 1px)" }} />
            </div>
            <div className="mt-1 grid grid-cols-5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
              <span>0%</span>
              <span className="text-center">25%</span>
              <span className="text-center">50%</span>
              <span className="text-center">75%</span>
              <span className="text-right">100%</span>
            </div>
          </div>

          {/* FILTER */}
          <div className="mt-5">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">request filter</div>
            <pre className="overflow-x-auto rounded-md border border-line bg-surface-2/40 px-3 py-2 font-mono text-[11px] leading-relaxed">
{`path = `}<span className="text-green">"/v1/keys.verify"</span>{` OR path startsWith `}<span className="text-green">"/v1/ratelimit/"</span>
            </pre>
            <div className="mt-1 font-mono text-[10px] text-fg-dim">→ matches the verify and ratelimit hot paths only</div>
          </div>

          {/* REGIONS */}
          <div className="mt-5">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">region scope</div>
            <div className="flex flex-wrap gap-1.5">
              <RegionChip id="iad1" included />
              <RegionChip id="lhr1" included />
              <RegionChip id="bom1" included />
              <RegionChip id="gru1" excluded note="incident" />
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[10px] text-fg-dim">
              <span>gru1 excluded —</span>
              <Link to="/app/incidents" className="text-amber hover:underline">inc_412k</Link>
              <span>region degraded</span>
            </div>
          </div>
        </div>

        {/* RIGHT — Safety guardrails */}
        <div className="relative bg-surface px-5 py-4">
          <div className="absolute inset-0 bg-gradient-to-br from-purple/[0.04] via-transparent to-transparent" />
          <div className="relative">
            <div className="mb-3 flex items-center gap-2">
              <span className="grid size-5 place-items-center rounded-md border border-purple/30 bg-purple/[0.08]">
                <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="text-purple"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" /></svg>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-purple">safety guardrails</span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">5 active</span>
            </div>

            <div className="space-y-2">
              <Guardrail
                label="Side effects suppressed"
                body="Candidate runs in dry-run mode — no DB writes, no Stripe calls, no audit emit, no webhooks dispatched"
              />
              <Guardrail
                label="Response discarded"
                body="Candidate's response is dropped — clients only ever see production response"
              />
              <Guardrail
                label="PII redaction"
                body="Authorization headers, API keys, and customer-identifying body fields are hashed before logging"
              />
              <Guardrail
                label="Cost cap"
                body="$5/hour mirrored compute spend · auto-pause at threshold"
              />
              <Guardrail
                label="Auto-pause on regression"
                body="Pauses if divergence rate > 5% sustained for 60s · already triggered 0 times"
              />
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-purple/10 pt-3 font-mono text-[10px] text-fg-dim">
              <span>read-only mode · enforced by gateway</span>
              <Link to="/app/settings" className="text-purple hover:underline">Edit guardrails →</Link>
            </div>
          </div>
        </div>
      </div>

      {/* SPARKLINE STRIP */}
      <div className="grid grid-cols-2 gap-px border-t border-line bg-line lg:grid-cols-4">
        <SparkTile label="Mirror request rate" v="4.21k" sub="req/s · steady" path="M0,16 L20,15 L40,17 L60,15 L80,16" tone="cyan" />
        <SparkTile label="Match rate" v="99.94%" sub="last 30m · 97-99% noisy" path="M0,4 L10,6 L20,3 L30,5 L40,4 L50,7 L60,4 L70,5 L80,4" tone="green" />
        <SparkTile label="p99 latency Δ" v="+12ms" sub="candidate vs prod" path="M0,16 L10,14 L20,15 L30,12 L40,13 L50,11 L60,14 L70,10 L80,12" tone="amber" />
        <SparkTile label="Divergence rate" v="0.06%" sub="per minute" path="M0,18 L10,17 L20,15 L30,16 L40,12 L50,14 L60,10 L70,13 L80,11" tone="red" />
      </div>
    </section>
  );
}

function RegionChip({ id, included, excluded, note }: { id: string; included?: boolean; excluded?: boolean; note?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[11px] ${
        included
          ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
          : excluded
          ? "border-amber/30 bg-amber/[0.04] text-amber line-through decoration-amber/40"
          : "border-line-strong bg-surface text-fg-muted"
      }`}
    >
      {included && <span>✓</span>}
      {excluded && <span>✗</span>}
      <span className="uppercase tracking-wider">{id}</span>
      {note && <span className="not-italic text-[9px] text-amber/70">· {note}</span>}
    </span>
  );
}

function Guardrail({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-md border border-purple/15 bg-purple/[0.025] px-3 py-2">
      <span className="mt-[3px] grid size-3.5 shrink-0 place-items-center rounded-sm border border-purple/30 bg-purple/[0.08] text-purple">
        <svg width="8" height="8" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" /></svg>
      </span>
      <div className="min-w-0">
        <div className="text-[12px] font-medium text-fg">{label}</div>
        <div className="mt-0.5 text-[11px] leading-snug text-fg-muted">{body}</div>
      </div>
    </div>
  );
}

function SparkTile({ label, v, sub, path, tone }: { label: string; v: string; sub: string; path: string; tone: "cyan" | "green" | "amber" | "red" }) {
  const stroke =
    tone === "cyan" ? "var(--color-cyan)" :
    tone === "green" ? "var(--color-green)" :
    tone === "amber" ? "var(--color-amber)" : "var(--color-red)";
  const fg =
    tone === "cyan" ? "text-cyan" :
    tone === "green" ? "text-green" :
    tone === "amber" ? "text-amber" : "text-red";
  return (
    <div className="relative flex flex-col gap-1 bg-surface px-4 py-3">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</span>
      <div className="flex items-baseline gap-2">
        <span className={`mono-num text-[18px] font-semibold tracking-tighter ${fg}`}>{v}</span>
        <span className="font-mono text-[10px] text-fg-dim">{sub}</span>
      </div>
      <svg className="absolute bottom-2 right-3 h-6 w-20" viewBox="0 0 80 22">
        <path d={path} fill="none" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* =========================================================================
   4 · LIVE DIVERGENCE STREAM
   ========================================================================= */

type DivSev = "breaking" | "soft" | "info";
type Diff = {
  id: string;
  sev: DivSev;
  endpoint: string;
  statusFrom: number;
  statusTo: number;
  summary: string;
  detail: string;
  occurrences: string;
  customers: { name: string; av: string }[];
  extraCustomers?: number;
  spark: string;
  acknowledged?: boolean;
  blocked?: boolean;
};

const DIFFS: Diff[] = [
  {
    id: "div_001",
    sev: "breaking",
    endpoint: "POST /v1/keys.verify",
    statusFrom: 200,
    statusTo: 200,
    summary: "Response body field `result.enabled` (boolean) → `result.state` (enum string)",
    detail: "Semantic break — strict-typed SDK clients will throw at JSON parse",
    occurrences: "412",
    customers: [
      { name: "fireworks-ai", av: AV.chronark },
      { name: "cal.com", av: AV.perkinsjr },
      { name: "papermark", av: AV.ogzhan },
      { name: "dub", av: AV.flo },
    ],
    extraCustomers: 12,
    spark: "M0,18 L10,16 L20,15 L30,17 L40,14 L50,11 L60,8 L70,5 L80,3",
    blocked: true,
  },
  {
    id: "div_002",
    sev: "breaking",
    endpoint: "DELETE /v1/keys.verify",
    statusFrom: 200,
    statusTo: 404,
    summary: "Endpoint removed in candidate · papermark still using deprecated DELETE verb",
    detail: "Candidate returns 404 — production accepts as legacy alias",
    occurrences: "38",
    customers: [{ name: "papermark", av: AV.ogzhan }],
    spark: "M0,20 L20,19 L40,18 L60,17 L80,16",
    blocked: true,
  },
  {
    id: "div_003",
    sev: "breaking",
    endpoint: "POST /v1/ratelimit/limit",
    statusFrom: 200,
    statusTo: 422,
    summary: "Candidate rejects identifiers containing `:` — regex narrowed",
    detail: "fireworks-ai uses `org:abc`-style identifiers as a convention",
    occurrences: "18",
    customers: [{ name: "fireworks-ai", av: AV.chronark }],
    spark: "M0,21 L20,20 L40,19 L60,18 L80,17",
  },
  {
    id: "div_004",
    sev: "breaking",
    endpoint: "POST /v1/keys.create",
    statusFrom: 200,
    statusTo: 201,
    summary: "Status code class changed — semantic equivalent but strict clients may break",
    detail: "REST-correct change but a 200-only client will choke",
    occurrences: "47",
    customers: [
      { name: "cal.com", av: AV.perkinsjr },
      { name: "dub", av: AV.flo },
      { name: "papermark", av: AV.ogzhan },
    ],
    extraCustomers: 5,
    spark: "M0,18 L20,17 L40,16 L60,15 L80,14",
  },
  {
    id: "div_005",
    sev: "soft",
    endpoint: "POST /v1/keys.verify",
    statusFrom: 200,
    statusTo: 200,
    summary: "Response field `cache: \"hit\"|\"miss\"` newly added (additive, observability)",
    detail: "Backwards compatible — clients ignoring unknown fields are unaffected",
    occurrences: "412k",
    customers: [
      { name: "chronark", av: AV.chronark },
      { name: "perkinsjr", av: AV.perkinsjr },
      { name: "ogzhan", av: AV.ogzhan },
      { name: "flo", av: AV.flo },
    ],
    extraCustomers: 84,
    spark: "M0,4 L20,4 L40,4 L60,4 L80,4",
    acknowledged: true,
  },
  {
    id: "div_006",
    sev: "soft",
    endpoint: "GET /v1/api.list",
    statusFrom: 200,
    statusTo: 200,
    summary: "Array `apis[]` ordering — was insertion-order, candidate is alphabetical",
    detail: "Snapshot tests will fail · clients sorting locally unaffected",
    occurrences: "84",
    customers: [
      { name: "cal.com", av: AV.perkinsjr },
      { name: "papermark", av: AV.ogzhan },
    ],
    extraCustomers: 4,
    spark: "M0,18 L20,16 L40,17 L60,15 L80,14",
  },
  {
    id: "div_007",
    sev: "soft",
    endpoint: "POST /v1/keys.verify",
    statusFrom: 200,
    statusTo: 200,
    summary: "p99 latency 12ms higher in candidate (87ms → 99ms)",
    detail: "Within budget but trending — likely the new policy lookup",
    occurrences: "412k",
    customers: [
      { name: "fireworks-ai", av: AV.chronark },
      { name: "cal.com", av: AV.perkinsjr },
    ],
    extraCustomers: 38,
    spark: "M0,16 L10,14 L20,15 L30,12 L40,13 L50,11 L60,9 L70,8 L80,7",
  },
  {
    id: "div_008",
    sev: "soft",
    endpoint: "POST /v1/identities.update",
    statusFrom: 200,
    statusTo: 200,
    summary: "New enum value `ratelimitStrategy: \"token-bucket\"` accepted (additive)",
    detail: "Backwards compatible — only candidate accepts the new value",
    occurrences: "12",
    customers: [{ name: "midday", av: AV.flo }],
    spark: "M0,20 L20,19 L40,19 L60,18 L80,17",
  },
  {
    id: "div_009",
    sev: "soft",
    endpoint: "POST /v1/keys.verify",
    statusFrom: 200,
    statusTo: 200,
    summary: "`X-Unkey-Region` header added on response (additive)",
    detail: "Acknowledged — observability change · all customers receive it",
    occurrences: "412k",
    customers: [
      { name: "chronark", av: AV.chronark },
      { name: "perkinsjr", av: AV.perkinsjr },
    ],
    extraCustomers: 86,
    spark: "M0,4 L20,4 L40,4 L60,4 L80,4",
    acknowledged: true,
  },
  {
    id: "div_010",
    sev: "info",
    endpoint: "POST /v1/policies.evaluate",
    statusFrom: 0,
    statusTo: 200,
    summary: "New endpoint exists in candidate only · synthetic checks hitting it",
    detail: "Routing 404 in production · fully formed in candidate",
    occurrences: "18",
    customers: [{ name: "synthetic-canary", av: AV.flo }],
    spark: "M0,20 L20,19 L40,18 L60,16 L80,14",
  },
  {
    id: "div_011",
    sev: "info",
    endpoint: "POST /v1/keys.batch",
    statusFrom: 0,
    statusTo: 200,
    summary: "New endpoint · 0 occurrences yet · awaiting traffic",
    detail: "Bulk operations endpoint — not yet exercised",
    occurrences: "0",
    customers: [],
    spark: "M0,21 L20,21 L40,21 L60,21 L80,21",
  },
  {
    id: "div_012",
    sev: "info",
    endpoint: "POST /v1/keys.verify",
    statusFrom: 200,
    statusTo: 200,
    summary: "New optional field `result.policies[]` added on response · backwards compatible",
    detail: "Empty array for keys without policies · adds visibility",
    occurrences: "412k",
    customers: [
      { name: "fireworks-ai", av: AV.chronark },
      { name: "cal.com", av: AV.perkinsjr },
      { name: "papermark", av: AV.ogzhan },
      { name: "dub", av: AV.flo },
    ],
    extraCustomers: 88,
    spark: "M0,4 L20,4 L40,4 L60,4 L80,4",
  },
];

function LiveDivergenceStream() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Live divergences</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            <span className="font-mono text-fg">47</span> unique divergences observed
            <span className="mx-1.5 text-fg-dim">·</span>
            auto-grouped by endpoint signature
            <span className="mx-1.5 text-fg-dim">·</span>
            <span className="text-amber">4 breaking</span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-md border border-cyan/40 bg-cyan/[0.06] px-2.5 py-1 font-mono text-[11px] text-cyan">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
            </span>
            Live
          </button>
          <span className="text-fg-dim">·</span>
          <span className="font-mono text-[11px] text-fg-muted">last 30m</span>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="flex flex-wrap items-center gap-3 border-b border-line bg-surface-2/40 px-5 py-2.5">
        <div className="flex items-center gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
          {[["all", "47", true], ["breaking", "4"], ["soft", "5"], ["latency", "8"]].map(([l, n, a]) => (
            <a
              key={l as string}
              href="#"
              className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l}
              <span className="text-fg-dim">{n}</span>
            </a>
          ))}
        </div>
        <span className="text-fg-dim">·</span>
        <div className="flex items-center gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
          <span className="px-1.5 text-fg-dim">group:</span>
          {[["endpoint", true], ["status"], ["body diff"], ["customer"], ["region"]].map(([l, a]) => (
            <a
              key={l as string}
              href="#"
              className={`rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l}
            </a>
          ))}
        </div>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[11px] text-fg-muted">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" /></svg>
          <span className="text-fg-dim">filter requests, customer, path…</span>
        </span>
      </div>

      {/* DIVERGENCE GROUPED LIST */}
      <div className="divide-y divide-line">
        {DIFFS.map((d, i) => (
          <DivergenceCard key={d.id} d={d} selected={i === 0} />
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>showing 12 of <strong className="text-fg mono-num">47</strong> divergence groups · 412,184 raw samples</span>
        <a href="#" className="text-fg-muted hover:text-fg">Open full diff explorer →</a>
      </div>
    </section>
  );
}

function DivergenceCard({ d, selected }: { d: Diff; selected?: boolean }) {
  const ribbonCls = d.sev === "breaking" ? "bg-red" : d.sev === "soft" ? "bg-amber" : "bg-fg-dim";
  const sevPillCls =
    d.sev === "breaking" ? "border-red/40 bg-red/[0.06] text-red" :
    d.sev === "soft" ? "border-amber/40 bg-amber/[0.06] text-amber" :
    "border-line-strong bg-surface-2 text-fg-muted";
  const sevLabel = d.sev === "breaking" ? "BREAKING" : d.sev === "soft" ? "SOFT" : "NEW BEHAVIOR";
  const sparkStroke =
    d.sev === "breaking" ? "var(--color-red)" :
    d.sev === "soft" ? "var(--color-amber)" : "var(--color-fg-dim)";
  return (
    <div className={`relative flex gap-3 px-5 py-3.5 hover:bg-surface-2/40 ${selected ? "bg-surface-2/30" : ""}`}>
      {/* severity ribbon */}
      <span className={`absolute left-0 top-0 h-full w-[3px] ${ribbonCls}`} />
      {selected && <span className="absolute right-3 top-3 rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">selected</span>}

      <div className="min-w-0 flex-1">
        {/* row 1 */}
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded border px-1.5 py-px font-mono text-[10px] font-semibold uppercase tracking-wider ${sevPillCls}`}>
            {sevLabel}
          </span>
          <span className="font-mono text-[12px] text-fg">{d.endpoint}</span>
          <span className="font-mono text-[10px] text-fg-dim">·</span>
          <span className="font-mono text-[11px]">
            <span className={d.statusFrom === 0 ? "text-fg-dim" : "text-fg-muted"}>
              {d.statusFrom === 0 ? "—" : d.statusFrom}
            </span>
            <span className="mx-1 text-fg-dim">→</span>
            <span className={d.statusTo === 0 ? "text-fg-dim" : d.sev === "breaking" ? "text-red" : "text-fg-muted"}>
              {d.statusTo === 0 ? "—" : d.statusTo}
            </span>
          </span>
          <span className="font-mono text-[10px] text-fg-dim">id={d.id}</span>
          {d.acknowledged && <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">ack</span>}
          {d.blocked && <span className="rounded border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">blocking promotion</span>}
        </div>

        {/* row 2: summary */}
        <div className="mt-1.5 max-w-[860px] text-[12px] leading-relaxed text-fg-muted">
          {d.summary}
        </div>
        <div className="mt-0.5 max-w-[860px] font-mono text-[10px] text-fg-dim">└ {d.detail}</div>

        {/* row 3: stats + actions */}
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-baseline gap-1 font-mono text-[11px]">
            <span className={`mono-num font-medium ${d.sev === "breaking" ? "text-red" : d.sev === "soft" ? "text-amber" : "text-fg-muted"}`}>{d.occurrences}</span>
            <span className="text-fg-dim">occurrences</span>
          </span>
          <span className="text-fg-dim">·</span>
          <svg className="h-4 w-16" viewBox="0 0 80 22">
            <path d={d.spark} fill="none" stroke={sparkStroke} strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <span className="text-fg-dim">·</span>
          {d.customers.length > 0 ? (
            <div className="flex items-center gap-1">
              <div className="flex -space-x-1.5">
                {d.customers.slice(0, 4).map((c) => (
                  <img
                    key={c.name}
                    src={c.av}
                    alt={c.name}
                    title={c.name}
                    className="ring-1 ring-surface"
                    style={{ width: 14, height: 14 }}
                  />
                ))}
              </div>
              {d.extraCustomers && (
                <span className="font-mono text-[10px] text-fg-dim">+{d.extraCustomers}</span>
              )}
            </div>
          ) : (
            <span className="font-mono text-[10px] text-fg-dim">no customer impact</span>
          )}

          <div className="ml-auto flex items-center gap-1.5">
            <button className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted hover:text-fg">acknowledge</button>
            <button className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted hover:text-fg">suppress</button>
            <button
              className={`rounded border px-1.5 py-px font-mono text-[10px] ${
                d.blocked
                  ? "border-red/40 bg-red/[0.06] text-red"
                  : "border-line-strong bg-surface text-fg-muted hover:text-red"
              }`}
            >
              {d.blocked ? "blocking ✓" : "block promotion"}
            </button>
            <Link to="/app/contracts" className="rounded border border-purple/30 bg-purple/[0.05] px-1.5 py-px font-mono text-[10px] text-purple hover:bg-purple/15">
              contract →
            </Link>
            <a href="#" className="font-mono text-[10px] text-cyan hover:underline">sample →</a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   5 · SELECTED DIVERGENCE DETAIL
   ========================================================================= */

function SelectedDivergenceDetail() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-red/20 bg-gradient-to-b from-red/[0.02] to-surface">
      <div className="flex items-center justify-between border-b border-red/15 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="grid size-7 place-items-center rounded-md border border-red/30 bg-red/[0.08]">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" className="text-red"><path d="M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" /></svg>
          </span>
          <div>
            <h3 className="text-[13px] font-medium text-red">Selected divergence · div_001 · BREAKING</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              Required response field shape changed — strict-typed SDK clients will fail JSON parse
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">Suppress</button>
          <button className="rounded-md border border-red/40 bg-red/[0.08] px-2.5 py-1 font-mono text-[10px] text-red">Block promotion ✓</button>
          <Link to="/app/contracts" className="rounded-md border border-purple/30 bg-purple/[0.05] px-2.5 py-1 font-mono text-[10px] text-purple hover:bg-purple/15">Open contract →</Link>
          <Link to="/app/identity" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">Find affected keys →</Link>
        </div>
      </div>

      {/* ROW 1 — endpoint header */}
      <div className="grid grid-cols-1 gap-px border-b border-line bg-line lg:grid-cols-4">
        <DetailStat lbl="endpoint" v="POST /v1/keys.verify" mono />
        <DetailStat lbl="sampled" v="412 / 412k req" sub="100% on this endpoint diverge" tone="red" />
        <DetailStat lbl="first seen" v="28m ago" sub="immediately after deploy" />
        <DetailStat lbl="last seen" v="4s ago" sub="ongoing · sampled live" />
      </div>

      {/* ROW 2 — three-column comparison */}
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        {/* REQUEST */}
        <div className="bg-surface px-4 py-4">
          <div className="mb-3 flex items-center gap-2 border-b border-line pb-2">
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">request</span>
            <span className="font-mono text-[11px] text-fg">POST /v1/keys.verify</span>
          </div>
          <div className="space-y-2 font-mono text-[11px]">
            <KV k="req_id" v="req_zk4Kx7tBn1QmR8" mono />
            <KV k="customer" v={<Link to="/app/customer" className="text-cyan hover:underline">fireworks-ai</Link>} />
            <KV k="identity" v={<Link to="/app/identity" className="text-cyan hover:underline">id_2pLwSm</Link>} />
            <KV k="region" v="iad1" />
            <KV k="ip" v="73.42.18.221" />
          </div>
          <div className="mt-3 mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">headers</div>
          <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2 font-mono text-[10.5px] leading-[1.7]">
            <HeaderRow k="content-type" v="application/json" />
            <HeaderRow k="authorization" v={<span className="rounded border border-purple/30 bg-purple/[0.06] px-1 py-px text-[9px] text-purple">Bearer ***-redacted-***</span>} />
            <HeaderRow k="user-agent" v="unkey-node/1.0.4" />
            <HeaderRow k="x-forwarded-for" v="73.42.18.221" />
          </div>
          <div className="mt-3 mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">body</div>
          <pre className="overflow-x-auto rounded border border-line bg-surface-2/40 px-3 py-2 font-mono text-[11px] leading-relaxed">
{`{
  `}<span className="text-cyan">"key"</span>{`: `}<span className="text-green">"k_<span className="text-purple">***</span>"</span>{`,
  `}<span className="text-cyan">"apiId"</span>{`: `}<span className="text-green">"api_2pLw"</span>{`
}`}
          </pre>
        </div>

        {/* PROD RESPONSE */}
        <div className="relative bg-surface px-4 py-4">
          <span className="absolute left-0 top-0 h-full w-[3px] bg-green/60" />
          <div className="mb-3 flex items-center gap-2 border-b border-green/15 pb-2">
            <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] font-semibold uppercase tracking-wider text-green">prod · v2.4</span>
            <span className="font-mono text-[11px] text-fg">200 OK</span>
            <span className="ml-auto font-mono text-[10px] text-fg-dim">47ms</span>
          </div>
          <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">headers</div>
          <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2 font-mono text-[10.5px] leading-[1.7]">
            <HeaderRow k="content-type" v="application/json" />
            <HeaderRow k="x-unkey-version" v="2.4.18" />
            <HeaderRow k="x-cache" v="HIT" />
          </div>
          <div className="mt-3 mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">body</div>
          <pre className="overflow-x-auto rounded border border-line bg-surface-2/40 px-3 py-2 font-mono text-[11px] leading-relaxed">
{`{
  `}<span className="text-cyan">"valid"</span>{`: `}<span className="text-amber">true</span>{`,
  `}<span className="text-cyan">"result"</span>{`: {
    `}<span className="rounded bg-green/[0.12] px-1 text-green">"enabled": true</span>{`,
    `}<span className="text-cyan">"remaining"</span>{`: `}<span className="text-amber">412</span>{`,
    `}<span className="text-cyan">"keyId"</span>{`: `}<span className="text-green">"k_2pLw"</span>{`,
    `}<span className="text-cyan">"ownerId"</span>{`: `}<span className="text-green">"id_fwks"</span>{`
  }
}`}
          </pre>
        </div>

        {/* SHADOW RESPONSE */}
        <div className="relative bg-surface px-4 py-4">
          <span className="absolute left-0 top-0 h-full w-[3px] bg-cyan/60" />
          <div className="mb-3 flex items-center gap-2 border-b border-cyan/15 pb-2">
            <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan">shadow · v2.5</span>
            <span className="font-mono text-[11px] text-fg">200 OK</span>
            <span className="ml-auto font-mono text-[10px] text-amber">52ms <span className="text-fg-dim">(+5ms)</span></span>
          </div>
          <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">headers</div>
          <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2 font-mono text-[10.5px] leading-[1.7]">
            <HeaderRow k="content-type" v="application/json" />
            <HeaderRow k="x-unkey-version" v="2.5.0" />
            <HeaderRow k="x-unkey-region" v={<span className="text-cyan">iad1 (new)</span>} />
            <HeaderRow k="x-cache" v="HIT" />
          </div>
          <div className="mt-3 mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">body</div>
          <pre className="overflow-x-auto rounded border border-cyan/20 bg-cyan/[0.025] px-3 py-2 font-mono text-[11px] leading-relaxed">
{`{
  `}<span className="text-cyan">"valid"</span>{`: `}<span className="text-amber">true</span>{`,
  `}<span className="text-cyan">"result"</span>{`: {
    `}<span className="rounded bg-red/[0.18] px-1 text-red">"state": "enabled"</span>{` `}<span className="rounded border border-red/30 bg-red/[0.06] px-1 py-px text-[9px] uppercase tracking-wider text-red">diverged</span>{`,
    `}<span className="text-cyan">"remaining"</span>{`: `}<span className="text-amber">412</span>{`,
    `}<span className="text-cyan">"keyId"</span>{`: `}<span className="text-green">"k_2pLw"</span>{`,
    `}<span className="text-cyan">"ownerId"</span>{`: `}<span className="text-green">"id_fwks"</span>{`,
    `}<span className="rounded bg-amber/[0.18] px-1 text-amber">"policies": []</span>{`,
    `}<span className="rounded bg-amber/[0.18] px-1 text-amber">"cache": "hit"</span>{`
  }
}`}
          </pre>
        </div>
      </div>

      {/* ROW 3 — unified diff */}
      <div className="border-t border-line bg-surface-2/30 px-5 py-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">unified body diff</span>
          <span className="font-mono text-[10px] text-fg-dim">−1 +3 · semantic break detected</span>
        </div>
        <div className="overflow-hidden rounded-md border border-line bg-surface font-mono text-[12px] leading-[1.7]">
          <DiffLine kind="ctx" text="{" />
          <DiffLine kind="ctx" text='  "valid": true,' />
          <DiffLine kind="ctx" text='  "result": {' />
          <DiffLine kind="del" text='    "enabled": true,' />
          <DiffLine kind="add" text='    "state": "enabled",' />
          <DiffLine kind="ctx" text='    "remaining": 412,' />
          <DiffLine kind="ctx" text='    "keyId": "k_2pLw",' />
          <DiffLine kind="ctx" text='    "ownerId": "id_fwks",' />
          <DiffLine kind="add" text='    "policies": [],' />
          <DiffLine kind="add" text='    "cache": "hit"' />
          <DiffLine kind="ctx" text="  }" />
          <DiffLine kind="ctx" text="}" />
        </div>

        {/* AI explanation */}
        <div className="mt-4 rounded-md border border-cyan/30 bg-gradient-to-r from-cyan/[0.04] to-transparent px-4 py-3">
          <div className="mb-1 flex items-center gap-2">
            <span className="grid size-4 place-items-center rounded-sm border border-cyan/30 bg-cyan/[0.08]">
              <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-cyan"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" /></svg>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">AI analysis</span>
            <span className="ml-auto font-mono text-[9px] text-fg-dim">claude-3.5 · 0.4s</span>
          </div>
          <p className="text-[12px] leading-relaxed text-fg-muted">
            This response shape change replaces a <code className="font-mono text-fg">boolean</code> with an enum string. Clients using
            <code className="ml-1 rounded border border-line bg-surface-2 px-1 font-mono text-[11px] text-fg">if (result.enabled)</code>
            will silently treat <code className="rounded border border-line bg-surface-2 px-1 font-mono text-[11px] text-fg">state: 'enabled'</code> as truthy
            (works by accident) — but clients destructuring <code className="rounded border border-line bg-surface-2 px-1 font-mono text-[11px] text-fg">{`{ enabled }`}</code> get
            <code className="ml-1 rounded border border-red/30 bg-red/[0.04] px-1 font-mono text-[11px] text-red">undefined</code>.
            Strict-typed SDK clients (TypeScript, Go, Rust) will throw at JSON parse.
            The additive <code className="font-mono text-fg">policies</code> and <code className="font-mono text-fg">cache</code> fields are backwards-compatible
            but will cause snapshot tests to fail.
          </p>
        </div>

        {/* ACTIONS */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-md border border-purple/40 bg-purple/[0.06] px-3 py-1.5 text-[12px] font-medium text-purple hover:bg-purple/15">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.756Z" /></svg>
            Generate auto-migration shim
          </button>
          <span className="text-[11px] text-fg-muted">Add a translation layer in the gateway that rewrites the candidate's response back to v2.4 shape until clients migrate.</span>
          <Link to="/app/replay" className="ml-auto font-mono text-[11px] text-cyan hover:underline">Replay this exact request →</Link>
        </div>
      </div>
    </section>
  );
}

function DetailStat({ lbl, v, sub, tone, mono }: { lbl: string; v: string; sub?: string; tone?: "red" | "amber" | "green" | "cyan"; mono?: boolean }) {
  const cls =
    tone === "red" ? "text-red" :
    tone === "amber" ? "text-amber" :
    tone === "green" ? "text-green" :
    tone === "cyan" ? "text-cyan" : "text-fg";
  return (
    <div className="bg-surface px-4 py-3">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className={`mt-0.5 ${mono ? "font-mono" : ""} text-[14px] font-medium tracking-tight ${cls}`}>{v}</div>
      {sub && <div className="mt-0.5 text-[10px] text-fg-dim">{sub}</div>}
    </div>
  );
}

function KV({ k, v }: { k: string; v: React.ReactNode; mono?: boolean }) {
  return (
    <div className="grid grid-cols-[80px_1fr] gap-2">
      <span className="text-fg-dim">{k}</span>
      <span className="truncate text-fg">{v}</span>
    </div>
  );
}

function HeaderRow({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-2">
      <span className="text-fg-muted">{k}:</span>
      <span className="text-fg">{v}</span>
    </div>
  );
}

function DiffLine({ kind, text }: { kind: "add" | "del" | "ctx"; text: string }) {
  if (kind === "add") {
    return (
      <div className="flex items-center gap-2 border-l-2 border-green bg-green/[0.05] px-3 py-[3px]">
        <span className="w-3 select-none text-center text-green">+</span>
        <span className="text-fg">{text}</span>
      </div>
    );
  }
  if (kind === "del") {
    return (
      <div className="flex items-center gap-2 border-l-2 border-red bg-red/[0.05] px-3 py-[3px]">
        <span className="w-3 select-none text-center text-red">−</span>
        <span className="text-fg-muted line-through">{text}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2 border-l-2 border-transparent px-3 py-[3px]">
      <span className="w-3 select-none text-center text-fg-dim"> </span>
      <span className="text-fg-muted">{text}</span>
    </div>
  );
}

/* =========================================================================
   6 · TIME-ALIGNED DIVERGENCE CHART
   ========================================================================= */

function DivergenceChart() {
  // 6 hours · one bar per ~5min = 72 buckets
  // each entry = [breaking, soft, info]
  const bars: Array<[number, number, number]> = [
    [0, 1, 0], [0, 1, 0], [0, 2, 0], [0, 1, 1], [0, 2, 1], [0, 1, 0],
    [1, 2, 0], [0, 3, 1], [1, 2, 1], [0, 1, 0], [0, 2, 0], [0, 3, 1],
    [1, 2, 0], [1, 4, 1], [2, 3, 1], [1, 4, 0], [1, 3, 1], [0, 2, 0],
    [0, 1, 0], [0, 2, 1], [0, 1, 0], [0, 2, 0], [0, 3, 1], [0, 1, 0],
    [1, 3, 0], [2, 4, 1], [3, 5, 1], [2, 4, 1], [3, 6, 0], [4, 5, 1], // candidate redeploy spike
    [3, 4, 0], [2, 3, 1], [2, 4, 1], [1, 3, 0], [1, 2, 0], [0, 2, 1],
    [1, 2, 0], [1, 3, 1], [2, 5, 0], [3, 6, 1], [4, 7, 0], [3, 5, 1], // synthetic injection
    [2, 4, 0], [2, 3, 1], [1, 3, 0], [1, 2, 1], [0, 2, 0], [0, 1, 0],
    [0, 1, 0], [0, 2, 1], [0, 1, 0], [0, 2, 0], [0, 1, 1], [0, 1, 0], // suppress event
    [0, 1, 0], [0, 2, 0], [1, 2, 1], [1, 3, 0], [1, 4, 1], [2, 4, 1],
    [2, 5, 0], [1, 4, 1], [1, 3, 0], [1, 4, 1], [0, 3, 0], [1, 3, 1],
    [1, 4, 0], [2, 4, 1], [2, 5, 0], [3, 6, 1], [3, 7, 1], [2, 5, 0],
  ];
  const max = 9; // upper bound for vertical scaling
  const annotations = [
    { idx: 28, label: "candidate redeployed · 14:02", tone: "cyan" as const },
    { idx: 40, label: "synthetic test injected · 14:18", tone: "amber" as const },
    { idx: 52, label: "perkinsjr suppressed div_009 · 14:32", tone: "fg" as const },
  ];

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Divergence rate · last 6h</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Per-minute, broken down by severity · time-aligned with deploy + test events</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px]">
          <Legend color="bg-red" label="breaking" />
          <Legend color="bg-amber" label="soft" />
          <Legend color="bg-fg-dim" label="info" />
          <span className="ml-3 text-fg-dim">hover bars for sample requests</span>
        </div>
      </div>

      <div className="px-5 py-5">
        <div className="relative h-[160px]">
          <div className="flex h-full items-end gap-[2px]">
            {bars.map((b, i) => {
              const total = b[0] + b[1] + b[2];
              const heightPct = (total / max) * 100;
              const ann = annotations.find((a) => a.idx === i);
              return (
                <div key={i} className="relative flex flex-1 flex-col-reverse" style={{ height: "100%" }}>
                  <div className="flex flex-col-reverse" style={{ height: `${heightPct}%` }}>
                    {b[0] > 0 && <span className="block bg-red" style={{ height: `${(b[0] / total) * 100}%`, minHeight: 1 }} />}
                    {b[1] > 0 && <span className="block bg-amber" style={{ height: `${(b[1] / total) * 100}%`, minHeight: 1 }} />}
                    {b[2] > 0 && <span className="block bg-fg-dim/70" style={{ height: `${(b[2] / total) * 100}%`, minHeight: 1 }} />}
                  </div>
                  {ann && (
                    <span
                      className={`pointer-events-none absolute bottom-0 left-1/2 h-full w-px ${
                        ann.tone === "cyan" ? "bg-cyan/50" : ann.tone === "amber" ? "bg-amber/50" : "bg-fg/40"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
          {/* annotations */}
          {annotations.map((a) => (
            <div
              key={a.idx}
              className={`absolute top-0 -translate-x-1/2 rounded border px-1.5 py-px font-mono text-[9px] ${
                a.tone === "cyan" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" :
                a.tone === "amber" ? "border-amber/30 bg-amber/[0.06] text-amber" :
                "border-line-strong bg-surface-2 text-fg-muted"
              }`}
              style={{ left: `${(a.idx / bars.length) * 100}%` }}
            >
              {a.label}
            </div>
          ))}
        </div>

        {/* x-axis */}
        <div className="mt-3 flex justify-between font-mono text-[10px] text-fg-dim">
          <span>13:00</span>
          <span>13:30</span>
          <span>14:00</span>
          <span>14:30</span>
          <span>15:00</span>
          <span>15:30</span>
          <span>now · 16:14</span>
        </div>
      </div>
    </section>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-fg-muted">
      <span className={`size-1.5 rounded-sm ${color}`} />
      {label}
    </span>
  );
}

/* =========================================================================
   7 · CONSUMER IMPACT HEATMAP
   ========================================================================= */

type Verdict = "break" | "degrade" | "safe" | "unaffected";
type Customer = {
  name: string;
  plan: "Enterprise" | "Pro" | "Free";
  divs: number;
  red: number;
  amber: number;
  green: number;
  verdict: Verdict;
  chips: string[];
};

const CUSTOMERS: Customer[] = [
  // 4 WOULD BREAK
  { name: "fireworks-ai", plan: "Enterprise", divs: 412, red: 4, amber: 5, green: 2, verdict: "break", chips: ["enabled→state", "ratelimit-id-regex", "policies+", "cache+"] },
  { name: "cal.com",      plan: "Enterprise", divs: 318, red: 3, amber: 4, green: 2, verdict: "break", chips: ["enabled→state", "201-on-create", "header+region", "policies+"] },
  { name: "papermark",    plan: "Pro",        divs: 286, red: 3, amber: 4, green: 1, verdict: "break", chips: ["enabled→state", "delete-removed", "201-on-create", "cache+"] },
  { name: "dub",          plan: "Enterprise", divs: 244, red: 2, amber: 5, green: 2, verdict: "break", chips: ["enabled→state", "201-on-create", "header+region", "policies+"] },

  // 8 DEGRADED
  { name: "midday",       plan: "Pro",        divs: 142, red: 0, amber: 4, green: 2, verdict: "degrade", chips: ["enum+", "header+region", "cache+", "policies+"] },
  { name: "formbricks",   plan: "Pro",        divs: 118, red: 0, amber: 3, green: 2, verdict: "degrade", chips: ["latency-p99", "cache+", "header+region"] },
  { name: "mintlify",     plan: "Enterprise", divs: 108, red: 0, amber: 3, green: 2, verdict: "degrade", chips: ["api.list-order", "cache+", "header+region"] },
  { name: "trigger.dev",  plan: "Enterprise", divs: 92,  red: 0, amber: 3, green: 1, verdict: "degrade", chips: ["latency-p99", "cache+", "policies+"] },
  { name: "openstatus",   plan: "Pro",        divs: 84,  red: 0, amber: 2, green: 2, verdict: "degrade", chips: ["latency-p99", "header+region"] },
  { name: "novu",         plan: "Pro",        divs: 76,  red: 0, amber: 2, green: 2, verdict: "degrade", chips: ["api.list-order", "cache+"] },
  { name: "ente",         plan: "Pro",        divs: 64,  red: 0, amber: 2, green: 1, verdict: "degrade", chips: ["latency-p99", "policies+"] },
  { name: "doras.to",     plan: "Pro",        divs: 58,  red: 0, amber: 2, green: 1, verdict: "degrade", chips: ["cache+", "policies+"] },

  // 6 SAFE (only soft acknowledged divergences)
  { name: "boundary",     plan: "Pro",        divs: 41,  red: 0, amber: 1, green: 2, verdict: "safe", chips: ["cache+", "header+region"] },
  { name: "pylonjs",      plan: "Free",       divs: 38,  red: 0, amber: 1, green: 2, verdict: "safe", chips: ["cache+", "policies+"] },
  { name: "deepnote",     plan: "Pro",        divs: 32,  red: 0, amber: 1, green: 1, verdict: "safe", chips: ["header+region"] },
  { name: "highlight.io", plan: "Pro",        divs: 28,  red: 0, amber: 1, green: 1, verdict: "safe", chips: ["cache+"] },
  { name: "outerbase",    plan: "Pro",        divs: 22,  red: 0, amber: 1, green: 1, verdict: "safe", chips: ["header+region"] },
  { name: "turso",        plan: "Pro",        divs: 18,  red: 0, amber: 0, green: 2, verdict: "safe", chips: ["policies+"] },

  // 6 UNAFFECTED (zero divergences this run)
  { name: "neon.tech",    plan: "Free",       divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
  { name: "supabase",     plan: "Pro",        divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
  { name: "raycast",      plan: "Free",       divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
  { name: "linear-int",   plan: "Free",       divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
  { name: "warp",         plan: "Free",       divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
  { name: "vercel-test",  plan: "Free",       divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
];

function ConsumerImpact() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Who's exposed to divergences</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Top 24 customers ranked by divergence-blast-radius — would each customer break if we promoted candidate now?
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded-full border border-red/30 bg-red/[0.04] px-2 py-px text-red">4 break</span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2 py-px text-amber">8 degrade</span>
          <span className="rounded-full border border-green/30 bg-green/[0.04] px-2 py-px text-green">6 safe</span>
          <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-px text-fg-muted">6 unaffected</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {CUSTOMERS.map((c) => (
          <CustomerCard key={c.name} c={c} />
        ))}
      </div>
    </section>
  );
}

function CustomerCard({ c }: { c: Customer }) {
  const total = c.red + c.amber + c.green || 1;
  const verdictMeta = {
    break:      { lbl: "WOULD BREAK", cls: "border-red/40 bg-red/[0.06] text-red" },
    degrade:    { lbl: "DEGRADED",    cls: "border-amber/40 bg-amber/[0.06] text-amber" },
    safe:       { lbl: "SAFE",        cls: "border-green/30 bg-green/[0.06] text-green" },
    unaffected: { lbl: "UNAFFECTED",  cls: "border-line-strong bg-surface-2 text-fg-dim" },
  }[c.verdict];

  const planCls =
    c.plan === "Enterprise" ? "border-purple/30 bg-purple/[0.05] text-purple" :
    c.plan === "Pro" ? "border-line-strong bg-surface-2 text-fg-muted" :
    "border-line bg-surface text-fg-dim";

  return (
    <div className="bg-surface px-4 py-3.5 hover:bg-surface-2/40">
      <div className="flex items-center gap-2">
        <Link to="/app/customer" className="truncate font-mono text-[12px] text-fg hover:underline">{c.name}</Link>
        <span className={`shrink-0 rounded border px-1 py-px font-mono text-[9px] uppercase tracking-wider ${planCls}`}>{c.plan}</span>
        <span className="ml-auto mono-num text-[11px] text-fg-muted">{c.divs}</span>
      </div>

      {/* severity bar */}
      <div className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-surface-2">
        {c.red > 0 && <span className="bg-red" style={{ width: `${(c.red / total) * 100}%` }} />}
        {c.amber > 0 && <span className="bg-amber" style={{ width: `${(c.amber / total) * 100}%` }} />}
        {c.green > 0 && <span className="bg-green/70" style={{ width: `${(c.green / total) * 100}%` }} />}
        {c.verdict === "unaffected" && <span className="bg-line-strong" style={{ width: "100%" }} />}
      </div>

      {/* verdict */}
      <div className="mt-2 flex items-center justify-between">
        <span className={`rounded border px-1.5 py-px font-mono text-[9px] font-semibold uppercase tracking-wider ${verdictMeta.cls}`}>{verdictMeta.lbl}</span>
        <span className="font-mono text-[10px] text-fg-dim">{c.divs > 0 ? "30m" : "—"}</span>
      </div>

      {/* divergence chips */}
      <div className="mt-2 flex flex-wrap gap-1">
        {c.chips.length === 0 ? (
          <span className="font-mono text-[10px] text-fg-dim">no divergence types matched</span>
        ) : c.chips.slice(0, 4).map((chip) => (
          <span key={chip} className="rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[9px] text-fg-muted">{chip}</span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   8 · REPLAY SETS
   ========================================================================= */

const REPLAY_SETS = [
  { name: "Last 1h prod traffic",        size: "1.42M req",  by: "chronark",     av: AV.chronark,  at: "1h ago",  last: "99.94% match · 412 div" },
  { name: "Top 1k slowest verifies",      size: "1,000 req",  by: "perkinsjr",    av: AV.perkinsjr, at: "1d ago",  last: "98.2% match · 18 div" },
  { name: "All 4xx · last week",          size: "8,412 req",  by: "ogzhanolguncu", av: AV.ogzhan,   at: "3d ago",  last: "100% match · 0 div" },
  { name: "Synthetic key-leak scenarios", size: "184 req",    by: "perkinsjr",    av: AV.perkinsjr, at: "2w ago",  last: "100% match · 0 div" },
  { name: "Edge cases recorded by support", size: "47 req",   by: "Flo4604",      av: AV.flo,       at: "2w ago",  last: "—" },
  { name: "Customer-fireworks-only",       size: "412 req",   by: "chronark",     av: AV.chronark,  at: "5h ago",  last: "92.4% match · 38 div" },
];

function ReplaySets() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Replay sets</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Curated request batches to run against candidates · useful before turning on live mirroring
          </div>
        </div>
        <Link to="/app/replay" className="text-[11px] text-fg-muted hover:text-fg">Open replay →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        {REPLAY_SETS.map((r) => (
          <div key={r.name} className="flex flex-col gap-2 bg-surface px-4 py-3.5">
            <div className="flex items-start gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-md border border-cyan/30 bg-cyan/[0.06]">
                <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="text-cyan"><path d="M5 1.75A.75.75 0 0 1 5.75 1h7.5A.75.75 0 0 1 14 1.75v7.5a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h.75v-6h-6V3a.75.75 0 0 1-1.5 0v-1.25Zm-3 4.5A.75.75 0 0 1 2.75 5.5h7.5a.75.75 0 0 1 .75.75v7.5a.75.75 0 0 1-.75.75h-7.5A.75.75 0 0 1 2 13.75v-7.5Z" /></svg>
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium text-fg">{r.name}</div>
                <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-fg-muted">
                  <span className="text-fg">{r.size}</span>
                  <span className="text-fg-dim">·</span>
                  <img src={r.av} alt={r.by} style={{ width: 11, height: 11 }} />
                  <span>{r.by}</span>
                  <span className="text-fg-dim">·</span>
                  <span>{r.at}</span>
                </div>
              </div>
            </div>
            <div className="rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5 font-mono text-[10px] text-fg-muted">
              <span className="text-fg-dim">last run:</span> <span>{r.last}</span>
            </div>
            <button className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-md border border-cyan/40 bg-cyan/[0.06] px-2.5 py-1.5 text-[11px] font-medium text-cyan hover:bg-cyan/15">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.75A.75.75 0 0 1 4.75 2h.5a.75.75 0 0 1 .75.75v10.5A.75.75 0 0 1 5.25 14h-.5a.75.75 0 0 1-.75-.75V2.75ZM7.06 2.296a.75.75 0 0 1 .75 0l5.5 3.25a.75.75 0 0 1 0 1.302l-5.5 3.25A.75.75 0 0 1 6.69 9.5V2.75a.75.75 0 0 1 .375-.65" /></svg>
              Run against candidate
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   9 · PAST RUNS TABLE
   ========================================================================= */

type PastRun = {
  id: string;
  candidate: string;
  started: string;
  duration: string;
  sampled: string;
  match: string;
  topDiv: string;
  outcome: "promoted" | "aborted" | "rolledback" | "killed" | "running";
  by: { name: string; av: string };
  link?: string;
};

const PAST_RUNS: PastRun[] = [
  { id: "shadow_xKj4Bt", candidate: "auth-api@v2.5",    started: "now (28m)",    duration: "—",       sampled: "412k",  match: "99.94%", topDiv: "enabled→state · 412 occ", outcome: "running",    by: { name: "chronark", av: AV.chronark } },
  { id: "shadow_pQ8mNa", candidate: "mail-service@v0.43", started: "yesterday",   duration: "2h 14m",  sampled: "8.4M",  match: "100%",   topDiv: "—",                       outcome: "promoted",   by: { name: "perkinsjr", av: AV.perkinsjr } },
  { id: "shadow_v3LkRn", candidate: "auth-api@v2.0.119",  started: "2d ago",      duration: "47s",     sampled: "112k",  match: "94.7%",  topDiv: "5xx rate spike",          outcome: "rolledback", by: { name: "chronark", av: AV.chronark }, link: "/app/incidents" },
  { id: "shadow_g5HnFj", candidate: "billing@v1.18",       started: "4d ago",      duration: "1h 02m",  sampled: "412k",  match: "99.81%", topDiv: "currency-precision",      outcome: "aborted",    by: { name: "Flo4604", av: AV.flo } },
  { id: "shadow_w2BdLp", candidate: "ratelimit@v3.1",     started: "5d ago",      duration: "3h 18m",  sampled: "12.4M", match: "99.99%", topDiv: "header+x-region (additive)", outcome: "promoted", by: { name: "ogzhanolguncu", av: AV.ogzhan } },
  { id: "shadow_kT4mXc", candidate: "webhook-dispatcher@v0.85", started: "14d ago", duration: "47s",   sampled: "4k",    match: "92.0%",  topDiv: "5xx 8% in candidate",    outcome: "killed",     by: { name: "perkinsjr", av: AV.perkinsjr }, link: "/app/incidents" },
  { id: "shadow_hC7vQz", candidate: "auth-api@v2.4.7",     started: "21d ago",     duration: "6h 12m",  sampled: "84M",   match: "100%",   topDiv: "—",                       outcome: "promoted",   by: { name: "chronark", av: AV.chronark } },
  { id: "shadow_yN9pBx", candidate: "audit-log@v0.12",     started: "30d ago",     duration: "2h 47m",  sampled: "412k",  match: "99.92%", topDiv: "schema-additive",         outcome: "promoted",   by: { name: "ogzhanolguncu", av: AV.ogzhan } },
];

function PastRuns() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Past shadow runs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">All workspace shadow runs · last 30 days</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">All →</a>
      </div>
      <div className="grid grid-cols-[140px_1fr_120px_90px_80px_80px_220px_120px_100px] gap-3 border-b border-line bg-surface-2/60 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>run id</span>
        <span>candidate</span>
        <span>started</span>
        <span>duration</span>
        <span className="text-right">sampled</span>
        <span className="text-right">match</span>
        <span>top divergence</span>
        <span>outcome</span>
        <span>by</span>
      </div>
      {PAST_RUNS.map((r) => (
        <PastRunRow key={r.id} r={r} />
      ))}
    </section>
  );
}

function PastRunRow({ r }: { r: PastRun }) {
  const outcomeMeta = {
    promoted:   { lbl: "promoted ✓",     cls: "border-green/30 bg-green/[0.05] text-green" },
    aborted:    { lbl: "aborted ✗",      cls: "border-line-strong bg-surface-2 text-fg-muted" },
    rolledback: { lbl: "auto-rollback",  cls: "border-amber/30 bg-amber/[0.05] text-amber" },
    killed:     { lbl: "killed by guardrail", cls: "border-red/30 bg-red/[0.05] text-red" },
    running:    { lbl: "running",        cls: "border-cyan/40 bg-cyan/[0.06] text-cyan" },
  }[r.outcome];

  return (
    <div className="grid grid-cols-[140px_1fr_120px_90px_80px_80px_220px_120px_100px] items-center gap-3 border-t border-line px-5 py-2.5 font-mono text-[11px] hover:bg-surface-2/40">
      <span className="truncate text-fg-dim">{r.id}</span>
      <span className="truncate text-fg">{r.candidate}</span>
      <span className="truncate text-fg-muted">{r.started}</span>
      <span className="truncate text-fg-muted">{r.duration}</span>
      <span className="mono-num text-right text-fg">{r.sampled}</span>
      <span className={`mono-num text-right ${
        parseFloat(r.match) >= 99.9 ? "text-green" :
        parseFloat(r.match) >= 99 ? "text-fg" :
        parseFloat(r.match) >= 95 ? "text-amber" : "text-red"
      }`}>{r.match}</span>
      <span className="truncate text-fg-muted">
        {r.topDiv}
        {r.link && (
          <Link to={r.link as "/app/incidents"} className="ml-1.5 text-cyan hover:underline">post-mortem →</Link>
        )}
      </span>
      <span>
        <span className={`rounded border px-1.5 py-px text-[10px] font-semibold uppercase tracking-wider ${outcomeMeta.cls}`}>{outcomeMeta.lbl}</span>
      </span>
      <span className="flex items-center gap-1.5">
        <img src={r.by.av} alt={r.by.name} style={{ width: 12, height: 12 }} />
        <span className="truncate text-fg-muted">{r.by.name}</span>
      </span>
    </div>
  );
}

/* =========================================================================
   10 · SAFETY FOOTER
   ========================================================================= */

function SafetyFooter() {
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-purple/25 bg-gradient-to-br from-purple/[0.04] via-surface to-surface">
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_auto]">
        <div className="bg-transparent px-5 py-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded-md border border-purple/30 bg-purple/[0.08]">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="text-purple"><path d="M11.46.146A.5.5 0 0 0 11.107 0H4.893a.5.5 0 0 0-.353.146L.146 4.54A.5.5 0 0 0 0 4.893v6.214a.5.5 0 0 0 .146.353l4.394 4.394a.5.5 0 0 0 .353.146h6.214a.5.5 0 0 0 .353-.146l4.394-4.394a.5.5 0 0 0 .146-.353V4.893a.5.5 0 0 0-.146-.353Zm-6.106 4.5L8 7.293l2.646-2.647.708.708L8.707 8l2.647 2.646-.708.708L8 8.707l-2.646 2.647-.708-.708L7.293 8 4.646 5.354Z" /></svg>
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-purple">safe by default</span>
          </div>
          <p className="text-[12px] leading-relaxed text-fg-muted">
            Shadow runs are <span className="text-fg">read-only by default</span>. Side-effect calls — DB writes, webhooks, queues, billing —
            are stubbed in candidate. Auto-pause triggers if divergence rate <span className="text-amber mono-num">&gt;5%</span> sustained,
            cost <span className="text-amber mono-num">&gt;$5/hour</span>, or 5xx rate on candidate <span className="text-red mono-num">&gt;1%</span>.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-fg-muted">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">last guardrail trip</span>
            <span>14d ago</span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-fg">webhook-dispatcher v0.84 → v0.85</span>
            <span className="text-fg-dim">·</span>
            <span className="text-amber">auto-paused after 47s when 5xx rate hit 8%</span>
            <Link to="/app/incidents" className="text-cyan hover:underline">post-mortem →</Link>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-transparent px-5 py-4">
          <Link to="/app/settings" className="rounded-md border border-purple/40 bg-purple/[0.06] px-3 py-1.5 text-[12px] font-medium text-purple hover:bg-purple/15">
            View safety configuration →
          </Link>
        </div>
      </div>
    </section>
  );
}
