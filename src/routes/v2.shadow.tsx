import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/shadow")({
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
    <div className="space-y-16 pb-24">
      <Header />
      <Hero />
      <RunConfiguration />
      <LiveDivergenceStream />
      <SelectedDivergenceDetail />
      <DivergenceChart />
      <ConsumerImpact />
      <ReplaySets />
      <PastRuns />
      <SafetyFooter />
    </div>
  );
}

/* =========================================================================
   SHARED PRIMITIVES
   ========================================================================= */

function Eyebrow({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "cyan" | "purple" | "red" | "amber" | "green" }) {
  const cls =
    tone === "cyan" ? "text-cyan" :
    tone === "purple" ? "text-purple" :
    tone === "red" ? "text-red" :
    tone === "amber" ? "text-amber" :
    tone === "green" ? "text-green" :
    "text-fg-muted";
  return (
    <div className={`font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${cls}`}>
      {children}
    </div>
  );
}

function SectionHead({ eyebrow, title, lead, right }: { eyebrow: string; title: string; lead?: string; right?: React.ReactNode }) {
  return (
    <header className="mb-8 flex items-end justify-between gap-6">
      <div className="max-w-[680px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 text-[22px] font-semibold leading-[1.15] tracking-tight text-fg">{title}</h2>
        {lead && <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{lead}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </header>
  );
}

/* =========================================================================
   1 · HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-2">
      <div className="mb-4 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Shadow</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[760px]">
          <div className="mb-3 inline-flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-cyan">1 run live</span>
          </div>
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">
            Shadow traffic
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Mirror live production requests to a candidate deployment and compare responses, with no side effects.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:text-fg">
            Past runs
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New shadow run
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   2 · HERO — single dominant insight
   ========================================================================= */

function Hero() {
  return (
    <section>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {/* HERO STAT BAND */}
        <div className="relative grid gap-12 px-10 py-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Eyebrow tone="cyan">Active run · running 28m 14s</Eyebrow>
            <div className="mt-5 flex items-baseline gap-4">
              <span className="mono-num text-[64px] font-semibold leading-none tracking-tighter text-fg">
                99.94<span className="text-fg-muted">%</span>
              </span>
              <span className="text-[16px] text-fg-muted">match rate</span>
            </div>
            <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-fg-muted">
              <span className="font-mono text-fg">auth-api v2.4</span>
              <span className="text-fg-dim"> → </span>
              <span className="font-mono text-cyan">v2.5</span>
              {" "}is mirroring at 10% sample rate.{" "}
              <span className="text-red">47 divergences</span>{" "}block promotion.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2">
              <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">Pause</button>
              <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">Stop</button>
              <button
                className="cursor-not-allowed rounded-md border border-green/20 bg-green/[0.04] px-3 py-1.5 text-[13px] text-green/50"
                title="47 unresolved divergences — promotion blocked"
                disabled
              >
                Promote candidate
              </button>
              <Link to="/v2/build" className="ml-2 text-[13px] font-medium text-cyan hover:underline">
                Open candidate build →
              </Link>
            </div>
          </div>

          {/* Two supporting stats — reduced from 4-up */}
          <div className="grid grid-cols-2 gap-10 border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <SupportingStat
              v="412k"
              label="Requests sampled"
              sub="of 4.12M production requests"
            />
            <SupportingStat
              v="4,213"
              label="Mirrored req/s"
              sub="steady · 4 regions"
              tone="cyan"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function SupportingStat({ v, label, sub, tone }: { v: string; label: string; sub: string; tone?: "cyan" | "fg" }) {
  const cls = tone === "cyan" ? "text-cyan" : "text-fg";
  return (
    <div>
      <Eyebrow>{label}</Eyebrow>
      <div className={`mt-3 mono-num text-[36px] font-semibold leading-none tracking-tight ${cls}`}>{v}</div>
      <div className="mt-2 text-[13px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   3 · RUN CONFIGURATION
   ========================================================================= */

function RunConfiguration() {
  return (
    <section>
      <SectionHead
        eyebrow="Configuration"
        title="What this run is doing"
        lead={
          "Started 28m ago by chronark · run id shadow_xKj4Bt"
        }
        right={
          <div className="flex items-center gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Edit</button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Export</button>
          </div>
        }
      />

      <div className="grid gap-12 lg:grid-cols-2">
        {/* SOURCE & TARGET */}
        <div className="space-y-8">
          <div>
            <Eyebrow>Source &middot; production</Eyebrow>
            <div className="mt-3 rounded-lg border border-line bg-surface px-5 py-4">
              <div className="flex items-center gap-2 font-mono text-[14px]">
                <Link to="/v2/api" className="text-fg hover:underline">auth-api</Link>
                <span className="rounded border border-line bg-surface-2 px-1.5 py-0.5 text-[11px] text-fg-muted">v2.4</span>
                <span className="ml-auto inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-green" />
                  <span className="text-[11px] text-green">live</span>
                </span>
              </div>
              <div className="mt-3 font-mono text-[12px] text-fg-dim">
                deploy <Link to="/v2/deploy" className="text-fg-muted hover:text-fg">dpl_92Knx7</Link>
              </div>
              <div className="mt-1 font-mono text-[12px] text-fg-dim">
                regions: iad1 · lhr1 · bom1 · gru1
              </div>
            </div>
          </div>

          <div>
            <Eyebrow tone="cyan">Target &middot; candidate</Eyebrow>
            <div className="mt-3 rounded-lg border border-cyan/30 bg-cyan/[0.03] px-5 py-4">
              <div className="flex items-center gap-2 font-mono text-[14px]">
                <Link to="/v2/api" className="text-fg hover:underline">auth-api</Link>
                <span className="rounded border border-cyan/40 bg-cyan/[0.06] px-1.5 py-0.5 text-[11px] text-cyan">v2.5</span>
                <span className="ml-auto inline-flex items-center gap-1.5">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
                  </span>
                  <span className="text-[11px] text-cyan">mirroring</span>
                </span>
              </div>
              <div className="mt-3 font-mono text-[12px] text-fg-dim">
                environment <Link to="/v2/environments" className="text-fg-muted hover:text-fg">staging</Link>
              </div>
              <div className="mt-3">
                <Link
                  to="/v2/contracts"
                  className="inline-flex items-center gap-2 rounded border border-red/30 bg-red/[0.04] px-2 py-1 font-mono text-[11px] text-red hover:bg-red/10"
                >
                  Contract has breaking changes
                </Link>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between">
              <Eyebrow>Sample rate</Eyebrow>
              <span className="mono-num text-[20px] font-semibold tracking-tight text-cyan">10%</span>
            </div>
            <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <span className="block h-full bg-cyan" style={{ width: "10%" }} />
            </div>
            <div className="mt-2 grid grid-cols-5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
              <span>0%</span>
              <span className="text-center">25%</span>
              <span className="text-center">50%</span>
              <span className="text-center">75%</span>
              <span className="text-right">100%</span>
            </div>
          </div>

          <div>
            <Eyebrow>Request filter</Eyebrow>
            <pre className="mt-3 overflow-x-auto rounded-md border border-line bg-surface px-4 py-3 font-mono text-[12px] leading-relaxed">
{`path = `}<span className="text-green">"/v1/keys.verify"</span>{` OR
path startsWith `}<span className="text-green">"/v1/ratelimit/"</span>
            </pre>
            <div className="mt-2 text-[12px] text-fg-dim">Matches the verify and ratelimit hot paths only.</div>
          </div>

          <div>
            <Eyebrow>Region scope</Eyebrow>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <RegionChip id="iad1" included />
              <RegionChip id="lhr1" included />
              <RegionChip id="bom1" included />
              <RegionChip id="gru1" excluded note="incident" />
            </div>
            <div className="mt-2 text-[12px] text-fg-dim">
              gru1 excluded —{" "}
              <Link to="/v2/incidents" className="text-amber hover:underline">inc_412k</Link>{" "}
              region degraded.
            </div>
          </div>
        </div>

        {/* SAFETY GUARDRAILS */}
        <div>
          <div className="flex items-center justify-between">
            <Eyebrow tone="purple">Safety guardrails &middot; 5 active</Eyebrow>
            <Link to="/v2/settings" className="text-[12px] text-purple hover:underline">Edit →</Link>
          </div>
          <div className="mt-4 space-y-2">
            <Guardrail
              label="Side effects suppressed"
              body="Candidate runs in dry-run mode — no DB writes, no Stripe calls, no audit emit, no webhooks dispatched."
            />
            <Guardrail
              label="Response discarded"
              body="Candidate's response is dropped — clients only ever see the production response."
            />
            <Guardrail
              label="PII redaction"
              body="Authorization headers, API keys, and customer-identifying body fields are hashed before logging."
            />
            <Guardrail
              label="Cost cap"
              body="$5/hour mirrored compute spend · auto-pause at threshold."
            />
            <Guardrail
              label="Auto-pause on regression"
              body="Pauses if divergence rate > 5% sustained for 60s · already triggered 0 times."
            />
          </div>
          <div className="mt-4 text-[12px] text-fg-dim">
            Read-only mode &middot; enforced by gateway.
          </div>
        </div>
      </div>

      {/* TRENDS — looser, 4 across with breathing room */}
      <div className="mt-12 grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
        <Trend label="Mirror request rate" v="4.21k" sub="req/s · steady" path="M0,16 L20,15 L40,17 L60,15 L80,16" tone="cyan" />
        <Trend label="Match rate" v="99.94%" sub="last 30m · 97-99% noisy" path="M0,4 L10,6 L20,3 L30,5 L40,4 L50,7 L60,4 L70,5 L80,4" tone="green" />
        <Trend label="p99 latency Δ" v="+12ms" sub="candidate vs prod" path="M0,16 L10,14 L20,15 L30,12 L40,13 L50,11 L60,14 L70,10 L80,12" tone="amber" />
        <Trend label="Divergence rate" v="0.06%" sub="per minute" path="M0,18 L10,17 L20,15 L30,16 L40,12 L50,14 L60,10 L70,13 L80,11" tone="red" />
      </div>
    </section>
  );
}

function RegionChip({ id, included, excluded, note }: { id: string; included?: boolean; excluded?: boolean; note?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] ${
        included
          ? "border-cyan/30 bg-cyan/[0.04] text-cyan"
          : excluded
          ? "border-amber/30 bg-amber/[0.04] text-amber"
          : "border-line-strong bg-surface text-fg-muted"
      }`}
    >
      <span className="uppercase tracking-wider">{id}</span>
      {note && <span className="text-[10px] text-amber/70">· {note}</span>}
    </span>
  );
}

function Guardrail({ label, body }: { label: string; body: string }) {
  return (
    <div className="rounded-md border border-line bg-surface px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-purple" />
        <div className="text-[14px] font-medium text-fg">{label}</div>
      </div>
      <div className="mt-1 pl-3.5 text-[12px] leading-relaxed text-fg-muted">{body}</div>
    </div>
  );
}

function Trend({ label, v, sub, path, tone }: { label: string; v: string; sub: string; path: string; tone: "cyan" | "green" | "amber" | "red" }) {
  const stroke =
    tone === "cyan" ? "var(--color-cyan)" :
    tone === "green" ? "var(--color-green)" :
    tone === "amber" ? "var(--color-amber)" : "var(--color-red)";
  const fg =
    tone === "cyan" ? "text-cyan" :
    tone === "green" ? "text-green" :
    tone === "amber" ? "text-amber" : "text-red";
  return (
    <div>
      <Eyebrow>{label}</Eyebrow>
      <div className={`mt-3 mono-num text-[28px] font-semibold leading-none tracking-tight ${fg}`}>{v}</div>
      <div className="mt-2 text-[12px] text-fg-dim">{sub}</div>
      <svg className="mt-3 h-8 w-full" viewBox="0 0 80 22" preserveAspectRatio="none">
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
    <section>
      <SectionHead
        eyebrow="Live divergences"
        title="47 divergences observed"
        lead="Auto-grouped by endpoint signature. 4 are breaking and currently block promotion."
        right={
          <span className="inline-flex items-center gap-2 rounded-md border border-cyan/30 bg-cyan/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-cyan">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
            </span>
            Live · last 30m
          </span>
        }
      />

      {/* TOOLBAR */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 rounded-md border border-line bg-surface p-1 font-mono text-[11px]">
          {[["all", "47", true], ["breaking", "4"], ["soft", "5"], ["latency", "8"]].map(([l, n, a]) => (
            <a
              key={l as string}
              href="#"
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l}
              <span className="text-fg-dim">{n}</span>
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1 rounded-md border border-line bg-surface p-1 font-mono text-[11px]">
          <span className="px-2 text-fg-dim">group</span>
          {[["endpoint", true], ["status"], ["body diff"], ["customer"], ["region"]].map(([l, a]) => (
            <a
              key={l as string}
              href="#"
              className={`rounded px-2 py-1 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l}
            </a>
          ))}
        </div>
        <span className="ml-auto inline-flex items-center gap-2 rounded-md border border-line bg-surface px-2.5 py-1.5 font-mono text-[12px] text-fg-dim">
          filter requests, customer, path…
        </span>
      </div>

      {/* DIVERGENCE LIST — looser, more vertical padding */}
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <ul className="divide-y divide-line">
          {DIFFS.map((d, i) => (
            <DivergenceCard key={d.id} d={d} selected={i === 0} />
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-line bg-surface-2/40 px-6 py-3 text-[12px] text-fg-muted">
          <span>Showing 12 of <strong className="text-fg mono-num">47</strong> divergence groups · 412,184 raw samples</span>
          <a href="#" className="hover:text-fg">Open full diff explorer →</a>
        </div>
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
  const sevLabel = d.sev === "breaking" ? "Breaking" : d.sev === "soft" ? "Soft" : "New behavior";
  const sparkStroke =
    d.sev === "breaking" ? "var(--color-red)" :
    d.sev === "soft" ? "var(--color-amber)" : "var(--color-fg-dim)";
  return (
    <li className={`relative px-6 py-5 hover:bg-surface-2/30 ${selected ? "bg-surface-2/20" : ""}`}>
      <span className={`absolute left-0 top-0 h-full w-[2px] ${ribbonCls}`} />

      {/* Headline row */}
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${sevPillCls}`}>
          {sevLabel}
        </span>
        <span className="font-mono text-[14px] text-fg">{d.endpoint}</span>
        <span className="font-mono text-[12px] text-fg-dim">
          {d.statusFrom === 0 ? "—" : d.statusFrom}
          <span className="mx-1.5">→</span>
          <span className={d.sev === "breaking" && d.statusFrom !== d.statusTo ? "text-red" : ""}>
            {d.statusTo === 0 ? "—" : d.statusTo}
          </span>
        </span>
        <span className="ml-auto inline-flex items-center gap-2">
          {d.acknowledged && (
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">ack</span>
          )}
          {d.blocked && (
            <span className="rounded border border-red/30 bg-red/[0.06] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-red">blocking</span>
          )}
          {selected && (
            <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan">selected</span>
          )}
        </span>
      </div>

      {/* Summary */}
      <p className="mt-3 max-w-[820px] text-[14px] leading-relaxed text-fg">
        {d.summary}
      </p>
      <p className="mt-1 max-w-[820px] text-[12px] text-fg-dim">
        {d.detail}
      </p>

      {/* Footer row */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="inline-flex items-baseline gap-1.5">
          <span className={`mono-num text-[14px] font-semibold ${d.sev === "breaking" ? "text-red" : d.sev === "soft" ? "text-amber" : "text-fg"}`}>{d.occurrences}</span>
          <span className="text-[12px] text-fg-muted">occurrences</span>
        </span>
        <svg className="h-4 w-20" viewBox="0 0 80 22" preserveAspectRatio="none">
          <path d={d.spark} fill="none" stroke={sparkStroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        {d.customers.length > 0 ? (
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5">
              {d.customers.slice(0, 4).map((c) => (
                <img
                  key={c.name}
                  src={c.av}
                  alt={c.name}
                  title={c.name}
                  className="rounded-full ring-1 ring-surface"
                  style={{ width: 18, height: 18 }}
                />
              ))}
            </div>
            {d.extraCustomers && (
              <span className="font-mono text-[11px] text-fg-muted">+{d.extraCustomers}</span>
            )}
          </div>
        ) : (
          <span className="font-mono text-[11px] text-fg-dim">no customer impact</span>
        )}
        <span className="font-mono text-[11px] text-fg-dim">{d.id}</span>

        <div className="ml-auto flex items-center gap-3 text-[12px]">
          <button className="text-fg-muted hover:text-fg">Acknowledge</button>
          <button className="text-fg-muted hover:text-fg">Suppress</button>
          <Link to="/v2/contracts" className="text-purple hover:underline">Contract →</Link>
          <a href="#" className="text-cyan hover:underline">Sample →</a>
        </div>
      </div>
    </li>
  );
}

/* =========================================================================
   5 · SELECTED DIVERGENCE DETAIL
   ========================================================================= */

function SelectedDivergenceDetail() {
  return (
    <section>
      <SectionHead
        eyebrow="Selected divergence · div_001"
        title="Required field shape changed in v2.5"
        lead="result.enabled (boolean) became result.state (enum string). Strict-typed SDK clients will fail at JSON parse."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Suppress</button>
            <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-1.5 text-[12px] text-red">Blocking promotion</button>
            <Link to="/v2/contracts" className="rounded-md border border-purple/30 bg-purple/[0.05] px-3 py-1.5 text-[12px] text-purple hover:bg-purple/15">Open contract →</Link>
            <Link to="/v2/identity" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Find affected keys →</Link>
          </div>
        }
      />

      {/* Three large stats */}
      <div className="mb-12 grid gap-10 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Eyebrow tone="red">Affected requests</Eyebrow>
          <div className="mt-3 mono-num text-[32px] font-semibold leading-none tracking-tight text-red">412 / 412k</div>
          <div className="mt-2 text-[13px] text-fg-muted">100% of requests on this endpoint diverge.</div>
        </div>
        <div>
          <Eyebrow>First seen</Eyebrow>
          <div className="mt-3 mono-num text-[32px] font-semibold leading-none tracking-tight text-fg">28m ago</div>
          <div className="mt-2 text-[13px] text-fg-muted">Immediately after candidate deploy.</div>
        </div>
        <div>
          <Eyebrow>Last seen</Eyebrow>
          <div className="mt-3 mono-num text-[32px] font-semibold leading-none tracking-tight text-fg">4s ago</div>
          <div className="mt-2 text-[13px] text-fg-muted">Ongoing · sampled live.</div>
        </div>
      </div>

      {/* The diff — leading element */}
      <div className="mb-12">
        <div className="mb-4 flex items-end justify-between">
          <Eyebrow>Unified body diff</Eyebrow>
          <span className="font-mono text-[11px] text-fg-dim">−1 +3 · semantic break detected</span>
        </div>
        <div className="overflow-hidden rounded-lg border border-line bg-surface font-mono text-[13px] leading-[1.8]">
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
      </div>

      {/* AI explanation */}
      <div className="mb-12 rounded-lg border border-purple/25 bg-purple/[0.03] px-6 py-5">
        <div className="mb-3 flex items-center justify-between">
          <Eyebrow tone="purple">AI analysis</Eyebrow>
          <span className="font-mono text-[10px] text-fg-dim">claude-3.5 · 0.4s</span>
        </div>
        <p className="text-[14px] leading-relaxed text-fg-muted">
          This response shape change replaces a <code className="font-mono text-fg">boolean</code> with an enum string. Clients using
          {" "}<code className="rounded border border-line bg-surface-2 px-1 font-mono text-[12px] text-fg">if (result.enabled)</code>{" "}
          will silently treat <code className="rounded border border-line bg-surface-2 px-1 font-mono text-[12px] text-fg">state: 'enabled'</code> as truthy
          (works by accident) — but clients destructuring <code className="rounded border border-line bg-surface-2 px-1 font-mono text-[12px] text-fg">{`{ enabled }`}</code> get
          {" "}<code className="rounded border border-red/30 bg-red/[0.04] px-1 font-mono text-[12px] text-red">undefined</code>.
          Strict-typed SDK clients (TypeScript, Go, Rust) will throw at JSON parse.
          The additive <code className="font-mono text-fg">policies</code> and <code className="font-mono text-fg">cache</code> fields are backwards-compatible
          but will cause snapshot tests to fail.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-md border border-purple/40 bg-purple/[0.06] px-3.5 py-2 text-[13px] font-medium text-purple hover:bg-purple/15">
            Generate auto-migration shim
          </button>
          <span className="text-[12px] text-fg-muted">
            Translates the candidate's response back to v2.4 shape until clients migrate.
          </span>
        </div>
      </div>

      {/* Side-by-side request/response — looser */}
      <div>
        <Eyebrow>Sampled exchange</Eyebrow>
        <div className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-3">
          {/* REQUEST */}
          <div className="bg-surface px-5 py-5">
            <div className="mb-4 flex items-center gap-2">
              <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">request</span>
              <span className="font-mono text-[12px] text-fg">POST /v1/keys.verify</span>
            </div>
            <div className="space-y-1.5 font-mono text-[12px]">
              <KV k="req_id" v="req_zk4Kx7tBn1QmR8" />
              <KV k="customer" v={<Link to="/v2/customer" className="text-cyan hover:underline">fireworks-ai</Link>} />
              <KV k="identity" v={<Link to="/v2/identity" className="text-cyan hover:underline">id_2pLwSm</Link>} />
              <KV k="region" v="iad1" />
              <KV k="ip" v="73.42.18.221" />
            </div>
            <div className="mt-5 mb-2"><Eyebrow>Headers</Eyebrow></div>
            <div className="rounded-md border border-line bg-surface-2/40 px-3 py-2.5 font-mono text-[11px] leading-[1.9]">
              <HeaderRow k="content-type" v="application/json" />
              <HeaderRow k="authorization" v={<span className="rounded border border-purple/30 bg-purple/[0.06] px-1 py-px text-[10px] text-purple">Bearer ***-redacted-***</span>} />
              <HeaderRow k="user-agent" v="unkey-node/1.0.4" />
              <HeaderRow k="x-forwarded-for" v="73.42.18.221" />
            </div>
            <div className="mt-5 mb-2"><Eyebrow>Body</Eyebrow></div>
            <pre className="overflow-x-auto rounded-md border border-line bg-surface-2/40 px-3 py-2.5 font-mono text-[12px] leading-relaxed">
{`{
  `}<span className="text-cyan">"key"</span>{`: `}<span className="text-green">"k_***"</span>{`,
  `}<span className="text-cyan">"apiId"</span>{`: `}<span className="text-green">"api_2pLw"</span>{`
}`}
            </pre>
          </div>

          {/* PROD RESPONSE */}
          <div className="relative bg-surface px-5 py-5">
            <div className="mb-4 flex items-center gap-2">
              <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-green">prod · v2.4</span>
              <span className="font-mono text-[12px] text-fg">200 OK</span>
              <span className="ml-auto font-mono text-[11px] text-fg-dim">47ms</span>
            </div>
            <div className="mb-2"><Eyebrow>Headers</Eyebrow></div>
            <div className="rounded-md border border-line bg-surface-2/40 px-3 py-2.5 font-mono text-[11px] leading-[1.9]">
              <HeaderRow k="content-type" v="application/json" />
              <HeaderRow k="x-unkey-version" v="2.4.18" />
              <HeaderRow k="x-cache" v="HIT" />
            </div>
            <div className="mt-5 mb-2"><Eyebrow>Body</Eyebrow></div>
            <pre className="overflow-x-auto rounded-md border border-line bg-surface-2/40 px-3 py-2.5 font-mono text-[12px] leading-relaxed">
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
          <div className="relative bg-surface px-5 py-5">
            <div className="mb-4 flex items-center gap-2">
              <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan">shadow · v2.5</span>
              <span className="font-mono text-[12px] text-fg">200 OK</span>
              <span className="ml-auto font-mono text-[11px] text-amber">52ms <span className="text-fg-dim">(+5ms)</span></span>
            </div>
            <div className="mb-2"><Eyebrow>Headers</Eyebrow></div>
            <div className="rounded-md border border-line bg-surface-2/40 px-3 py-2.5 font-mono text-[11px] leading-[1.9]">
              <HeaderRow k="content-type" v="application/json" />
              <HeaderRow k="x-unkey-version" v="2.5.0" />
              <HeaderRow k="x-unkey-region" v={<span className="text-cyan">iad1 (new)</span>} />
              <HeaderRow k="x-cache" v="HIT" />
            </div>
            <div className="mt-5 mb-2"><Eyebrow>Body</Eyebrow></div>
            <pre className="overflow-x-auto rounded-md border border-cyan/20 bg-cyan/[0.025] px-3 py-2.5 font-mono text-[12px] leading-relaxed">
{`{
  `}<span className="text-cyan">"valid"</span>{`: `}<span className="text-amber">true</span>{`,
  `}<span className="text-cyan">"result"</span>{`: {
    `}<span className="rounded bg-red/[0.18] px-1 text-red">"state": "enabled"</span>{`,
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

        <div className="mt-4 flex justify-end">
          <Link to="/v2/replay" className="font-mono text-[12px] text-cyan hover:underline">Replay this exact request →</Link>
        </div>
      </div>
    </section>
  );
}

function KV({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[88px_1fr] gap-3">
      <span className="text-fg-dim">{k}</span>
      <span className="truncate text-fg">{v}</span>
    </div>
  );
}

function HeaderRow({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[130px_1fr] gap-3">
      <span className="text-fg-muted">{k}:</span>
      <span className="text-fg">{v}</span>
    </div>
  );
}

function DiffLine({ kind, text }: { kind: "add" | "del" | "ctx"; text: string }) {
  if (kind === "add") {
    return (
      <div className="flex items-center gap-3 border-l-2 border-green bg-green/[0.04] px-4 py-1">
        <span className="w-3 select-none text-center text-green">+</span>
        <span className="text-fg">{text}</span>
      </div>
    );
  }
  if (kind === "del") {
    return (
      <div className="flex items-center gap-3 border-l-2 border-red bg-red/[0.04] px-4 py-1">
        <span className="w-3 select-none text-center text-red">−</span>
        <span className="text-fg-muted line-through">{text}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3 border-l-2 border-transparent px-4 py-1">
      <span className="w-3 select-none text-center text-fg-dim"> </span>
      <span className="text-fg-muted">{text}</span>
    </div>
  );
}

/* =========================================================================
   6 · TIME-ALIGNED DIVERGENCE CHART
   ========================================================================= */

function DivergenceChart() {
  const bars: Array<[number, number, number]> = [
    [0, 1, 0], [0, 1, 0], [0, 2, 0], [0, 1, 1], [0, 2, 1], [0, 1, 0],
    [1, 2, 0], [0, 3, 1], [1, 2, 1], [0, 1, 0], [0, 2, 0], [0, 3, 1],
    [1, 2, 0], [1, 4, 1], [2, 3, 1], [1, 4, 0], [1, 3, 1], [0, 2, 0],
    [0, 1, 0], [0, 2, 1], [0, 1, 0], [0, 2, 0], [0, 3, 1], [0, 1, 0],
    [1, 3, 0], [2, 4, 1], [3, 5, 1], [2, 4, 1], [3, 6, 0], [4, 5, 1],
    [3, 4, 0], [2, 3, 1], [2, 4, 1], [1, 3, 0], [1, 2, 0], [0, 2, 1],
    [1, 2, 0], [1, 3, 1], [2, 5, 0], [3, 6, 1], [4, 7, 0], [3, 5, 1],
    [2, 4, 0], [2, 3, 1], [1, 3, 0], [1, 2, 1], [0, 2, 0], [0, 1, 0],
    [0, 1, 0], [0, 2, 1], [0, 1, 0], [0, 2, 0], [0, 1, 1], [0, 1, 0],
    [0, 1, 0], [0, 2, 0], [1, 2, 1], [1, 3, 0], [1, 4, 1], [2, 4, 1],
    [2, 5, 0], [1, 4, 1], [1, 3, 0], [1, 4, 1], [0, 3, 0], [1, 3, 1],
    [1, 4, 0], [2, 4, 1], [2, 5, 0], [3, 6, 1], [3, 7, 1], [2, 5, 0],
  ];
  const max = 9;
  const annotations = [
    { idx: 28, label: "candidate redeployed · 14:02", tone: "cyan" as const },
    { idx: 40, label: "synthetic test injected · 14:18", tone: "amber" as const },
    { idx: 52, label: "perkinsjr suppressed div_009 · 14:32", tone: "fg" as const },
  ];

  return (
    <section>
      <SectionHead
        eyebrow="Trend · last 6h"
        title="Divergence rate over time"
        lead="Per-minute, broken down by severity. Time-aligned with deploy and test events."
        right={
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <Legend color="bg-red" label="breaking" />
            <Legend color="bg-amber" label="soft" />
            <Legend color="bg-fg-dim" label="info" />
          </div>
        }
      />

      <div className="rounded-xl border border-line bg-surface px-8 py-8">
        <div className="relative h-[200px]">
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
                        ann.tone === "cyan" ? "bg-cyan/40" : ann.tone === "amber" ? "bg-amber/40" : "bg-fg/30"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
          {annotations.map((a) => (
            <div
              key={a.idx}
              className={`absolute top-0 -translate-x-1/2 rounded border px-2 py-0.5 font-mono text-[10px] ${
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

        <div className="mt-5 flex justify-between font-mono text-[11px] text-fg-dim">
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
      <span className={`size-2 rounded-sm ${color}`} />
      {label}
    </span>
  );
}

/* =========================================================================
   7 · CONSUMER IMPACT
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
  { name: "fireworks-ai", plan: "Enterprise", divs: 412, red: 4, amber: 5, green: 2, verdict: "break", chips: ["enabled→state", "ratelimit-id-regex", "policies+", "cache+"] },
  { name: "cal.com",      plan: "Enterprise", divs: 318, red: 3, amber: 4, green: 2, verdict: "break", chips: ["enabled→state", "201-on-create", "header+region", "policies+"] },
  { name: "papermark",    plan: "Pro",        divs: 286, red: 3, amber: 4, green: 1, verdict: "break", chips: ["enabled→state", "delete-removed", "201-on-create", "cache+"] },
  { name: "dub",          plan: "Enterprise", divs: 244, red: 2, amber: 5, green: 2, verdict: "break", chips: ["enabled→state", "201-on-create", "header+region", "policies+"] },

  { name: "midday",       plan: "Pro",        divs: 142, red: 0, amber: 4, green: 2, verdict: "degrade", chips: ["enum+", "header+region", "cache+", "policies+"] },
  { name: "formbricks",   plan: "Pro",        divs: 118, red: 0, amber: 3, green: 2, verdict: "degrade", chips: ["latency-p99", "cache+", "header+region"] },
  { name: "mintlify",     plan: "Enterprise", divs: 108, red: 0, amber: 3, green: 2, verdict: "degrade", chips: ["api.list-order", "cache+", "header+region"] },
  { name: "trigger.dev",  plan: "Enterprise", divs: 92,  red: 0, amber: 3, green: 1, verdict: "degrade", chips: ["latency-p99", "cache+", "policies+"] },
  { name: "openstatus",   plan: "Pro",        divs: 84,  red: 0, amber: 2, green: 2, verdict: "degrade", chips: ["latency-p99", "header+region"] },
  { name: "novu",         plan: "Pro",        divs: 76,  red: 0, amber: 2, green: 2, verdict: "degrade", chips: ["api.list-order", "cache+"] },
  { name: "ente",         plan: "Pro",        divs: 64,  red: 0, amber: 2, green: 1, verdict: "degrade", chips: ["latency-p99", "policies+"] },
  { name: "doras.to",     plan: "Pro",        divs: 58,  red: 0, amber: 2, green: 1, verdict: "degrade", chips: ["cache+", "policies+"] },

  { name: "boundary",     plan: "Pro",        divs: 41,  red: 0, amber: 1, green: 2, verdict: "safe", chips: ["cache+", "header+region"] },
  { name: "pylonjs",      plan: "Free",       divs: 38,  red: 0, amber: 1, green: 2, verdict: "safe", chips: ["cache+", "policies+"] },
  { name: "deepnote",     plan: "Pro",        divs: 32,  red: 0, amber: 1, green: 1, verdict: "safe", chips: ["header+region"] },
  { name: "highlight.io", plan: "Pro",        divs: 28,  red: 0, amber: 1, green: 1, verdict: "safe", chips: ["cache+"] },
  { name: "outerbase",    plan: "Pro",        divs: 22,  red: 0, amber: 1, green: 1, verdict: "safe", chips: ["header+region"] },
  { name: "turso",        plan: "Pro",        divs: 18,  red: 0, amber: 0, green: 2, verdict: "safe", chips: ["policies+"] },

  { name: "neon.tech",    plan: "Free",       divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
  { name: "supabase",     plan: "Pro",        divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
  { name: "raycast",      plan: "Free",       divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
  { name: "linear-int",   plan: "Free",       divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
  { name: "warp",         plan: "Free",       divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
  { name: "vercel-test",  plan: "Free",       divs: 0, red: 0, amber: 0, green: 0, verdict: "unaffected", chips: [] },
];

function ConsumerImpact() {
  return (
    <section>
      <SectionHead
        eyebrow="Customer impact"
        title="Who's exposed if we promoted now"
        lead="Top 24 customers ranked by divergence blast-radius."
        right={
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className="rounded-full border border-red/30 bg-red/[0.04] px-2.5 py-1 text-red">4 break</span>
            <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2.5 py-1 text-amber">8 degrade</span>
            <span className="rounded-full border border-green/30 bg-green/[0.04] px-2.5 py-1 text-green">6 safe</span>
            <span className="rounded-full border border-line-strong bg-surface-2 px-2.5 py-1 text-fg-muted">6 unaffected</span>
          </div>
        }
      />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {CUSTOMERS.map((c) => (
            <CustomerCard key={c.name} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CustomerCard({ c }: { c: Customer }) {
  const total = c.red + c.amber + c.green || 1;
  const verdictMeta = {
    break:      { lbl: "Would break", cls: "border-red/40 bg-red/[0.06] text-red" },
    degrade:    { lbl: "Degraded",    cls: "border-amber/40 bg-amber/[0.06] text-amber" },
    safe:       { lbl: "Safe",        cls: "border-green/30 bg-green/[0.06] text-green" },
    unaffected: { lbl: "Unaffected",  cls: "border-line-strong bg-surface-2 text-fg-dim" },
  }[c.verdict];

  const planCls =
    c.plan === "Enterprise" ? "border-purple/30 bg-purple/[0.05] text-purple" :
    c.plan === "Pro" ? "border-line-strong bg-surface-2 text-fg-muted" :
    "border-line bg-surface text-fg-dim";

  return (
    <div className="bg-surface px-5 py-5 hover:bg-surface-2/30">
      <div className="flex items-center gap-2">
        <Link to="/v2/customer" className="truncate font-mono text-[14px] text-fg hover:underline">{c.name}</Link>
        <span className={`shrink-0 rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${planCls}`}>{c.plan}</span>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="mono-num text-[24px] font-semibold leading-none tracking-tight text-fg">{c.divs}</span>
        <span className="text-[12px] text-fg-muted">divergences</span>
      </div>

      <div className="mt-4 flex h-1 overflow-hidden rounded-full bg-surface-2">
        {c.red > 0 && <span className="bg-red" style={{ width: `${(c.red / total) * 100}%` }} />}
        {c.amber > 0 && <span className="bg-amber" style={{ width: `${(c.amber / total) * 100}%` }} />}
        {c.green > 0 && <span className="bg-green/70" style={{ width: `${(c.green / total) * 100}%` }} />}
        {c.verdict === "unaffected" && <span className="bg-line-strong" style={{ width: "100%" }} />}
      </div>

      <div className="mt-4">
        <span className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${verdictMeta.cls}`}>
          {verdictMeta.lbl}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1">
        {c.chips.length === 0 ? (
          <span className="font-mono text-[11px] text-fg-dim">no divergence types matched</span>
        ) : c.chips.slice(0, 4).map((chip) => (
          <span key={chip} className="rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">{chip}</span>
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
    <section>
      <SectionHead
        eyebrow="Replay sets"
        title="Curated batches to dry-run candidates"
        lead="Useful for validating a candidate before turning on live mirroring."
        right={
          <Link to="/v2/replay" className="text-[13px] text-fg-muted hover:text-fg">Open replay →</Link>
        }
      />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {REPLAY_SETS.map((r) => (
            <div key={r.name} className="flex flex-col gap-3 bg-surface px-5 py-5">
              <div>
                <div className="text-[15px] font-medium text-fg">{r.name}</div>
                <div className="mt-2 flex items-center gap-2 font-mono text-[11px] text-fg-muted">
                  <span className="text-fg">{r.size}</span>
                  <span className="text-fg-dim">·</span>
                  <img src={r.av} alt={r.by} className="rounded-full" style={{ width: 14, height: 14 }} />
                  <span>{r.by}</span>
                  <span className="text-fg-dim">·</span>
                  <span>{r.at}</span>
                </div>
              </div>
              <div className="rounded-md border border-line bg-surface-2/40 px-3 py-2 font-mono text-[11px] text-fg-muted">
                <span className="text-fg-dim">last run </span>{r.last}
              </div>
              <button className="mt-1 inline-flex items-center justify-center rounded-md border border-cyan/30 bg-cyan/[0.04] px-3 py-2 text-[12px] font-medium text-cyan hover:bg-cyan/15">
                Run against candidate
              </button>
            </div>
          ))}
        </div>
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
  { id: "shadow_v3LkRn", candidate: "auth-api@v2.0.119",  started: "2d ago",      duration: "47s",     sampled: "112k",  match: "94.7%",  topDiv: "5xx rate spike",          outcome: "rolledback", by: { name: "chronark", av: AV.chronark }, link: "/v2/incidents" },
  { id: "shadow_g5HnFj", candidate: "billing@v1.18",       started: "4d ago",      duration: "1h 02m",  sampled: "412k",  match: "99.81%", topDiv: "currency-precision",      outcome: "aborted",    by: { name: "Flo4604", av: AV.flo } },
  { id: "shadow_w2BdLp", candidate: "ratelimit@v3.1",     started: "5d ago",      duration: "3h 18m",  sampled: "12.4M", match: "99.99%", topDiv: "header+x-region (additive)", outcome: "promoted", by: { name: "ogzhanolguncu", av: AV.ogzhan } },
  { id: "shadow_kT4mXc", candidate: "webhook-dispatcher@v0.85", started: "14d ago", duration: "47s",   sampled: "4k",    match: "92.0%",  topDiv: "5xx 8% in candidate",    outcome: "killed",     by: { name: "perkinsjr", av: AV.perkinsjr }, link: "/v2/incidents" },
  { id: "shadow_hC7vQz", candidate: "auth-api@v2.4.7",     started: "21d ago",     duration: "6h 12m",  sampled: "84M",   match: "100%",   topDiv: "—",                       outcome: "promoted",   by: { name: "chronark", av: AV.chronark } },
  { id: "shadow_yN9pBx", candidate: "audit-log@v0.12",     started: "30d ago",     duration: "2h 47m",  sampled: "412k",  match: "99.92%", topDiv: "schema-additive",         outcome: "promoted",   by: { name: "ogzhanolguncu", av: AV.ogzhan } },
];

function PastRuns() {
  return (
    <section>
      <SectionHead
        eyebrow="History"
        title="Past shadow runs"
        lead="All workspace shadow runs in the last 30 days."
        right={<a href="#" className="text-[13px] text-fg-muted hover:text-fg">All →</a>}
      />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_1fr_0.7fr_0.7fr_1.4fr_0.9fr] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-dim">
          <span>Candidate</span>
          <span>Started</span>
          <span className="text-right">Sampled</span>
          <span className="text-right">Match</span>
          <span>Top divergence</span>
          <span>Outcome</span>
        </div>
        {PAST_RUNS.map((r) => (
          <PastRunRow key={r.id} r={r} />
        ))}
      </div>
    </section>
  );
}

function PastRunRow({ r }: { r: PastRun }) {
  const outcomeMeta = {
    promoted:   { lbl: "promoted",       cls: "border-green/30 bg-green/[0.05] text-green" },
    aborted:    { lbl: "aborted",        cls: "border-line-strong bg-surface-2 text-fg-muted" },
    rolledback: { lbl: "auto-rollback",  cls: "border-amber/30 bg-amber/[0.05] text-amber" },
    killed:     { lbl: "killed",         cls: "border-red/30 bg-red/[0.05] text-red" },
    running:    { lbl: "running",        cls: "border-cyan/40 bg-cyan/[0.06] text-cyan" },
  }[r.outcome];

  return (
    <div className="grid grid-cols-[1.4fr_1fr_0.7fr_0.7fr_1.4fr_0.9fr] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2/30">
      <div className="min-w-0">
        <div className="truncate font-mono text-[13px] text-fg">{r.candidate}</div>
        <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-fg-dim">
          <span>{r.id}</span>
          <span>·</span>
          <img src={r.by.av} alt={r.by.name} className="rounded-full" style={{ width: 12, height: 12 }} />
          <span className="truncate">{r.by.name}</span>
        </div>
      </div>
      <div className="font-mono text-[12px]">
        <div className="text-fg">{r.started}</div>
        <div className="text-fg-dim">{r.duration}</div>
      </div>
      <span className="mono-num text-right text-[13px] text-fg">{r.sampled}</span>
      <span className={`mono-num text-right text-[13px] ${
        parseFloat(r.match) >= 99.9 ? "text-green" :
        parseFloat(r.match) >= 99 ? "text-fg" :
        parseFloat(r.match) >= 95 ? "text-amber" : "text-red"
      }`}>{r.match}</span>
      <span className="truncate font-mono text-[12px] text-fg-muted">
        {r.topDiv}
        {r.link && (
          <Link to={r.link as "/v2/incidents"} className="ml-2 text-cyan hover:underline">post-mortem →</Link>
        )}
      </span>
      <span>
        <span className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${outcomeMeta.cls}`}>{outcomeMeta.lbl}</span>
      </span>
    </div>
  );
}

/* =========================================================================
   10 · SAFETY FOOTER
   ========================================================================= */

function SafetyFooter() {
  return (
    <section>
      <div className="rounded-xl border border-purple/20 bg-purple/[0.02] px-8 py-7">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-[680px]">
            <Eyebrow tone="purple">Safe by default</Eyebrow>
            <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
              Shadow runs are <span className="text-fg">read-only by default</span>. Side-effect calls — DB writes, webhooks, queues, billing —
              are stubbed in the candidate. Auto-pause triggers if divergence rate{" "}
              <span className="mono-num text-amber">&gt; 5%</span> sustained, cost{" "}
              <span className="mono-num text-amber">&gt; $5/hour</span>, or 5xx rate on candidate{" "}
              <span className="mono-num text-red">&gt; 1%</span>.
            </p>
            <div className="mt-4 text-[12px] text-fg-muted">
              <span className="font-mono text-fg-dim">Last guardrail trip </span>
              14d ago · <span className="font-mono text-fg">webhook-dispatcher v0.84 → v0.85</span> ·{" "}
              <span className="text-amber">auto-paused after 47s when 5xx rate hit 8%</span> ·{" "}
              <Link to="/v2/incidents" className="text-cyan hover:underline">post-mortem →</Link>
            </div>
          </div>
          <Link to="/v2/settings" className="rounded-md border border-purple/40 bg-purple/[0.06] px-4 py-2 text-[13px] font-medium text-purple hover:bg-purple/15">
            Safety configuration →
          </Link>
        </div>
      </div>
    </section>
  );
}
