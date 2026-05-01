import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/replay")({
  component: ReplayPage,
});

function ReplayPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <ConfigRow />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <RuleEditor />
        <ResultsColumn />
      </div>
      <FalsePositiveReview />
      <PromoteRow />
      <Helper />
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
          <Link to="/app/gateway">Gateway</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Replay</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Replay</h1>
          <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">draft state</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Test draft rules against historical traffic</span>
          <span className="text-fg-dim">·</span>
          <span>safe rollouts</span>
          <span className="text-fg-dim">·</span>
          <span>last replay <span className="font-mono text-fg">3 minutes ago</span></span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↻ Re-run</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export changes</button>
        <Link to="/app/gateway" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">← Back to Gateway</Link>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k: Array<{
    lbl: string;
    v: string;
    unit?: string;
    delta: string;
    color?: "red" | "amber" | "green" | "cyan";
    spark: string;
  }> = [
    { lbl: "Replay window", v: "24", unit: "h", delta: "yesterday 12:00 → 24:00", spark: "M0,17 L20,16 L40,16 L60,17 L80,16" },
    { lbl: "Events replayed", v: "1.42", unit: "M", delta: "100% sample rate", spark: "M0,21 L20,18 L40,15 L60,12 L80,9" },
    { lbl: "Decision changes", v: "847", delta: "0.06% of traffic", color: "amber", spark: "M0,18 L20,17 L40,15 L60,12 L80,8" },
    { lbl: "False positives", v: "3", delta: "high-confidence flags", color: "red", spark: "M0,18 L20,18 L40,17 L60,16 L80,14" },
    { lbl: "p99 sim. latency", v: "+1.2", unit: "ms", delta: "mean +0.3ms · acceptable", color: "green", spark: "M0,17 L20,16 L40,15 L60,15 L80,14" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
            x.color === "red" ? "text-red" :
            x.color === "amber" ? "text-amber" :
            x.color === "green" ? "text-green" :
            x.color === "cyan" ? "text-cyan" : "text-fg"
          }`}>
            {x.v}{x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${
            x.color === "red" ? "text-red" :
            x.color === "amber" ? "text-amber" :
            x.color === "green" ? "text-green" : "text-fg-muted"
          }`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "red" ? "var(--color-red)" :
                x.color === "amber" ? "var(--color-amber)" :
                x.color === "green" ? "var(--color-green)" :
                x.color === "cyan" ? "var(--color-cyan)" : "var(--color-fg-dim)"
              }
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   CONFIG ROW · time-range scrubber + filters + sample rate
   ========================================================================= */

