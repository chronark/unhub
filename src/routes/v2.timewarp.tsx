import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/timewarp")({
  component: TimewarpPage,
});

function TimewarpPage() {
  return (
    <div className="space-y-12">
      <Header />
      <Lede />
      <Scrubber />
      <Snapshot />
      <Narrative />
      <CompareToNow />
      <ReplayBar />
      <Footer />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="pt-2">
      <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/audit" className="hover:text-fg">Audit</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Time warp</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            Active · viewing past
          </div>
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-tighter">Time warp</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            You are viewing your workspace exactly as it looked 2 days, 14 hours ago — moments before incident{" "}
            <span className="text-fg">inc_8nR2</span>.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Share warp link
          </button>
          <button className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Export snapshot
          </button>
          <Link
            to="/v2"
            className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-2 text-[13px] font-medium text-cyan hover:bg-cyan/10"
          >
            Exit time warp
          </Link>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   LEDE — single most important insight
   ========================================================================= */

function Lede() {
  return (
    <section>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Snapshot</div>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div>
          <div className="font-mono text-[13px] text-cyan">Apr 28 · 14:32:08 UTC</div>
          <div className="mt-2 text-[28px] font-semibold leading-tight tracking-tight">v2.0.119</div>
          <div className="mt-1 text-[13px] text-fg-muted">was production · auth-api · 27 minutes old</div>
        </div>
        <div>
          <div className="font-mono text-[13px] text-fg-muted">Reqs / sec</div>
          <div className="mono-num mt-2 text-[28px] font-semibold leading-tight tracking-tight">3,418</div>
          <div className="mt-1 text-[13px] text-fg-muted">p99 82ms · err 0.02% · all regions healthy</div>
        </div>
        <div>
          <div className="font-mono text-[13px] text-fg-muted">Active keys</div>
          <div className="mono-num mt-2 text-[28px] font-semibold leading-tight tracking-tight">3,847</div>
          <div className="mt-1 text-[13px] text-fg-muted">workspace chronark · snapshot tw_8nR2T_p</div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   30-DAY SCRUBBER
   ========================================================================= */

function Scrubber() {
  const days = [
    8, 9, 11, 14, 16, 18, 12, 10, 9, 11, 13, 15, 14, 16, 18,
    21, 24, 22, 19, 17, 15, 14, 13, 12, 11, 10, 9, 11, 13, 14,
  ];
  const incidents = [3, 12, 21];
  const deploys = [1, 5, 8, 11, 14, 17, 20, 23, 26, 28];
  const cursor = 13;

  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Timeline</div>
          <h2 className="mt-2 text-[18px] font-medium tracking-tight">Last 30 days · drag to travel</h2>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-red" />incidents</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-green" />deploys</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-cyan" />cursor</span>
        </div>
      </div>

      <div className="rounded-lg border border-line bg-surface p-6">
        <div className="relative h-[140px]">
          <div className="flex h-[80px] items-end gap-[3px]">
            {days.map((h, i) => {
              const cur = i === cursor;
              return (
                <span
                  key={i}
                  className={`flex-1 rounded-[1px] ${cur ? "bg-cyan" : "bg-fg-dim/40 hover:bg-fg-muted"}`}
                  style={{ height: `${(h / 30) * 100}%`, minHeight: "3px" }}
                />
              );
            })}
          </div>

          <div className="relative mt-3 flex h-[10px] gap-[3px]">
            {days.map((_, i) => (
              <div key={i} className="relative flex-1">
                {incidents.includes(i) && (
                  <span className="absolute left-1/2 top-0 -translate-x-1/2">
                    <span className="absolute inset-0 size-[6px] animate-ping rounded-full bg-red opacity-60" />
                    <span className="relative block size-[6px] rounded-full bg-red" />
                  </span>
                )}
                {deploys.includes(i) && !incidents.includes(i) && (
                  <span className="absolute left-1/2 top-1 size-[5px] -translate-x-1/2 rounded-full bg-green" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-3 flex gap-[3px] font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            {days.map((_, i) => (
              <div key={i} className="flex-1 text-center">
                {i === 0 ? "−30d" : i === 7 ? "−23d" : i === 14 ? "−16d" : i === 21 ? "−9d" : i === 29 ? "now" : ""}
              </div>
            ))}
          </div>

          <div
            className="pointer-events-none absolute inset-y-0"
            style={{ left: `calc(${(cursor / days.length) * 100}% + ${(100 / days.length) / 2}%)` }}
          >
            <div className="relative h-[100px] w-[2px] bg-cyan">
              <div className="absolute inset-0 animate-pulse bg-cyan/60" />
              <div className="absolute -top-2 left-1/2 size-2 -translate-x-1/2 rounded-full bg-cyan ring-4 ring-cyan/20" />
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-cyan/40 bg-cyan/[0.06] px-2 py-1 font-mono text-[11px] text-cyan">
                Apr 28 · 14:32 UTC
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-line pt-5">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Jump to</span>
          {[
            ["Last incident", "Apr 28 14:32", true],
            ["Yesterday", "Apr 30", false],
            ["Last week", "Apr 24", false],
            ["Last deploy", "Apr 30 09:14", false],
            ["1h ago", "10:42 today", false],
          ].map(([label, sub, active]) => (
            <button
              key={label as string}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[11px] ${
                active
                  ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
                  : "border-line bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg"
              }`}
            >
              <span>{label as string}</span>
              <span className={active ? "text-cyan/60" : "text-fg-dim"}>{sub as string}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SNAPSHOT — frozen dashboard
   ========================================================================= */

function Snapshot() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Frozen view</div>
          <h2 className="mt-2 text-[18px] font-medium tracking-tight">Dashboard at this moment</h2>
        </div>
        <span className="rounded border border-amber/30 bg-amber/[0.06] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-amber">
          archive
        </span>
      </div>

      <div className="rounded-lg border border-line bg-surface" style={{ filter: "saturate(0.92)" }}>
        <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
          <div className="bg-surface px-6 py-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Pulse · last 1h</div>
            <div className="mt-4 flex h-[44px] items-end gap-[2px]">
              {Array.from({ length: 60 }).map((_, i) => {
                const h = 8 + Math.sin(i * 0.4) * 12 + ((i * 17) % 8);
                const recent = i > 50;
                return (
                  <span
                    key={i}
                    className={`flex-1 rounded-[1px] ${recent ? "bg-cyan/60" : "bg-fg-dim/40"}`}
                    style={{ height: `${(h / 30) * 100}%`, minHeight: "3px" }}
                  />
                );
              })}
            </div>
            <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
              <span>13:32</span>
              <span>14:32</span>
            </div>
          </div>

          <div className="bg-surface px-6 py-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Top APIs · req/s</div>
            <div className="mt-4 space-y-3">
              {[
                { n: "auth-api", v: "1,842", w: 100 },
                { n: "billing-worker", v: "612", w: 33 },
                { n: "webhook-dispatcher", v: "418", w: 23 },
                { n: "mail-service", v: "284", w: 15 },
                { n: "ai-gateway", v: "262", w: 14 },
              ].map((a) => (
                <div key={a.n} className="grid grid-cols-[1fr_70px_56px] items-center gap-3">
                  <span className="truncate font-mono text-[13px] text-fg-muted">{a.n}</span>
                  <span className="h-1 overflow-hidden rounded bg-surface-2">
                    <span className="block h-full bg-fg-muted" style={{ width: `${a.w}%` }} />
                  </span>
                  <span className="mono-num text-right font-mono text-[13px] text-fg">{a.v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface px-6 py-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Regions · req/s</div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[
                { id: "iad1", v: "1,212", warn: false },
                { id: "lhr1", v: "684", warn: false },
                { id: "cdg1", v: "412", warn: true },
                { id: "bom1", v: "618", warn: false },
                { id: "sin1", v: "284", warn: false },
                { id: "gru1", v: "208", warn: false },
              ].map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-md border border-line bg-surface-2/30 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className={`size-1.5 rounded-full ${r.warn ? "bg-amber" : "bg-green"}`} />
                    <span className="font-mono text-[13px] uppercase text-fg-muted">{r.id}</span>
                  </div>
                  <span className="mono-num font-mono text-[13px] text-fg">{r.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   NARRATIVE — what was happening + decisions made
   ========================================================================= */

const EVENTS: Array<{ ts: string; kind: string; text: string; tone: "red" | "amber" | "green" | "cyan" | "fg" }> = [
  { ts: "14:32:08", kind: "ALERT", text: "p99 latency jumped to 412ms on auth-api · cdg1", tone: "red" },
  { ts: "14:32:01", kind: "DEPLOY", text: "billing-worker · v0.18.3 → v0.18.4 promoted", tone: "green" },
  { ts: "14:31:54", kind: "AUTOSCALE", text: "auth-api scaled 4 → 7 instances · iad1", tone: "cyan" },
  { ts: "14:31:42", kind: "KEY", text: "key created · k_2pLwSm9aQ4nM · fireworks-ai", tone: "fg" },
  { ts: "14:31:18", kind: "GATEWAY", text: "rule wf_03kx · 218 blocks/min sustained", tone: "amber" },
  { ts: "14:30:52", kind: "AUDIT", text: "perkinsjr rotated k_7zJmRb1xYqWp · midday workspace", tone: "fg" },
  { ts: "14:30:14", kind: "CHAOS", text: "chaos run cx_b1n2 · pod-kill auth-api · in progress", tone: "amber" },
  { ts: "14:29:48", kind: "DB", text: "postgres-primary · 18% IO wait · auto-failover armed", tone: "amber" },
  { ts: "14:29:21", kind: "CACHE", text: "kv namespace session-cache · 87% memory · sweep started", tone: "fg" },
  { ts: "14:28:42", kind: "WEBHOOK", text: "webhook-dispatcher · 14 retries · stripe.com", tone: "fg" },
  { ts: "14:28:14", kind: "INCIDENT", text: "inc_8nR2 opened by chronark · severity SEV2", tone: "red" },
  { ts: "14:27:58", kind: "DEPLOY", text: "auth-api · v2.0.118 → v2.0.119 in progress (45%)", tone: "green" },
];

const DECISIONS: Array<{ ts: string; who: string; what: string; sub: string; tone: "red" | "amber" | "green" | "cyan" | "fg" }> = [
  { ts: "14:38", who: "chronark", what: "Opened incident inc_8nR2", sub: "SEV2 · auth-api p99", tone: "red" },
  { ts: "14:34", who: "chronark", what: "Acknowledged alert", sub: "alert_p99_threshold", tone: "amber" },
  { ts: "14:33", who: "system", what: "Auto-rolled back v2.0.119", sub: "→ v2.0.118 (canary trip)", tone: "amber" },
  { ts: "14:32", who: "chronark", what: "Promoted v2.0.119", sub: "auth-api · production", tone: "green" },
  { ts: "14:30", who: "perkinsjr", what: "Approved deploy review", sub: "PR #1842 merged", tone: "green" },
  { ts: "14:18", who: "ogzhanolguncu", what: "Posted to #incidents-prod", sub: "thread tw_p2k4", tone: "fg" },
  { ts: "14:08", who: "chronark", what: "Edited firewall rule", sub: "wf_03kx · added 200/min", tone: "cyan" },
  { ts: "13:55", who: "Flo4604", what: "Commented on inc_8nR2", sub: "\"DB pool was the trigger\"", tone: "fg" },
  { ts: "13:48", who: "chronark", what: "Increased pg conn pool", sub: "200 → 280 · auth-api", tone: "cyan" },
];

function Narrative() {
  return (
    <section>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Narrative</div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-[18px] font-medium tracking-tight">What was happening</h2>
          <p className="mt-1 text-[13px] text-fg-muted">5-minute window around the cursor · 12 events</p>

          <div className="mt-6 rounded-lg border border-line bg-surface">
            {EVENTS.map((e, i) => {
              const cur = i === 0;
              return (
                <div
                  key={i}
                  className={`grid grid-cols-[72px_92px_1fr] items-baseline gap-3 border-t border-line px-5 py-3.5 first:border-t-0 ${
                    cur ? "bg-cyan/[0.03]" : ""
                  }`}
                >
                  <span className="mono-num font-mono text-[11px] text-fg-dim">{e.ts}</span>
                  <span
                    className={`inline-flex items-center justify-center rounded border px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
                      e.tone === "red"
                        ? "border-red/30 text-red"
                        : e.tone === "amber"
                        ? "border-amber/30 text-amber"
                        : e.tone === "green"
                        ? "border-green/30 text-green"
                        : e.tone === "cyan"
                        ? "border-cyan/30 text-cyan"
                        : "border-line text-fg-muted"
                    }`}
                  >
                    {e.kind}
                  </span>
                  <span className="text-[13px] leading-relaxed text-fg">{e.text}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-3 text-[13px] text-fg-muted">
            Narrowed to ±2.5min ·{" "}
            <a href="#" className="text-fg hover:underline">
              widen window
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-[18px] font-medium tracking-tight">Decisions made</h2>
          <p className="mt-1 text-[13px] text-fg-muted">±1 hour around the cursor · for incident retro</p>

          <div className="mt-6 rounded-lg border border-line bg-surface px-5 py-2">
            {DECISIONS.map((d, i) => (
              <div key={i} className="flex gap-4 border-t border-line py-4 first:border-t-0">
                <div className="flex flex-col items-center pt-1.5">
                  <span
                    className={`size-1.5 rounded-full ${
                      d.tone === "red"
                        ? "bg-red"
                        : d.tone === "amber"
                        ? "bg-amber"
                        : d.tone === "green"
                        ? "bg-green"
                        : d.tone === "cyan"
                        ? "bg-cyan"
                        : "bg-fg-muted"
                    }`}
                  />
                  {i < DECISIONS.length - 1 && <span className="mt-2 h-full w-px bg-line" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="mono-num font-mono text-[11px] text-fg-dim">{d.ts}</span>
                    <span className="text-[13px] font-medium text-fg">{d.who}</span>
                  </div>
                  <div className="mt-1 text-[14px] text-fg">{d.what}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-fg-muted">{d.sub}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-[13px] text-fg-muted">
            Linked:{" "}
            <Link to="/v2/incident" className="text-fg hover:underline">
              inc_8nR2
            </Link>
            <span className="mx-2 text-fg-dim">·</span>
            <Link to="/v2/audit" className="text-fg hover:underline">
              full audit log
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   COMPARE TO NOW
   ========================================================================= */

function CompareToNow() {
  const compare: Array<{ lbl: string; then: string; now: string; delta: string; up: boolean; tone?: "red" | "amber" | "green" }> = [
    { lbl: "active keys", then: "3,847", now: "4,124", delta: "+277 (+7.2%)", up: true, tone: "green" },
    { lbl: "req/s peak", then: "3,418", now: "4,213", delta: "+795 (+23.3%)", up: true, tone: "green" },
    { lbl: "p99 auth-api", then: "82ms", now: "94ms", delta: "+12ms", up: false, tone: "amber" },
    { lbl: "error rate", then: "0.02%", now: "0.04%", delta: "+0.02pp", up: false, tone: "amber" },
    { lbl: "active rules", then: "42", now: "47", delta: "+5", up: true },
    { lbl: "open incidents", then: "1", now: "0", delta: "−1 resolved", up: true, tone: "green" },
    { lbl: "blocked req/h", then: "412", now: "34,287", delta: "+33,875 (83×)", up: false, tone: "red" },
    { lbl: "monthly cost", then: "$2,142", now: "$2,684", delta: "+$542 (+25%)", up: false, tone: "amber" },
  ];
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Then vs now</div>
          <h2 className="mt-2 text-[18px] font-medium tracking-tight">What's changed in 2d 14h</h2>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">8 metrics · auto-deltas</span>
      </div>

      <div className="overflow-hidden rounded-lg border border-line">
        <table className="w-full">
          <thead>
            <tr className="border-b border-line bg-surface text-left font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              <th className="px-5 py-3 font-normal">Metric</th>
              <th className="px-5 py-3 font-normal">Then · Apr 28</th>
              <th className="px-5 py-3 font-normal">Now · today</th>
              <th className="px-5 py-3 text-right font-normal">Delta</th>
            </tr>
          </thead>
          <tbody className="bg-surface">
            {compare.map((c) => (
              <tr key={c.lbl} className="border-t border-line">
                <td className="px-5 py-4 text-[13px] text-fg">{c.lbl}</td>
                <td className="mono-num px-5 py-4 font-mono text-[14px] text-fg-muted">{c.then}</td>
                <td className="mono-num px-5 py-4 font-mono text-[14px] text-fg">{c.now}</td>
                <td
                  className={`mono-num px-5 py-4 text-right font-mono text-[13px] ${
                    c.tone === "red"
                      ? "text-red"
                      : c.tone === "amber"
                      ? "text-amber"
                      : c.tone === "green"
                      ? "text-green"
                      : "text-fg-muted"
                  }`}
                >
                  {c.up ? "↑" : "↓"} {c.delta}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* =========================================================================
   REPLAY BAR
   ========================================================================= */

function ReplayBar() {
  return (
    <section>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Replay</div>

      <div className="rounded-lg border border-line bg-surface px-6 py-5">
        <div className="flex flex-wrap items-center gap-6">
          <div className="min-w-0 flex-1">
            <div className="text-[16px] font-medium tracking-tight text-fg">Replay these events</div>
            <div className="mt-1 text-[13px] text-fg-muted">
              Animate through the next hour at chosen speed · safe simulation only
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-md border border-line bg-surface-2/40 p-1 font-mono text-[11px]">
            {[
              ["1×", false],
              ["4×", true],
              ["16×", false],
              ["instant", false],
            ].map(([l, active]) => (
              <button
                key={l as string}
                className={`rounded px-3 py-1.5 ${active ? "bg-cyan/[0.08] text-cyan" : "text-fg-muted hover:text-fg"}`}
              >
                {l as string}
              </button>
            ))}
          </div>

          <div className="flex w-[300px] items-center gap-3">
            <span className="mono-num font-mono text-[11px] text-fg-muted">14:32</span>
            <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-surface-2">
              <div className="absolute inset-y-0 left-0 w-[42%] rounded-full bg-cyan" />
              <div className="absolute left-[42%] top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan ring-2 ring-cyan/30" />
            </div>
            <span className="mono-num font-mono text-[11px] text-fg-muted">15:32</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">playing</span>
            </span>
            <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Pause
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function Footer() {
  return (
    <section className="border-t border-line pt-8 pb-4">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Retention</div>
          <div className="mt-3 text-[16px] text-fg">
            90 days <span className="text-fg-muted">· Pro plan</span>
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded bg-surface-2">
            <span className="block h-full w-[3%] rounded bg-cyan" />
          </div>
          <div className="mt-2 font-mono text-[11px] text-fg-dim">2d 14h ago of 90d</div>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Data sources</div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["audit log", "metric retention", "deploy events", "alert log", "key events"].map((s) => (
              <span
                key={s}
                className="rounded border border-line bg-surface px-2 py-1 font-mono text-[11px] text-fg-muted"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Tip</div>
          <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">
            Time warp uses your audit log + metric retention. Available retention is{" "}
            <span className="text-fg">90 days</span> on Pro. Upgrade for 1 year on Enterprise.
          </p>
        </div>
      </div>
    </section>
  );
}
