import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/replay")({
  component: ReplayPage,
});

function ReplayPage() {
  return (
    <>
      <Header />
      <Hero />
      <Configuration />
      <Outcome />
      <FalsePositiveReview />
      <Promote />
      <Helper />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-12 border-b border-line pb-8">
      <div className="mb-3 flex items-center gap-2 font-mono text-[11px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/gateway">Gateway</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Replay</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Replay</h1>
          <p className="mt-3 text-[16px] leading-snug text-fg-muted">
            Test draft firewall rules against historical traffic before promoting them.
            No requests are blocked — decisions are simulated only.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Re-run</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Export</button>
          <Link to="/v2/gateway" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Back to Gateway</Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO · single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section className="mb-12">
      <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        Latest replay outcome
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-line bg-surface px-8 py-8">
          <div className="flex items-baseline gap-3">
            <span className="mono-num text-[44px] font-semibold leading-none tracking-tighter text-amber">847</span>
            <span className="text-[16px] text-fg-muted">decisions would change</span>
          </div>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            Out of <span className="font-mono text-fg">1.42M</span> events evaluated against draft rule
            <span className="mx-1 font-mono text-fg">wf_03kx</span> over the last 12 hours
            — that&apos;s <span className="text-fg">0.06%</span> of traffic.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line">
            <div className="bg-surface px-5 py-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Newly blocked</div>
              <div className="mt-1.5 mono-num text-[28px] font-semibold leading-none tracking-tighter text-red">312</div>
              <div className="mt-1.5 text-[12px] text-fg-muted">vs current production rule</div>
            </div>
            <div className="bg-surface px-5 py-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Newly allowed</div>
              <div className="mt-1.5 mono-num text-[28px] font-semibold leading-none tracking-tighter text-green">535</div>
              <div className="mt-1.5 text-[12px] text-fg-muted">loosened by draft</div>
            </div>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
              <span style={{ width: "37%" }} className="bg-red" />
              <span style={{ width: "63%" }} className="bg-green" />
            </div>
            <span className="font-mono text-[11px] text-fg-muted">37% / 63%</span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-xl border border-amber/30 bg-amber/[0.04] px-6 py-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-amber">Needs review</div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="mono-num text-[32px] font-semibold leading-none tracking-tighter text-amber">3</span>
              <span className="text-[14px] text-fg-muted">false-positive candidates</span>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">
              Likely legitimate traffic the draft would block. Resolve before promoting.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface px-6 py-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Latency budget</div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="mono-num text-[32px] font-semibold leading-none tracking-tighter text-green">+1.2ms</span>
              <span className="text-[14px] text-fg-muted">p99 simulated</span>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">
              Mean +0.3ms. Well within the 5ms edge budget.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CONFIGURATION · time range + filters + run
   ========================================================================= */

function Configuration() {
  const density = [
    8, 9, 11, 14, 18, 22, 16, 12, 10, 9, 8, 7,
    9, 12, 14, 19, 22, 24, 19, 14, 11, 10, 9, 8,
    9, 11, 14, 18, 22, 26, 20, 15, 12, 10, 9, 8,
    10, 12, 15, 19, 22, 27, 21, 16, 12, 10, 9, 8,
    10, 13, 16, 20, 23, 28, 22, 17, 13, 11, 9, 8,
    10, 14, 17, 21, 24, 29, 24, 18, 13, 11, 10, 9,
    11, 14, 18, 22, 26, 30, 25, 20, 14, 12, 10, 9,
  ];
  const start = 60;
  const end = 72;

  return (
    <section className="mb-12">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Configuration</div>
          <h2 className="mt-1 text-[18px] font-medium tracking-tight">Replay window</h2>
        </div>
        <div className="font-mono text-[12px] text-fg-muted">
          yesterday 12:00 → 24:00 UTC
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface px-6 py-6">
        <div className="relative h-[80px] rounded-md border border-line bg-surface-2/40 px-4 pt-3 pb-2">
          <div className="flex h-[52px] items-end gap-[2px]">
            {density.map((h, i) => {
              const inRange = i >= start && i < end;
              return (
                <span
                  key={i}
                  className={`flex-1 rounded-[1px] ${inRange ? "bg-cyan/70" : "bg-fg-dim/50"}`}
                  style={{ height: `${(h / 30) * 100}%`, minHeight: "2px" }}
                />
              );
            })}
          </div>
          <div
            className="pointer-events-none absolute inset-y-1 rounded-md border border-cyan/60 bg-cyan/[0.05]"
            style={{
              left: `calc(${(start / density.length) * 100}% + 16px)`,
              right: `calc(${((density.length - end) / density.length) * 100}% + 16px)`,
            }}
          />
          <div className="mt-2 grid grid-cols-7 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            {["−6d", "−5d", "−4d", "−3d", "−2d", "yesterday", "today"].map((d) => (
              <span key={d} className="text-center first:text-left last:text-right">{d}</span>
            ))}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-[1fr_auto_auto]">
          <div>
            <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Filter traffic</div>
            <div className="flex flex-wrap items-center gap-2">
              {[
                ["All traffic", true, "1.42M"],
                ["Authenticated only", false, "1.18M"],
                ["Production", false, "1.12M"],
                ["Specific identity", false, "—"],
              ].map(([l, active, sub]) => (
                <button
                  key={l as string}
                  className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[12px] ${
                    active
                      ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
                      : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg"
                  }`}
                >
                  {l}
                  <span className={`text-[10px] ${active ? "text-cyan/70" : "text-fg-dim"}`}>{sub as string}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Sample rate</div>
            <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[12px]">
              {[
                ["1%", false, "14k"],
                ["10%", false, "142k"],
                ["100%", true, "1.42M"],
              ].map(([l, active, sub]) => (
                <button
                  key={l as string}
                  className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 ${
                    active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {l}
                  <span className="text-[10px] text-fg-dim">{sub as string}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-end">
            <button className="inline-flex h-[40px] items-center gap-2 rounded-md border border-cyan/50 bg-cyan/[0.08] px-5 text-[13px] font-semibold text-cyan hover:bg-cyan/15">
              Run replay
              <span className="ml-1 rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px]">⌘↵</span>
            </button>
          </div>
        </div>

        <div className="mt-5 border-t border-line pt-4 font-mono text-[12px] text-fg-muted">
          <span>1.42M events</span>
          <span className="mx-3 text-fg-dim">·</span>
          <span>est. duration ~14s</span>
          <span className="mx-3 text-fg-dim">·</span>
          <span>last replay 3 minutes ago</span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   OUTCOME · rule diff + sample decisions
   ========================================================================= */

function Outcome() {
  return (
    <section className="mb-12">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Outcome</div>
          <h2 className="mt-1 text-[18px] font-medium tracking-tight">What the draft changes</h2>
        </div>
        <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan">simulation</span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RuleDiff />
        <SampleDecisions />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <LatencyImpact />
        <RegionDistribution />
      </div>
    </section>
  );
}

function RuleDiff() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-5">
        <h3 className="text-[14px] font-medium">Draft rule</h3>
        <div className="mt-1 flex items-center gap-2 text-[12px] text-fg-muted">
          <span className="font-mono text-fg">wf_03kx</span>
          <span className="text-fg-dim">·</span>
          <span>edited 2m ago by chronark</span>
          <span className="text-fg-dim">·</span>
          <span className="text-green">syntax OK</span>
        </div>
      </div>

      <div className="bg-surface-2/40 px-6 py-5 font-mono text-[13px] leading-[1.8]">
        <div className="grid grid-cols-[24px_1fr] gap-4">
          <div className="select-none text-right text-[11px] text-fg-dim">
            {[1, 2, 3, 4, 5].map((n) => <div key={n}>{n}</div>)}
          </div>
          <div>
            <div>
              <span className="text-cyan">match</span>
              <span className="text-fg-dim">.</span>
              <span className="text-fg">path</span>
              {" "}<span className="text-fg-muted">~</span>{" "}
              <span className="text-green">/^\/v1\/keys/</span>
            </div>
            <div>
              <span className="text-purple">AND</span>
              {" "}<span className="text-cyan">geo</span>
              <span className="text-fg-dim">.</span>
              <span className="text-fg">country</span>
              {" "}<span className="text-purple">IN</span>
              {" "}<span className="text-fg-muted">[</span>
              <span className="text-green">&apos;XX&apos;</span>
              <span className="text-fg-muted">,</span>
              {" "}<span className="text-green">&apos;YY&apos;</span>
              <span className="text-fg-muted">]</span>
            </div>
            <div>
              <span className="text-purple">AND</span>
              {" "}<span className="text-cyan">request</span>
              <span className="text-fg-dim">.</span>
              <span className="text-fg">rate</span>
              {" "}<span className="text-fg-muted">{">"}</span>{" "}
              <span className="text-amber">200</span>
              <span className="text-fg-dim">/min</span>
            </div>
            <div>
              <span className="text-purple">AND</span>
              {" "}<span className="text-cyan">ua</span>
              <span className="text-fg-dim">.</span>
              <span className="text-fg">is_known_browser</span>
              {" "}<span className="text-fg-muted">=</span>{" "}
              <span className="text-amber">false</span>
            </div>
            <div className="text-fg-dim">
              <span># 4 conditions · est. edge cost 0.4ms p99</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          Diff against production
          <span className="ml-3 text-fg-dim normal-case tracking-normal">+2 added · −1 removed</span>
        </div>
        <div className="font-mono text-[13px] leading-[1.9]">
          <DiffLine kind="ctx" text="match.path ~ /^\/v1\/keys/" />
          <DiffLine kind="del" text="rate(source.ip) > 100/min" />
          <DiffLine kind="add" text="geo.country IN ['XX', 'YY']" />
          <DiffLine kind="add" text="request.rate > 200/min" />
          <DiffLine kind="ctx" text="ua.is_known_browser = false" />
        </div>
      </div>

      <div className="border-t border-line px-6 py-5">
        <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Action when matched</div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { v: "block", label: "Block", sub: "respond 429", active: true },
            { v: "challenge", label: "Challenge", sub: "BotID interstitial" },
            { v: "ratelimit", label: "Ratelimit", sub: "10/min · per ip" },
          ].map((a) => (
            <button
              key={a.v}
              className={`rounded-md border px-3 py-3 text-left ${
                a.active
                  ? "border-red/40 bg-red/[0.06]"
                  : "border-line-strong bg-surface hover:bg-surface-2"
              }`}
            >
              <div className={`text-[13px] font-medium ${a.active ? "text-red" : "text-fg"}`}>
                {a.label}
              </div>
              <div className="mt-1 font-mono text-[11px] text-fg-muted">{a.sub}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DiffLine({ kind, text }: { kind: "add" | "del" | "ctx"; text: string }) {
  if (kind === "add") {
    return (
      <div className="flex items-center gap-3 border-l-2 border-green bg-green/[0.04] px-6 py-1.5">
        <span className="w-3 select-none text-green">+</span>
        <span className="text-fg">{text}</span>
      </div>
    );
  }
  if (kind === "del") {
    return (
      <div className="flex items-center gap-3 border-l-2 border-red bg-red/[0.04] px-6 py-1.5">
        <span className="w-3 select-none text-red">−</span>
        <span className="text-fg-muted line-through">{text}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3 border-l-2 border-transparent px-6 py-1.5">
      <span className="w-3 select-none text-fg-dim"> </span>
      <span className="text-fg-muted">{text}</span>
    </div>
  );
}

/* =========================================================================
   SAMPLE DECISIONS
   ========================================================================= */

const CHANGED: Array<{
  ts: string;
  ip: string;
  identity: string;
  orig: "allow" | "challenge" | "block" | "ratelimit";
  next: "allow" | "challenge" | "block" | "ratelimit";
  sev: "high" | "med" | "low";
  fp?: boolean;
  reason: string;
}> = [
  { ts: "23:48", ip: "147.182.231.4",  identity: "—",            orig: "allow",     next: "block",     sev: "high", reason: "burst · 412 req/min from sanctioned ASN" },
  { ts: "23:42", ip: "147.182.231.7",  identity: "—",            orig: "allow",     next: "block",     sev: "high", reason: "burst · 318 req/min" },
  { ts: "23:38", ip: "73.42.18.221",   identity: "fireworks-ai", orig: "challenge", next: "allow",     sev: "low",  reason: "enterprise plan · 0% prior block" },
  { ts: "23:31", ip: "203.0.113.42",   identity: "midday",       orig: "ratelimit", next: "block",     sev: "high", reason: "fail rate 88% · auth brute" },
  { ts: "22:58", ip: "84.21.18.99",    identity: "—",            orig: "challenge", next: "block",     sev: "med",  reason: "ua=empty + sanctioned region" },
  { ts: "22:42", ip: "117.220.18.42",  identity: "fireworks-ai", orig: "block",     next: "allow",     sev: "low",  fp: true, reason: "412k req/24h · 0% prior blocks" },
  { ts: "22:14", ip: "194.32.99.41",   identity: "—",            orig: "allow",     next: "block",     sev: "high", reason: "sqli probe + sanctioned region" },
  { ts: "21:48", ip: "8.8.4.4",         identity: "—",            orig: "allow",     next: "challenge", sev: "med",  reason: "x-forwarded-for=10.* suspicious" },
  { ts: "21:12", ip: "62.149.18.4",     identity: "papermark",   orig: "block",     next: "allow",     sev: "low",  fp: true, reason: "verified workspace key" },
  { ts: "19:48", ip: "189.4.18.221",   identity: "formbricks",   orig: "ratelimit", next: "allow",     sev: "low",  fp: true, reason: "legitimate cron job" },
];

function SampleDecisions() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-5">
        <h3 className="text-[14px] font-medium">Changed decisions</h3>
        <div className="mt-1 text-[12px] text-fg-muted">
          10 of <span className="font-mono text-fg">847</span> · stratified sample
        </div>
      </div>

      <div className="grid grid-cols-[60px_1fr_140px_70px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>Time</span>
        <span>Source · identity</span>
        <span>Change</span>
        <span className="text-right">Sev</span>
      </div>

      {CHANGED.map((r, i) => {
        const newlyAllowed = r.orig !== "allow" && r.next === "allow";
        const newlyBlocked = r.orig === "allow" && r.next === "block";
        const arrowCls = newlyAllowed
          ? "text-green"
          : newlyBlocked && r.sev === "high"
          ? "text-red"
          : "text-amber";
        return (
          <div key={i} className="border-t border-line/60 px-6 py-3.5 hover:bg-surface-2/40">
            <div className="grid grid-cols-[60px_1fr_140px_70px] items-center gap-4 font-mono text-[12px]">
              <span className="mono-num text-fg-dim">{r.ts}</span>
              <span className="min-w-0 truncate">
                <span className="text-fg">{r.ip}</span>
                <span className="ml-2 text-fg-muted">
                  {r.identity === "—" ? <span className="text-fg-dim">anonymous</span> : r.identity}
                </span>
              </span>
              <span className="flex items-center gap-1.5 text-[11px]">
                <span className={actionCls(r.orig)}>{r.orig}</span>
                <span className={arrowCls}>→</span>
                <span className={`font-semibold ${actionCls(r.next)}`}>{r.next}</span>
              </span>
              <span className={`text-right text-[10px] uppercase tracking-wider ${
                r.sev === "high" ? "text-red" : r.sev === "med" ? "text-amber" : "text-fg-muted"
              }`}>
                {r.fp && <span className="mr-1 rounded border border-amber/30 bg-amber/[0.06] px-1 py-px text-[9px] text-amber">FP</span>}
                {r.sev}
              </span>
            </div>
            <div className="mt-1.5 pl-[76px] font-mono text-[11px] text-fg-dim">{r.reason}</div>
          </div>
        );
      })}

      <div className="flex items-center justify-between border-t border-line px-6 py-3.5 text-[12px] text-fg-muted">
        <span>10 of <span className="mono-num text-fg">847</span></span>
        <a href="#" className="hover:text-fg">Load all 847 →</a>
      </div>
    </div>
  );
}

function actionCls(a: string) {
  return a === "block" ? "text-red" :
         a === "ratelimit" ? "text-amber" :
         a === "challenge" ? "text-amber" :
         "text-green";
}

/* =========================================================================
   LATENCY IMPACT
   ========================================================================= */

function LatencyImpact() {
  const buckets = [
    { l: "0.0", h: 4, sub: "" },
    { l: "0.1", h: 12, sub: "" },
    { l: "0.2", h: 28, sub: "" },
    { l: "0.3", h: 38, sub: "mean" },
    { l: "0.4", h: 30, sub: "" },
    { l: "0.5", h: 22, sub: "" },
    { l: "0.6", h: 14, sub: "" },
    { l: "0.7", h: 9, sub: "" },
    { l: "0.8", h: 6, sub: "" },
    { l: "0.9", h: 4, sub: "" },
    { l: "1.0", h: 3, sub: "" },
    { l: "1.1", h: 2, sub: "" },
    { l: "1.2", h: 2, sub: "p99" },
    { l: "1.5+", h: 1, sub: "" },
  ];
  const max = Math.max(...buckets.map((b) => b.h));
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-5">
        <h3 className="text-[14px] font-medium">Latency impact</h3>
        <div className="mt-1 text-[12px] text-fg-muted">Rule evaluation time added by draft</div>
      </div>
      <div className="px-6 py-6">
        <div className="mb-5 flex items-baseline gap-6">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Mean</div>
            <div className="mt-1 mono-num text-[24px] font-semibold tracking-tighter text-green">+0.3ms</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">p99</div>
            <div className="mt-1 mono-num text-[24px] font-semibold tracking-tighter text-green">+1.2ms</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Budget</div>
            <div className="mt-1 mono-num text-[24px] font-semibold tracking-tighter text-fg">5ms</div>
          </div>
        </div>
        <div className="flex h-[80px] items-end gap-[3px]">
          {buckets.map((b, i) => {
            const isMean = b.sub === "mean";
            const isP99 = b.sub === "p99";
            return (
              <span
                key={i}
                className={`flex-1 rounded-[1px] ${isP99 ? "bg-amber" : isMean ? "bg-green" : "bg-fg-muted/60"}`}
                style={{ height: `${(b.h / max) * 100}%`, minHeight: "2px" }}
              />
            );
          })}
        </div>
        <div className="mt-2 flex gap-[3px] font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          {buckets.map((b, i) => (
            <div key={i} className={`flex-1 text-center ${b.sub === "p99" ? "text-amber" : b.sub === "mean" ? "text-green" : ""}`}>
              {b.sub || b.l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   REGION DISTRIBUTION
   ========================================================================= */

function RegionDistribution() {
  const regions = [
    { id: "iad1", label: "Washington", changed: 412, blocked: 184, allowed: 228, share: 100 },
    { id: "lhr1", label: "London",      changed: 218, blocked: 71,  allowed: 147, share: 53 },
    { id: "cdg1", label: "Paris",       changed: 142, blocked: 38,  allowed: 104, share: 34, warn: true },
    { id: "bom1", label: "Mumbai",      changed: 47,  blocked: 12,  allowed: 35,  share: 11 },
    { id: "sin1", label: "Singapore",   changed: 22,  blocked: 5,   allowed: 17,  share: 5 },
    { id: "gru1", label: "São Paulo",   changed: 6,   blocked: 2,   allowed: 4,   share: 1 },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-5">
        <h3 className="text-[14px] font-medium">Region distribution</h3>
        <div className="mt-1 text-[12px] text-fg-muted">Where the 847 changes occur</div>
      </div>
      <div className="px-6 py-6">
        <div className="space-y-4">
          {regions.map((r) => (
            <div key={r.id} className="grid grid-cols-[120px_1fr_60px] items-center gap-4 text-[13px]">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase text-fg-muted">{r.id}</span>
                <span className="text-fg-dim">{r.label}</span>
                {r.warn && <span className="size-1.5 rounded-full bg-amber" />}
              </div>
              <div className="flex h-1.5 overflow-hidden rounded-full bg-surface-2">
                <span className="bg-red" style={{ width: `${(r.blocked / r.changed) * r.share}%` }} />
                <span className="bg-green" style={{ width: `${(r.allowed / r.changed) * r.share}%` }} />
              </div>
              <span className="mono-num text-right font-mono text-[12px] text-fg">{r.changed}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-4 border-t border-line pt-4 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-red" />newly-blocked</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-green" />newly-allowed</span>
          <span className="ml-auto text-fg-dim">cdg1 false-positive rate elevated</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   FALSE-POSITIVE REVIEW
   ========================================================================= */

const FALSE_POSITIVES: Array<{
  id: string;
  identity: string;
  route: string;
  ip: string;
  region: string;
  reason: string;
  payload: string;
}> = [
  {
    id: "fp_a4kx9",
    identity: "fireworks-ai",
    route: "POST /v1/keys.verify",
    ip: "117.220.18.42",
    region: "bom1",
    reason: "identity is fireworks-ai · enterprise plan · 412k req/24h with 0% prior blocks",
    payload: `{
  "request": {
    "method": "POST",
    "path": "/v1/keys.verify",
    "ip": "117.220.18.42",
    "geo": { "country": "IN", "region": "bom1" },
    "ua": "node-fetch/3.3.2"
  },
  "identity": {
    "id": "id_fireworks_ai",
    "plan": "enterprise",
    "verifications_24h": 412384,
    "block_rate_30d": 0.0
  },
  "draft_decision": "block",
  "production_decision": "allow"
}`,
  },
  {
    id: "fp_b8ny2",
    identity: "papermark",
    route: "GET /v1/api.list",
    ip: "62.149.18.4",
    region: "cdg1",
    reason: "verified workspace root key · regular cron at :15 · same path 14 days running",
    payload: `{
  "request": {
    "method": "GET",
    "path": "/v1/api.list",
    "ip": "62.149.18.4",
    "geo": { "country": "IT", "region": "cdg1" },
    "ua": "papermark-cron/1.0"
  },
  "identity": {
    "id": "id_papermark",
    "plan": "pro",
    "verifications_24h": 84218,
    "block_rate_30d": 0.0
  },
  "draft_decision": "block",
  "production_decision": "allow"
}`,
  },
  {
    id: "fp_c2pq8",
    identity: "formbricks",
    route: "POST /v1/keys.verify",
    ip: "189.4.18.221",
    region: "gru1",
    reason: "mid-burst on legitimate background job · prior 30d block-rate 0%",
    payload: `{
  "request": {
    "method": "POST",
    "path": "/v1/keys.verify",
    "ip": "189.4.18.221",
    "geo": { "country": "BR", "region": "gru1" },
    "ua": "axios/1.7.4"
  },
  "identity": {
    "id": "id_formbricks",
    "plan": "pro",
    "verifications_24h": 184124,
    "block_rate_30d": 0.0
  },
  "draft_decision": "ratelimit",
  "production_decision": "allow"
}`,
  },
];

function FalsePositiveReview() {
  return (
    <section className="mb-12">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-amber">Review required</div>
          <h2 className="mt-1 text-[18px] font-medium tracking-tight">3 false-positive candidates</h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            Likely legitimate traffic the draft would block — resolve before promoting
          </p>
        </div>
        <a href="#" className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-2 text-[13px] font-medium text-amber hover:bg-amber/15">
          Approve all as exclusions
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {FALSE_POSITIVES.map((fp) => (
          <FalsePositiveCard key={fp.id} fp={fp} />
        ))}
      </div>
    </section>
  );
}

function FalsePositiveCard({ fp }: { fp: typeof FALSE_POSITIVES[number] }) {
  return (
    <div className="flex flex-col rounded-xl border border-line bg-surface px-5 py-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[13px] text-fg">{fp.identity}</span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{fp.region}</span>
      </div>
      <div className="mt-1 font-mono text-[11px] text-fg-muted">
        {fp.route}
        <span className="mx-1.5 text-fg-dim">·</span>
        {fp.ip}
      </div>

      <div className="mt-4 rounded-md border border-line bg-surface-2/40 px-3 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Why flagged</div>
        <div className="mt-1.5 text-[12px] leading-relaxed text-fg-muted">{fp.reason}</div>
      </div>

      <pre className="mt-3 max-h-[160px] overflow-y-auto rounded-md border border-line bg-surface-2/40 px-3 py-2.5 font-mono text-[10.5px] leading-[1.6] text-fg-muted">
{fp.payload}
      </pre>

      <div className="mt-4 flex items-center gap-2">
        <button className="flex-1 rounded-md border border-green/30 bg-green/[0.05] px-3 py-1.5 font-mono text-[12px] text-green hover:bg-green/15">
          Legit
        </button>
        <button className="flex-1 rounded-md border border-red/30 bg-red/[0.05] px-3 py-1.5 font-mono text-[12px] text-red hover:bg-red/15">
          Actually bad
        </button>
      </div>
      <div className="mt-2 text-center font-mono text-[10px] text-fg-dim">2 of 3 reviewers needed</div>
    </div>
  );
}

/* =========================================================================
   PROMOTE
   ========================================================================= */

function Promote() {
  return (
    <section className="mb-12">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Next step</div>
          <h2 className="mt-1 text-[18px] font-medium tracking-tight">Promote draft</h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            Reproducible from snapshot <span className="font-mono text-fg">snap_8nR2T</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <PromoteOption
          tone="muted"
          title="Save as draft"
          sub="No traffic affected. Keeps current production rule."
          confirm="Saves to wf_03kx@draft. Revertable any time."
          cta="Save draft"
        />
        <PromoteOption
          tone="cyan"
          title="Promote to shadow mode"
          sub="Evaluate alongside production. Log decisions but don't enforce."
          confirm="Shadow for 48h, then auto-rollout. Zero customer impact."
          cta="Promote to shadow"
        />
        <PromoteOption
          tone="primary"
          title="Promote to production"
          sub="Replaces wf_03kx. 847 decisions change starting now."
          confirm="Requires 2nd reviewer. Audit log entry created."
          cta="Promote to production"
          primary
        />
      </div>
    </section>
  );
}

function PromoteOption({
  tone,
  title,
  sub,
  confirm,
  cta,
  primary,
}: {
  tone: "muted" | "cyan" | "primary";
  title: string;
  sub: string;
  confirm: string;
  cta: string;
  primary?: boolean;
}) {
  return (
    <div className={`flex flex-col rounded-xl border bg-surface px-6 py-6 ${primary ? "border-cyan/40 bg-cyan/[0.03]" : "border-line"}`}>
      <div className={`text-[15px] font-medium ${primary ? "text-cyan" : "text-fg"}`}>{title}</div>
      <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">{sub}</p>

      <div className="mt-4 rounded-md border border-line bg-surface-2/40 px-3 py-2.5 font-mono text-[11px] leading-relaxed text-fg-dim">
        <span className="text-fg-muted">on confirm:</span> {confirm}
      </div>

      <button className={`mt-5 w-full rounded-md border px-4 py-2 text-[13px] font-semibold ${
        tone === "primary"
          ? "border-cyan/50 bg-cyan/[0.08] text-cyan hover:bg-cyan/15"
          : tone === "cyan"
          ? "border-cyan/30 bg-cyan/[0.04] text-cyan hover:bg-cyan/10"
          : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
      }`}>
        {cta} →
      </button>
    </div>
  );
}

/* =========================================================================
   HELPER
   ========================================================================= */

function Helper() {
  return (
    <section className="mb-8">
      <div className="mb-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">About replay</div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-line bg-surface px-7 py-7">
          <p className="text-[15px] leading-relaxed text-fg">
            Replay re-evaluates a draft firewall rule against historical traffic
            that was actually served.
          </p>
          <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">
            Decisions are simulated only — no requests are blocked, no responses change.
            You see exactly which decisions would flip if the draft went live, broken
            down by route, identity, and region. Use it before any rule change.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-4">
            {[
              ["Reproducible", "Every replay snapshots the input window — re-run anytime"],
              ["FP detection", "Cross-checks identity reputation and 30-day baselines"],
              ["Edge-accurate", "Same engine that runs production · same evaluation order"],
            ].map(([h, body]) => (
              <div key={h}>
                <div className="font-mono text-[10px] uppercase tracking-wider text-cyan">{h}</div>
                <div className="mt-1.5 text-[12px] leading-relaxed text-fg-muted">{body}</div>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-xl border border-line bg-surface px-6 py-6">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Recent replays</div>
          <ul className="space-y-3 text-[12px]">
            {[
              { id: "rep_8nR2T", who: "chronark", at: "3m", dec: "847" },
              { id: "rep_7zJmR", who: "chronark", at: "1h", dec: "1,284" },
              { id: "rep_3xQv9", who: "perkinsjr", at: "yesterday", dec: "418" },
              { id: "rep_5xVnP", who: "ogzhanolguncu", at: "2d", dec: "82" },
            ].map((r) => (
              <li key={r.id} className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-fg-dim">{r.id}</span>
                <span className="text-fg-muted">{r.who}</span>
                <span className="ml-auto mono-num font-mono text-amber">{r.dec}</span>
                <span className="font-mono text-[11px] text-fg-dim">{r.at}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-line pt-4">
            <Link to="/v2/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">audit log →</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