function ConfigRow() {
  // 7-day timeline density. Each entry = one hour; we will collapse into 84 bars (12/day for clarity).
  const density = [
    // 7 days · 12 buckets each. amplitude grows toward "now"
    8, 9, 11, 14, 18, 22, 16, 12, 10, 9, 8, 7,
    9, 12, 14, 19, 22, 24, 19, 14, 11, 10, 9, 8,
    9, 11, 14, 18, 22, 26, 20, 15, 12, 10, 9, 8,
    10, 12, 15, 19, 22, 27, 21, 16, 12, 10, 9, 8,
    10, 13, 16, 20, 23, 28, 22, 17, 13, 11, 9, 8,
    10, 14, 17, 21, 24, 29, 24, 18, 13, 11, 10, 9,
    11, 14, 18, 22, 26, 30, 25, 20, 14, 12, 10, 9,
  ];
  // selected range = yesterday 12:00 → 24:00 → indices 60..71 (last 12 of day 6)
  const start = 60;
  const end = 72;

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Replay configuration</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Pick a window of past traffic, then run the draft rule against it
          </div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-fg-muted">
          <span>window: <strong className="text-fg">12h</strong></span>
          <span>·</span>
          <span>events: <strong className="text-fg">1.42M</strong></span>
          <span>·</span>
          <span>est. duration: <strong className="text-fg">~14s</strong></span>
        </div>
      </div>

      {/* TIME RANGE SCRUBBER */}
      <div className="border-b border-line px-5 py-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>time range · 7-day traffic density</span>
          <span className="text-fg-dim">selected: <span className="text-fg">yesterday 12:00 → 24:00 UTC</span></span>
        </div>

        {/* density bars + selection overlay */}
        <div className="relative h-[68px] rounded-md border border-line bg-surface-2/60 px-3 pt-3 pb-2">
          <div className="flex h-[44px] items-end gap-[2px]">
            {density.map((h, i) => {
              const inRange = i >= start && i < end;
              return (
                <span
                  key={i}
                  className={`flex-1 rounded-[1px] ${
                    inRange ? "bg-cyan/70" : "bg-fg-dim/60"
                  }`}
                  style={{ height: `${(h / 30) * 100}%`, minHeight: "2px" }}
                />
              );
            })}
          </div>
          {/* selection brackets */}
          <div
            className="pointer-events-none absolute inset-y-1 rounded-md border border-cyan/60 bg-cyan/[0.05]"
            style={{
              left: `calc(${(start / density.length) * 100}% + 12px)`,
              right: `calc(${((density.length - end) / density.length) * 100}% + 12px)`,
            }}
          >
            <span className="absolute -top-1.5 -left-[1px] h-[10px] w-[2px] rounded-sm bg-cyan" />
            <span className="absolute -bottom-1.5 -left-[1px] h-[10px] w-[2px] rounded-sm bg-cyan" />
            <span className="absolute -top-1.5 -right-[1px] h-[10px] w-[2px] rounded-sm bg-cyan" />
            <span className="absolute -bottom-1.5 -right-[1px] h-[10px] w-[2px] rounded-sm bg-cyan" />
          </div>
          {/* day axis */}
          <div className="mt-2 grid grid-cols-7 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
            {["−6d", "−5d", "−4d", "−3d", "−2d", "yesterday", "today"].map((d) => (
              <span key={d} className="text-center first:text-left last:text-right">{d}</span>
            ))}
          </div>
        </div>
      </div>

      {/* FILTERS + SAMPLE + RUN */}
      <div className="grid grid-cols-1 gap-4 px-5 py-4 lg:grid-cols-[1fr_auto_auto]">
        <div>
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">filter traffic</div>
          <div className="flex flex-wrap items-center gap-2">
            {[
              ["All traffic", true, "1.42M"],
              ["Authenticated only", false, "1.18M"],
              ["Production", false, "1.12M"],
              ["Specific identity", false, "—"],
            ].map(([l, active, sub]) => (
              <button
                key={l as string}
                className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1 font-mono text-[11px] ${
                  active
                    ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
                    : "border-line-strong bg-surface text-fg-muted hover:text-fg hover:bg-surface-2"
                }`}
              >
                {l}
                <span className={`text-[10px] ${active ? "text-cyan/70" : "text-fg-dim"}`}>{sub as string}</span>
              </button>
            ))}
            <span className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted">
              <span className="text-fg-dim">identity</span>
              <span className="text-fg">fireworks-ai</span>
              <span className="text-fg-dim">·</span>
              <span className="text-fg-dim">+ pick</span>
            </span>
          </div>
        </div>

        <div>
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">sample rate</div>
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[11px]">
            {[
              ["1%", false, "14k"],
              ["10%", false, "142k"],
              ["100%", true, "1.42M"],
            ].map(([l, active, sub]) => (
              <button
                key={l as string}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 ${
                  active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
                }`}
              >
                {l}
                <span className={`text-[10px] ${active ? "text-fg-dim" : "text-fg-dim"}`}>{sub as string}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-end">
          <button className="inline-flex h-[36px] items-center gap-2 rounded-md border border-cyan/50 bg-cyan/[0.08] px-4 text-[13px] font-semibold text-cyan hover:bg-cyan/15">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.75A.75.75 0 0 1 4.75 2h.5a.75.75 0 0 1 .75.75v10.5A.75.75 0 0 1 5.25 14h-.5a.75.75 0 0 1-.75-.75V2.75ZM7.06 2.296a.75.75 0 0 1 .75 0l5.5 3.25a.75.75 0 0 1 0 1.302l-5.5 3.25A.75.75 0 0 1 6.69 9.5V2.75a.75.75 0 0 1 .375-.65" /></svg>
            Run replay
            <span className="ml-1 rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px]">⌘↵</span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LEFT · RULE EDITOR + DIFF + ACTION
   ========================================================================= */

function RuleEditor() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="min-w-0">
          <h3 className="text-[13px] font-medium">Draft rule · wf_03kx (next)</h3>
          <div className="mt-0.5 flex items-center gap-2 text-[11px] text-fg-muted">
            <span>Edited <span className="text-fg">2m ago</span> by chronark</span>
            <span className="text-fg-dim">·</span>
            <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[10px] text-green">syntax OK</span>
            <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px font-mono text-[10px] text-cyan">draft</span>
          </div>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <button className="rounded border border-line-strong bg-surface px-2 py-1 text-[10px] text-fg-muted hover:text-fg">format</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 text-[10px] text-fg-muted hover:text-fg">validate</button>
        </div>
      </div>

      {/* TABS */}
      <div className="flex items-center gap-1 border-b border-line bg-surface-2/40 px-3 py-2 font-mono text-[10px]">
        {[
          ["Expression", true],
          ["Visual builder", false],
          ["Examples", false],
        ].map(([l, active]) => (
          <button
            key={l as string}
            className={`rounded px-2 py-1 ${active ? "bg-surface text-fg border border-line-strong" : "text-fg-muted hover:text-fg"}`}
          >
            {l}
          </button>
        ))}
        <span className="ml-auto text-[10px] text-fg-dim">workflow expression v2 · edge-evaluated</span>
      </div>

      {/* EXPRESSION EDITOR */}
      <div className="bg-surface-2/40 px-4 py-4 font-mono text-[12px] leading-[1.7]">
        <div className="grid grid-cols-[28px_1fr] gap-3">
          <div className="select-none text-right text-[10px] text-fg-dim">
            {[1, 2, 3, 4, 5].map((n) => <div key={n}>{n}</div>)}
          </div>
          <div>
            <div>
              <span className="text-cyan">match</span>
              <span className="text-fg-dim">.</span>
              <span className="text-fg">path</span>
              {" "}
              <span className="text-fg-muted">~</span>
              {" "}
              <span className="text-green">/^\/v1\/keys/</span>
            </div>
            <div>
              <span className="text-purple">AND</span>
              {" "}
              <span className="text-cyan">geo</span>
              <span className="text-fg-dim">.</span>
              <span className="text-fg">country</span>
              {" "}
              <span className="text-purple">IN</span>
              {" "}
              <span className="text-fg-muted">[</span>
              <span className="text-green">'XX'</span>
              <span className="text-fg-muted">,</span>
              {" "}
              <span className="text-green">'YY'</span>
              <span className="text-fg-muted">]</span>
            </div>
            <div>
              <span className="text-purple">AND</span>
              {" "}
              <span className="text-cyan">request</span>
              <span className="text-fg-dim">.</span>
              <span className="text-fg">rate</span>
              {" "}
              <span className="text-fg-muted">{">"}</span>
              {" "}
              <span className="text-amber">200</span>
              <span className="text-fg-dim">/min</span>
              <span className="ml-3 inline-flex items-center gap-1 rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px text-[9px] uppercase tracking-wider text-cyan">added</span>
            </div>
            <div>
              <span className="text-purple">AND</span>
              {" "}
              <span className="text-cyan">ua</span>
              <span className="text-fg-dim">.</span>
              <span className="text-fg">is_known_browser</span>
              {" "}
              <span className="text-fg-muted">=</span>
              {" "}
              <span className="text-amber">false</span>
            </div>
            <div className="text-fg-dim">
              <span># 4 conditions · estimated edge cost · 0.4ms p99</span>
            </div>
          </div>
        </div>
      </div>

      {/* DIFF VIEW */}
      <div className="border-t border-line">
        <div className="flex items-center justify-between border-b border-line bg-surface-2/60 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>diff · production wf_03kx → draft</span>
          <span className="text-fg-dim normal-case tracking-normal">+2 added · −1 removed · 1 unchanged</span>
        </div>
        <div className="font-mono text-[12px] leading-[1.7]">
          <DiffLine kind="ctx"  text="match.path ~ /^\/v1\/keys/" />
          <DiffLine kind="del"  text="rate(source.ip) > 100/min" />
          <DiffLine kind="add"  text="geo.country IN ['XX', 'YY']" />
          <DiffLine kind="add"  text="request.rate > 200/min" />
          <DiffLine kind="ctx"  text="ua.is_known_browser = false" />
        </div>
      </div>

      {/* ACTION SELECTOR */}
      <div className="border-t border-line px-5 py-4">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">action when matched</div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { v: "block", label: "Block", sub: "respond 429 / 403", tone: "red" as const, active: true },
            { v: "challenge", label: "Challenge", sub: "BotID interstitial", tone: "amber" as const },
            { v: "ratelimit", label: "Ratelimit", sub: "10/min · per ip", tone: "amber" as const },
          ].map((a) => (
            <button
              key={a.v}
              className={`rounded-md border px-3 py-2.5 text-left ${
                a.active
                  ? a.tone === "red"
                    ? "border-red/40 bg-red/[0.06]"
                    : "border-amber/40 bg-amber/[0.06]"
                  : "border-line-strong bg-surface hover:bg-surface-2"
              }`}
            >
              <div className={`flex items-center gap-2 text-[12px] font-medium ${
                a.active
                  ? a.tone === "red"
                    ? "text-red"
                    : "text-amber"
                  : "text-fg"
              }`}>
                <span className={`size-1.5 rounded-full ${
                  a.tone === "red" ? "bg-red" : "bg-amber"
                } ${a.active ? "" : "opacity-40"}`} />
                {a.label}
              </div>
              <div className="mt-0.5 text-[10px] text-fg-muted font-mono">{a.sub}</div>
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-fg-muted">
          <span>response body:</span>
          <code className="rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg">{`{ error: 'rate_exceeded', rule: 'wf_03kx' }`}</code>
        </div>
      </div>
    </div>
  );
}

function DiffLine({ kind, text }: { kind: "add" | "del" | "ctx"; text: string }) {
  if (kind === "add") {
    return (
      <div className="flex items-center gap-3 border-l-2 border-green bg-green/[0.04] px-4 py-1">
        <span className="w-3 select-none text-green">+</span>
        <span className="text-fg">{text}</span>
      </div>
    );
  }
  if (kind === "del") {
    return (
      <div className="flex items-center gap-3 border-l-2 border-red bg-red/[0.04] px-4 py-1">
        <span className="w-3 select-none text-red">−</span>
        <span className="text-fg-muted line-through">{text}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3 border-l-2 border-transparent px-4 py-1">
      <span className="w-3 select-none text-fg-dim"> </span>
      <span className="text-fg-muted">{text}</span>
    </div>
  );
}

/* =========================================================================
   RIGHT · DECISION SUMMARY + SAMPLE DECISIONS + LATENCY + REGION
   ========================================================================= */

function ResultsColumn() {
  return (
    <div className="flex flex-col gap-4">
      <DecisionSummary />
      <SampleDecisions />
      <LatencyImpact />
      <RegionDistribution />
    </div>
  );
}

function DecisionSummary() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Replay summary</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            <span className="font-mono text-fg">1,418,294</span> events evaluated against draft · simulated only · no traffic was actually blocked
          </div>
        </div>
        <span className="rounded-full border border-cyan/30 bg-cyan/[0.05] px-2 py-px font-mono text-[10px] text-cyan">simulation</span>
      </div>

      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
        <SumTile lbl="decisions changed" v="847" tone="amber" sub="0.06% of traffic" />
        <SumTile lbl="newly blocked" v="312" tone="red" sub="vs production rule" />
        <SumTile lbl="newly allowed" v="535" tone="green" sub="loosened by draft" />
        <SumTile lbl="false positives" v="3" tone="red" sub="high-confidence" />
      </div>

      <div className="border-t border-line px-5 py-4">
        <div className="mb-2 flex items-center gap-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">change distribution</div>
          <span className="text-[10px] text-fg-dim">847 of 1.42M decisions</span>
        </div>
        {/* horizontal stacked bar */}
        <div className="mb-2 flex h-2 overflow-hidden rounded-full bg-surface-2">
          <span style={{ width: "37%" }} className="bg-red" />
          <span style={{ width: "63%" }} className="bg-green" />
        </div>
        <div className="grid grid-cols-2 gap-3 font-mono text-[10px]">
          <div>
            <span className="inline-flex items-center gap-1.5 text-red">
              <span className="size-1.5 rounded-sm bg-red" /> newly-blocked
            </span>
            <div className="mt-0.5 mono-num text-[12px] text-red">312<span className="ml-1 text-[10px] text-fg-muted">36.8%</span></div>
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 text-green">
              <span className="size-1.5 rounded-sm bg-green" /> newly-allowed
            </span>
            <div className="mt-0.5 mono-num text-[12px] text-green">535<span className="ml-1 text-[10px] text-fg-muted">63.2%</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SumTile({ lbl, v, tone, sub }: { lbl: string; v: string; tone: "red" | "amber" | "green" | "fg"; sub: string }) {
  const cls =
    tone === "red" ? "text-red" :
    tone === "amber" ? "text-amber" :
    tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="bg-surface px-4 py-3.5">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className={`mono-num mt-1 text-[22px] font-semibold tracking-tighter ${cls}`}>{v}</div>
      <div className="mt-0.5 text-[10px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* sample changed decisions table */

const CHANGED: Array<{
  ts: string;
  ip: string;
  route: string;
  identity: string;
  orig: "allow" | "challenge" | "block" | "ratelimit";
  next: "allow" | "challenge" | "block" | "ratelimit";
  sev: "high" | "med" | "low";
  fp?: boolean;
  reason: string;
}> = [
  { ts: "yest 23:48:12", ip: "147.182.231.4", route: "POST /v1/keys.verify", identity: "—",          orig: "allow",     next: "block",     sev: "high", reason: "burst · 412 req/min from sanctioned ASN" },
  { ts: "yest 23:42:08", ip: "147.182.231.7", route: "POST /v1/keys.verify", identity: "—",          orig: "allow",     next: "block",     sev: "high", reason: "burst · 318 req/min" },
  { ts: "yest 23:38:44", ip: "73.42.18.221",  route: "POST /v1/keys.verify", identity: "fireworks-ai",  orig: "challenge", next: "allow",     sev: "low",  reason: "enterprise plan · 0% prior block · false positive removed" },
  { ts: "yest 23:31:02", ip: "203.0.113.42",  route: "POST /v1/keys.verify", identity: "midday",        orig: "ratelimit", next: "block",     sev: "high", reason: "fail rate 88% · auth brute on single key" },
  { ts: "yest 23:24:18", ip: "82.18.114.9",   route: "GET /v1/api.list",       identity: "cal.com",       orig: "challenge", next: "allow",     sev: "low",  reason: "verified ua · enterprise · false positive removed" },
  { ts: "yest 22:58:41", ip: "84.21.18.99",   route: "POST /v1/keys.verify", identity: "—",             orig: "challenge", next: "block",     sev: "med",  reason: "ua=empty + sanctioned region" },
  { ts: "yest 22:42:11", ip: "117.220.18.42", route: "POST /v1/keys.verify", identity: "fireworks-ai",  orig: "block",     next: "allow",     sev: "low",  fp: true, reason: "412k req/24h with 0% prior blocks · enterprise plan" },
  { ts: "yest 22:14:08", ip: "194.32.99.41",  route: "POST /v1/keys.verify", identity: "—",             orig: "allow",     next: "block",     sev: "high", reason: "sqli probe pattern + sanctioned region" },
  { ts: "yest 21:48:32", ip: "8.8.4.4",        route: "POST /v1/keys.verify", identity: "—",             orig: "allow",     next: "challenge", sev: "med",  reason: "x-forwarded-for=10.* · suspicious header" },
  { ts: "yest 21:12:09", ip: "62.149.18.4",    route: "GET /v1/api.list",       identity: "papermark",     orig: "block",     next: "allow",     sev: "low",  fp: true, reason: "verified workspace key · false positive" },
  { ts: "yest 20:22:18", ip: "172.105.88.12", route: "GET /v1/keys/..",        identity: "—",             orig: "block",     next: "block",     sev: "high", reason: "path traversal · unchanged · sanity check" },
  { ts: "yest 19:48:14", ip: "189.4.18.221",  route: "POST /v1/keys.verify", identity: "formbricks",    orig: "ratelimit", next: "allow",     sev: "low",  fp: true, reason: "mid-burst on legitimate cron job · false positive" },
];

function SampleDecisions() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Sample changed decisions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            12 of 847 · stratified sample · click row to inspect full request
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
          {[["all", true], ["block→allow", false], ["allow→block", false]].map(([l, a]) => (
            <a key={l as string} href="#" className={`rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{l}</a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-[120px_130px_150px_120px_140px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>source ip</span>
        <span>route</span>
        <span>identity</span>
        <span>action change</span>
        <span className="text-right">sev</span>
      </div>
      {CHANGED.map((r, i) => {
        // tone:
        // newly-blocked-correctly -> red row tint
        // newly-blocked-borderline -> amber tint
        // newly-allowed -> green tint
        const newlyAllowed = r.orig !== "allow" && r.next === "allow";
        const newlyBlocked = r.orig === "allow" && r.next === "block";
        const tint = newlyAllowed
          ? "bg-green/[0.025] hover:bg-green/[0.05]"
          : newlyBlocked && r.sev === "high"
          ? "bg-red/[0.025] hover:bg-red/[0.05]"
          : "bg-amber/[0.02] hover:bg-amber/[0.05]";
        const arrowCls = newlyAllowed
          ? "text-green"
          : newlyBlocked && r.sev === "high"
          ? "text-red"
          : "text-amber";
        return (
          <div key={i} className={`border-t border-line ${tint}`}>
            <div className="grid grid-cols-[120px_130px_150px_120px_140px_60px] items-center gap-3 px-4 py-2 font-mono text-[11px]">
              <span className="text-fg-dim mono-num">{r.ts}</span>
              <span className="truncate text-fg">{r.ip}</span>
              <span className="truncate text-fg-muted">{r.route}</span>
              <span className="truncate text-fg-muted">{r.identity === "—" ? <span className="text-fg-dim">anonymous</span> : r.identity}</span>
              <span className="flex items-center gap-1.5">
                <span className={`text-[10px] ${actionCls(r.orig)}`}>{r.orig}</span>
                <span className={`${arrowCls}`}>→</span>
                <span className={`text-[10px] font-semibold ${actionCls(r.next)}`}>{r.next}</span>
              </span>
              <span className={`text-right text-[10px] uppercase tracking-wider ${
                r.sev === "high" ? "text-red" : r.sev === "med" ? "text-amber" : "text-fg-muted"
              }`}>
                {r.fp && <span className="mr-1 rounded border border-amber/30 bg-amber/[0.06] px-1 py-px text-[8px] text-amber">FP</span>}
                {r.sev}
              </span>
            </div>
            <div className="px-4 pb-2 pl-[136px] font-mono text-[10px] text-fg-dim">└ {r.reason}</div>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>showing 12 of <strong className="text-fg mono-num">847</strong> changed decisions</span>
        <a href="#" className="text-fg-muted hover:text-fg">load all 847 →</a>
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

/* latency impact */

function LatencyImpact() {
  // synthetic histogram of rule-eval delta in ms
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
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Latency impact</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Distribution of rule evaluation time · added by draft</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-fg-muted">
          <span>mean <strong className="text-green mono-num">+0.3ms</strong></span>
          <span>·</span>
          <span>p99 <strong className="text-green mono-num">+1.2ms</strong></span>
          <span>·</span>
          <span>budget <strong className="text-fg">5ms</strong></span>
        </div>
      </div>
      <div className="px-5 py-4">
        <div className="flex h-[88px] items-end gap-[3px]">
          {buckets.map((b, i) => {
            const isMean = b.sub === "mean";
            const isP99 = b.sub === "p99";
            return (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <span
                  className={`w-full rounded-[1px] ${isP99 ? "bg-amber" : isMean ? "bg-green" : "bg-fg-muted/70"}`}
                  style={{ height: `${(b.h / max) * 100}%`, minHeight: "2px" }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex gap-[3px] font-mono text-[9px] uppercase tracking-wider text-fg-dim">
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

/* region distribution of changed decisions */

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
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Region distribution</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Where the 847 changes occur</div>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">6 regions</span>
      </div>
      <div className="px-5 py-4">
        {regions.map((r) => (
          <div key={r.id} className="grid grid-cols-[80px_1fr_60px] items-center gap-3 py-1.5 text-xs">
            <span className="font-mono text-[11px] text-fg-muted uppercase">
              {r.id}
              {r.warn && <span className="ml-1 size-1 inline-block rounded-full bg-amber" />}
            </span>
            <div className="flex h-2 overflow-hidden rounded-full bg-surface-2" title={`${r.changed} changed`}>
              <span className="bg-red" style={{ width: `${(r.blocked / r.changed) * r.share}%` }} />
              <span className="bg-green" style={{ width: `${(r.allowed / r.changed) * r.share}%` }} />
            </div>
            <span className="mono-num text-right font-mono text-[11px] text-fg">{r.changed}</span>
          </div>
        ))}
        <div className="mt-2 flex items-center gap-3 border-t border-line pt-2 font-mono text-[10px] text-fg-muted">
          <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-red" />newly-blocked</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-green" />newly-allowed</span>
          <span className="ml-auto text-fg-dim">cdg1 · false-positive rate slightly elevated</span>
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
    "ua": "node-fetch/3.3.2",
    "body": { "key": "k_2pLwSm9aQ4nM*****" }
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
    <section className="mb-4 overflow-hidden rounded-xl border border-amber/30 bg-gradient-to-b from-amber/[0.03] to-surface">
      <div className="flex items-center justify-between border-b border-amber/20 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="grid size-7 place-items-center rounded-md border border-amber/30 bg-amber/[0.08]">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" className="text-amber"><path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767ZM8 5c.535 0 .954.462.9.995l-.35 3.507a.553.553 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5Zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" /></svg>
          </span>
          <div>
            <h3 className="text-[13px] font-medium text-amber">False-positive review · 3 candidates</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">Likely legitimate traffic the draft would block · review before promoting</div>
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded border border-amber/30 bg-amber/[0.06] px-2 py-px text-amber">3 flagged</span>
          <span className="text-fg-dim">·</span>
          <span className="text-fg-muted">model confidence ≥ 0.84</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        {FALSE_POSITIVES.map((fp) => (
          <FalsePositiveCard key={fp.id} fp={fp} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-amber/20 bg-amber/[0.03] px-5 py-2.5 text-[11px] text-fg-muted">
        <span>
          Reviewed signals roll into the draft as exclusions · <a href="#" className="text-fg-muted hover:text-fg">tune detector →</a>
        </span>
        <a href="#" className="text-amber hover:underline">Approve all 3 as exclusions →</a>
      </div>
    </section>
  );
}

function FalsePositiveCard({ fp }: { fp: typeof FALSE_POSITIVES[number] }) {
  return (
    <div className="flex flex-col gap-2.5 bg-surface px-4 py-4">
      <div className="flex items-center gap-2">
        <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[10px] text-amber">{fp.id}</span>
        <span className="font-mono text-[11px] text-fg">{fp.identity}</span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">{fp.region}</span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-fg-muted">
        <span>{fp.route}</span>
        <span className="text-fg-dim">·</span>
        <span>{fp.ip}</span>
      </div>
      <pre className="max-h-[200px] overflow-y-auto rounded-md border border-line bg-surface-2/50 px-3 py-2.5 font-mono text-[10.5px] leading-[1.6] text-fg-muted">
{fp.payload}
      </pre>
      <div className="rounded-md border border-line bg-surface-2/30 px-3 py-2 text-[11px] text-fg-muted">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">reason</span>
        <div className="mt-0.5">{fp.reason}</div>
      </div>
      <div className="mt-1 flex items-center gap-2">
        <button className="inline-flex items-center gap-1 rounded-md border border-green/30 bg-green/[0.05] px-2.5 py-1 font-mono text-[11px] text-green hover:bg-green/15">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M0 7.75A1.75 1.75 0 0 1 1.75 6h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v6.5c0 .138.112.25.25.25h1.5a.75.75 0 0 1 0 1.5h-1.5A1.75 1.75 0 0 1 0 14.25v-6.5ZM5.5 8a.75.75 0 0 1 .75-.75h2.25V2.5a2.5 2.5 0 0 1 5 0v.75h.5A1.75 1.75 0 0 1 15.75 5v8.5A1.75 1.75 0 0 1 14 15.25H6.25a.75.75 0 0 1-.75-.75V8Z" /></svg>
          legit
        </button>
        <button className="inline-flex items-center gap-1 rounded-md border border-red/30 bg-red/[0.05] px-2.5 py-1 font-mono text-[11px] text-red hover:bg-red/15">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M16 8.25A1.75 1.75 0 0 1 14.25 10h-1.5a.75.75 0 0 1 0-1.5h1.5a.25.25 0 0 0 .25-.25v-6.5a.25.25 0 0 0-.25-.25h-1.5a.75.75 0 0 1 0-1.5h1.5C15.216 0 16 .784 16 1.75v6.5ZM10.5 8a.75.75 0 0 1-.75.75H7.5v4.75a2.5 2.5 0 0 1-5 0v-.75h-.5A1.75 1.75 0 0 1 .25 11v-8.5C.25 1.534 1.034.75 2 .75h7.75a.75.75 0 0 1 .75.75V8Z" /></svg>
          actually bad
        </button>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">2 of 3 reviewers needed</span>
      </div>
    </div>
  );
}

/* =========================================================================
   PROMOTE ROW
   ========================================================================= */

function PromoteRow() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Promote draft</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Replays are reproducible · last replay snapshot <span className="font-mono text-fg">snap_8nR2T</span>
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
          <span><strong className="text-fg mono-num">847</strong> decisions will change starting now</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        <PromoteOption
          tone="muted"
          icon="save"
          title="Save as draft"
          sub="No traffic affected · keeps current production rule"
          confirm="Saves to wf_03kx@draft · revertable any time"
        />
        <PromoteOption
          tone="cyan"
          icon="shadow"
          title="Promote to shadow mode"
          sub="Evaluate alongside production · log decisions but do not enforce"
          confirm="Shadow mode for 48h then auto-rollout · zero customer impact"
        />
        <PromoteOption
          tone="primary"
          icon="ship"
          title="Promote to production"
          sub="Replaces wf_03kx · 847 decisions will change starting now"
          confirm="Requires 2nd reviewer · audit log entry created"
          primary
        />
      </div>
    </section>
  );
}

function PromoteOption({
  tone,
  icon,
  title,
  sub,
  confirm,
  primary,
}: {
  tone: "muted" | "cyan" | "primary";
  icon: "save" | "shadow" | "ship";
  title: string;
  sub: string;
  confirm: string;
  primary?: boolean;
}) {
  return (
    <div className={`relative bg-surface px-5 py-4 ${primary ? "bg-gradient-to-b from-cyan/[0.04] to-surface" : ""}`}>
      <div className="flex items-start gap-3">
        <span className={`grid size-7 shrink-0 place-items-center rounded-md border ${
          tone === "primary" ? "border-cyan/40 bg-cyan/[0.08] text-cyan" :
          tone === "cyan" ? "border-cyan/30 bg-cyan/[0.05] text-cyan" :
          "border-line-strong bg-surface-2 text-fg-muted"
        }`}>
          {icon === "save" && <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914A1.75 1.75 0 0 1 15 4.664v9.586A1.75 1.75 0 0 1 13.25 16H2.75A1.75 1.75 0 0 1 1 14.25Zm5 11h6V14H7Zm-1.5-1.25v3.5h9V4.664a.25.25 0 0 0-.073-.176L11.512 1.573a.25.25 0 0 0-.072-.05V4a.75.75 0 0 1-.75.75H4.75A.75.75 0 0 1 4 4V1.5h-.25a.25.25 0 0 0-.25.25v9.75Z" /></svg>}
          {icon === "shadow" && <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2c1.981 0 3.671.992 4.933 2.078 1.27 1.091 2.187 2.345 2.637 3.023a1.62 1.62 0 0 1 0 1.798c-.45.678-1.367 1.932-2.637 3.023C11.67 13.008 9.98 14 8 14c-1.981 0-3.671-.992-4.933-2.078C1.797 10.83.88 9.576.43 8.898a1.62 1.62 0 0 1 0-1.798c.45-.677 1.367-1.932 2.637-3.022C4.33 2.992 6.02 2 8 2ZM1.679 7.932a.12.12 0 0 0 0 .136c.422.635 1.27 1.787 2.418 2.78C5.279 11.838 6.6 12.5 8 12.5c1.4 0 2.721-.66 3.903-1.65 1.147-.99 1.997-2.143 2.418-2.78a.12.12 0 0 0 0-.136c-.422-.637-1.27-1.789-2.418-2.78C10.721 4.16 9.4 3.5 8 3.5c-1.4 0-2.721.66-3.903 1.65-1.147.99-1.997 2.142-2.418 2.78ZM8 10a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 10Z" /></svg>}
          {icon === "ship" && <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.756Z" /></svg>}
        </span>
        <div className="min-w-0 flex-1">
          <div className={`text-[13px] font-medium ${primary ? "text-cyan" : "text-fg"}`}>{title}</div>
          <div className="mt-0.5 text-[11px] text-fg-muted">{sub}</div>
        </div>
      </div>
      <div className="mt-3 rounded-md border border-line bg-surface-2/40 px-3 py-2 font-mono text-[10px] text-fg-dim">
        <span className="text-fg-muted">on confirm:</span> {confirm}
      </div>
      <button className={`mt-3 w-full rounded-md border px-3 py-1.5 text-[12px] font-semibold ${
        tone === "primary"
          ? "border-cyan/50 bg-cyan/[0.08] text-cyan hover:bg-cyan/15"
          : tone === "cyan"
          ? "border-cyan/30 bg-cyan/[0.04] text-cyan hover:bg-cyan/10"
          : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
      }`}>
        {tone === "primary" ? "Promote to production →" : tone === "cyan" ? "Promote to shadow →" : "Save draft"}
      </button>
    </div>
  );
}

/* =========================================================================
   HELPER (right-side mini explainer)
   ========================================================================= */

function Helper() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">
        <div className="px-5 py-4">
          <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" className="text-cyan"><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8.706-1.708-.279.085-.184.052a3.07 3.07 0 0 0-.234.075.39.39 0 0 0-.16.121.31.31 0 0 0-.062.185c0 .135.057.255.156.343.1.087.235.135.382.135.245 0 .456-.137.586-.385a.75.75 0 0 1 1.343.671c-.288.55-.85.964-1.515 1.106v.067a.75.75 0 0 1-1.5 0V8.7a.75.75 0 0 1 .615-.738c.43-.07.68-.297.68-.51 0-.16-.07-.292-.252-.379-.197-.094-.526-.123-.97-.001a.75.75 0 1 1-.4-1.444c.706-.196 1.502-.19 2.111.099.628.298 1.011.846 1.011 1.495 0 .823-.595 1.42-1.328 1.629a.74.74 0 0 1-.293.052Z" /></svg>
            <span>What is replay?</span>
          </div>
          <div className="text-[12px] leading-relaxed text-fg-muted">
            Replay re-evaluates a draft firewall rule against historical traffic that was actually served. Decisions are simulated only — no requests are blocked, no responses change. You see exactly which decisions would flip if the draft went live, broken down by route, identity, and region. Use it before any rule change.
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[
              ["Reproducible", "Every replay snapshots the input window — re-run anytime"],
              ["FP detection", "Cross-check against identity reputation + 30-day baselines"],
              ["Edge-accurate", "Same engine that runs in production · same evaluation order"],
            ].map(([h, body]) => (
              <div key={h} className="rounded-md border border-line bg-surface-2/40 px-3 py-2.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-cyan">{h}</div>
                <div className="mt-0.5 text-[11px] text-fg-muted">{body}</div>
              </div>
            ))}
          </div>
        </div>
        <aside className="border-t border-line bg-surface-2/30 px-5 py-4 lg:border-l lg:border-t-0">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">recent replays</div>
          <ul className="space-y-1.5 text-[11px]">
            {[
              { id: "rep_8nR2T", who: "chronark", at: "3m", dec: "847" },
              { id: "rep_7zJmR", who: "chronark", at: "1h", dec: "1,284" },
              { id: "rep_3xQv9", who: "perkinsjr", at: "yesterday", dec: "418" },
              { id: "rep_5xVnP", who: "ogzhanolguncu", at: "2d", dec: "82" },
            ].map((r) => (
              <li key={r.id} className="flex items-center gap-2 border-b border-line pb-1.5 last:border-b-0 last:pb-0">
                <span className="font-mono text-[10px] text-fg-dim">{r.id}</span>
                <span className="text-fg-muted">{r.who}</span>
                <span className="ml-auto mono-num text-amber">{r.dec}</span>
                <span className="font-mono text-[10px] text-fg-dim">{r.at}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-fg-muted">
            <span>workspace · chronark</span>
            <Link to="/app/audit" className="hover:text-fg">audit log →</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
