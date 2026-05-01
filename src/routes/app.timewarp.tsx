import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/timewarp")({
  component: TimewarpPage,
});

function TimewarpPage() {
  return (
    <>
      {/* CYAN ACCENT STRIPE — time warp mode active */}
      <div className="fixed inset-x-0 top-0 z-50 h-[3px] bg-gradient-to-r from-cyan/0 via-cyan to-cyan/0">
        <div className="absolute inset-0 animate-pulse bg-cyan/40" />
      </div>

      <Header />
      <Scrubber />
      <SnapshotStats />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.4fr_1fr]">
        <WhatWasHappening />
        <FrozenDashboard />
        <DecisionsMade />
      </div>
      <CompareToNow />
      <ReplayBar />
      <Footer />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.04] to-surface">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(34,211,238,0.08),transparent_50%)]" />
      <div className="relative flex flex-wrap items-center justify-between gap-4 px-5 py-4">
        <div>
          <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
            <Link to="/app">Workspace</Link>
            <span className="text-fg-dim">/</span>
            <Link to="/app/audit">Audit</Link>
            <span className="text-fg-dim">/</span>
            <span className="text-fg">Time warp</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-cyan" />
            </span>
            <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Time warp</h1>
            <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
              active · viewing past
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[12px] text-fg-muted">
            <span className="text-fg-dim">viewing dashboard as of</span>
            <strong className="rounded border border-cyan/30 bg-cyan/[0.06] px-2 py-px text-cyan">
              Apr 28 14:32:08 UTC
            </strong>
            <span className="text-fg-dim">·</span>
            <span className="mono-num text-fg">2 days 14h ago</span>
            <span className="text-fg-dim">·</span>
            <span>snapshot <span className="text-fg">tw_8nR2T_p</span></span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Share warp link
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Export snapshot
          </button>
          <Link to="/app" className="rounded-md border border-cyan/40 bg-cyan/[0.08] px-3 py-2 text-[13px] font-semibold text-cyan hover:bg-cyan/15">
            Exit time warp →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   30-DAY SCRUBBER
   ========================================================================= */

function Scrubber() {
  // 30 days, density 0..30
  const days = [
    8, 9, 11, 14, 16, 18, 12, 10, 9, 11, 13, 15, 14, 16, 18,
    21, 24, 22, 19, 17, 15, 14, 13, 12, 11, 10, 9, 11, 13, 14,
  ];
  const incidents = [3, 12, 21]; // index of red dots
  const deploys = [1, 5, 8, 11, 14, 17, 20, 23, 26, 28]; // green dots
  const cursor = 13; // pulsing cyan vertical line

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Timeline scrubber</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Drag to travel through time · last <strong className="text-fg mono-num">30</strong> days · density = req/min average
          </div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-fg-muted">
          <span><span className="mr-1 inline-block size-1.5 rounded-full bg-red" />incidents</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-full bg-green" />deploys</span>
          <span><span className="mr-1 inline-block size-1 rounded-full bg-cyan animate-pulse" />cursor</span>
        </div>
      </div>

      {/* main scrubber */}
      <div className="px-5 py-5">
        <div className="relative h-[120px] rounded-md border border-line bg-surface-2/40 px-3 pt-4 pb-3">
          {/* density bars */}
          <div className="flex h-[68px] items-end gap-[3px]">
            {days.map((h, i) => {
              const cur = i === cursor;
              return (
                <span
                  key={i}
                  className={`flex-1 rounded-[1px] ${cur ? "bg-cyan" : "bg-fg-dim/50 hover:bg-fg-muted"}`}
                  style={{ height: `${(h / 30) * 100}%`, minHeight: "3px" }}
                />
              );
            })}
          </div>

          {/* event markers row */}
          <div className="relative mt-2 flex h-[10px] gap-[3px]">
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

          {/* day labels */}
          <div className="mt-1.5 flex gap-[3px] font-mono text-[9px] uppercase tracking-wider text-fg-dim">
            {days.map((_, i) => (
              <div key={i} className="flex-1 text-center">
                {i === 0 ? "−30d" : i === 7 ? "−23d" : i === 14 ? "−16d" : i === 21 ? "−9d" : i === 29 ? "now" : ""}
              </div>
            ))}
          </div>

          {/* CURSOR — pulsing cyan vertical line */}
          <div
            className="pointer-events-none absolute inset-y-2"
            style={{ left: `calc(${(cursor / days.length) * 100}% + 12px + ${(100 / days.length) / 2}%)` }}
          >
            <div className="relative h-full w-[2px] bg-cyan">
              <div className="absolute inset-0 animate-pulse bg-cyan/60" />
              <div className="absolute -top-2 left-1/2 size-2 -translate-x-1/2 rounded-full bg-cyan ring-4 ring-cyan/20" />
              <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-cyan/40 bg-cyan/[0.08] px-2 py-0.5 font-mono text-[10px] text-cyan">
                Apr 28 14:32 UTC
              </div>
            </div>
          </div>
        </div>

        {/* QUICK JUMP BUTTONS */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">jump to</span>
          {[
            ["Last incident", "Apr 28 14:32 UTC", true],
            ["Yesterday 14:00", "Apr 30", false],
            ["Last week", "Apr 24", false],
            ["Last deploy", "Apr 30 09:14", false],
            ["1h before now", "10:42 today", false],
          ].map(([label, sub, active]) => (
            <button
              key={label as string}
              className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1 font-mono text-[11px] ${
                active
                  ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
                  : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg"
              }`}
            >
              {label as string}
              <span className={`text-[10px] ${active ? "text-cyan/70" : "text-fg-dim"}`}>{sub as string}</span>
            </button>
          ))}
          <Link
            to="/app"
            className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Now (exit)
            <span className="text-fg-dim">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SNAPSHOT STATS
   ========================================================================= */

function SnapshotStats() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/20 bg-gradient-to-b from-cyan/[0.02] to-surface">
      <div className="flex flex-wrap items-center gap-4 px-5 py-4">
        <span className="grid size-9 place-items-center rounded-md border border-cyan/30 bg-cyan/[0.06]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-cyan">
            <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm.75 4.75a.75.75 0 0 0-1.5 0v3.5c0 .2.08.39.22.53l2 2a.75.75 0 0 0 1.06-1.06L8.75 7.94V4.75Z" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">snapshot · Apr 28 14:32:08 UTC</div>
          <div className="mt-0.5 text-[14px] text-fg">
            <strong className="font-mono text-cyan">v2.0.119</strong> was production
            <span className="text-fg-dim"> · </span>
            <strong className="mono-num text-fg">3,847</strong> active keys
            <span className="text-fg-dim"> · </span>
            <strong className="text-fg">ap-south-1</strong> healthy
            <span className="text-fg-dim"> · </span>
            <span className="text-green">no active incidents</span>
          </div>
        </div>
        <div className="flex items-center gap-4 border-l border-line pl-4 font-mono text-[11px] text-fg-muted">
          <span>req/s <strong className="text-fg mono-num">3,418</strong></span>
          <span>p99 <strong className="text-fg mono-num">82ms</strong></span>
          <span>err <strong className="text-green mono-num">0.02%</strong></span>
          <span>workspace <strong className="text-fg">chronark</strong></span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LEFT — WHAT WAS HAPPENING (event feed)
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
  { ts: "14:27:31", kind: "MEMBER", text: "ogzhanolguncu logged in · ip 84.21.18.99", tone: "fg" },
  { ts: "14:27:02", kind: "ALERT", text: "rate-limit hit · k_3xQv9LpZ · 412 req/min", tone: "amber" },
];

function WhatWasHappening() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">What was happening</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">5-min window · 14 events</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">14:30 → 14:35 UTC</span>
      </div>
      <div className="max-h-[640px] overflow-y-auto">
        {EVENTS.map((e, i) => {
          const cur = i === 0;
          return (
            <div
              key={i}
              className={`grid grid-cols-[64px_72px_1fr] items-start gap-2 border-t border-line px-4 py-2 first:border-t-0 ${
                cur ? "bg-cyan/[0.04]" : "hover:bg-surface-2"
              }`}
            >
              <span className="mono-num font-mono text-[10px] text-fg-dim">{e.ts}</span>
              <span
                className={`inline-flex items-center justify-center rounded border px-1 py-px font-mono text-[9px] uppercase tracking-wider ${
                  e.tone === "red"
                    ? "border-red/30 bg-red/[0.06] text-red"
                    : e.tone === "amber"
                    ? "border-amber/30 bg-amber/[0.06] text-amber"
                    : e.tone === "green"
                    ? "border-green/30 bg-green/[0.06] text-green"
                    : e.tone === "cyan"
                    ? "border-cyan/30 bg-cyan/[0.06] text-cyan"
                    : "border-line-strong bg-surface-2 text-fg-muted"
                }`}
              >
                {e.kind}
              </span>
              <span className="font-mono text-[11px] leading-snug text-fg-muted">{e.text}</span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>narrowed to ±2.5min</span>
        <a href="#" className="text-fg-muted hover:text-fg">widen window →</a>
      </div>
    </div>
  );
}

/* =========================================================================
   CENTER — FROZEN DASHBOARD MINI
   ========================================================================= */

function FrozenDashboard() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-surface" style={{ filter: "sepia(0.18) saturate(0.85)" }}>
      {/* archival overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(251,191,36,0.04),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 z-10 mix-blend-overlay opacity-30">
        <div className="h-full w-full bg-[linear-gradient(0deg,rgba(0,0,0,0.4)_0%,transparent_5%,transparent_95%,rgba(0,0,0,0.4)_100%)]" />
      </div>
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Dashboard at this moment</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Frozen view · sepia tinted · archival</div>
        </div>
        <span className="rounded border border-amber/30 bg-amber/[0.06] px-2 py-px font-mono text-[9px] uppercase tracking-wider text-amber">
          archive
        </span>
      </div>

      {/* PULSE STRIP MINI */}
      <div className="border-b border-line px-4 py-3">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">pulse · last 1h before snapshot</div>
        <div className="flex h-[36px] items-end gap-[2px]">
          {Array.from({ length: 60 }).map((_, i) => {
            const h = 8 + Math.sin(i * 0.4) * 12 + Math.random() * 8;
            const recent = i > 50;
            return (
              <span
                key={i}
                className={`flex-1 rounded-[1px] ${recent ? "bg-cyan/60" : "bg-fg-dim/50"}`}
                style={{ height: `${(h / 30) * 100}%`, minHeight: "3px" }}
              />
            );
          })}
        </div>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
          <span>13:32</span>
          <span>14:32 ←</span>
        </div>
      </div>

      {/* MINI KPIs */}
      <div className="grid grid-cols-3 gap-px border-b border-line bg-line">
        {[
          { l: "req/s", v: "3,418", t: "fg" },
          { l: "p99", v: "82ms", t: "fg" },
          { l: "err", v: "0.02%", t: "green" },
        ].map((k) => (
          <div key={k.l} className="bg-surface px-3 py-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">{k.l}</div>
            <div className={`mono-num mt-0.5 text-[16px] font-semibold tracking-tight ${k.t === "green" ? "text-green" : "text-fg"}`}>
              {k.v}
            </div>
          </div>
        ))}
      </div>

      {/* TOP APIs */}
      <div className="border-b border-line px-4 py-3">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">top apis · req/s</div>
        {[
          { n: "auth-api", v: "1,842", w: 100 },
          { n: "billing-worker", v: "612", w: 33 },
          { n: "webhook-dispatcher", v: "418", w: 23 },
          { n: "mail-service", v: "284", w: 15 },
          { n: "ai-gateway", v: "262", w: 14 },
        ].map((a) => (
          <div key={a.n} className="grid grid-cols-[1fr_60px_50px] items-center gap-2 py-1 text-[11px]">
            <span className="truncate font-mono text-fg-muted">{a.n}</span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${a.w}%` }} />
            </span>
            <span className="mono-num text-right font-mono text-[10px] text-fg">{a.v}</span>
          </div>
        ))}
      </div>

      {/* REGION GRID */}
      <div className="px-4 py-3">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">regions · health · req/s</div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: "iad1", v: "1,212", ok: true },
            { id: "lhr1", v: "684", ok: true },
            { id: "cdg1", v: "412", ok: true, warn: true },
            { id: "bom1", v: "618", ok: true },
            { id: "sin1", v: "284", ok: true },
            { id: "gru1", v: "208", ok: true },
          ].map((r) => (
            <div key={r.id} className="rounded border border-line bg-surface-2/40 px-2 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className={`size-1.5 rounded-full ${r.warn ? "bg-amber" : "bg-green"}`} />
                <span className="font-mono text-[10px] uppercase text-fg-muted">{r.id}</span>
              </div>
              <div className="mono-num mt-0.5 text-[12px] font-medium text-fg">{r.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* archival watermark */}
      <div className="absolute right-3 top-3 z-20 rotate-12 select-none font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-amber/60">
        ARCHIVED
      </div>
    </div>
  );
}

/* =========================================================================
   RIGHT — DECISIONS MADE
   ========================================================================= */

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

function DecisionsMade() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Decisions made</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">±1h around cursor · for incident retro</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">9 actions</span>
      </div>
      <div className="px-4">
        {DECISIONS.map((d, i) => (
          <div key={i} className="flex gap-3 border-t border-line py-2.5 first:border-t-0">
            <div className="flex flex-col items-center pt-0.5">
              <span
                className={`size-1.5 rounded-full ${
                  d.tone === "red" ? "bg-red" : d.tone === "amber" ? "bg-amber" : d.tone === "green" ? "bg-green" : d.tone === "cyan" ? "bg-cyan" : "bg-fg-muted"
                }`}
              />
              {i < DECISIONS.length - 1 && <span className="mt-1 h-full w-px bg-line" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="mono-num font-mono text-fg-dim">{d.ts}</span>
                <span className="font-medium text-fg">{d.who}</span>
              </div>
              <div className="mt-0.5 text-[12px] text-fg">{d.what}</div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-muted">{d.sub}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2 px-4 py-2.5 text-[11px] text-fg-muted">
        <span>linked: <Link to="/app/incident" className="text-fg hover:underline">inc_8nR2</Link></span>
        <span className="mx-2 text-fg-dim">·</span>
        <Link to="/app/audit" className="text-fg-muted hover:text-fg">full audit log →</Link>
      </div>
    </div>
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
    { lbl: "open incidents", then: "1", now: "0", delta: "−1 (resolved)", up: true, tone: "green" },
    { lbl: "blocked req/h", then: "412", now: "34,287", delta: "+33,875 (83×)", up: false, tone: "red" },
    { lbl: "monthly cost", then: "$2,142", now: "$2,684", delta: "+$542 (+25%)", up: false, tone: "amber" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div>
            <h3 className="text-[13px] font-medium">Compare to now</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">Then vs now · what's changed in 2d 14h</div>
          </div>
          <button className="ml-2 inline-flex items-center gap-1.5 rounded-md border border-cyan/30 bg-cyan/[0.06] px-2.5 py-1 font-mono text-[11px] text-cyan">
            <span className="size-1.5 rounded-full bg-cyan" /> compare ON
          </button>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">8 metrics · auto-deltas</span>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {compare.map((c) => (
          <div key={c.lbl} className="bg-surface px-4 py-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{c.lbl}</div>
            <div className="mt-1.5 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-cyan">then</div>
                <div className="mono-num text-[15px] font-semibold tracking-tight text-fg-muted">{c.then}</div>
              </div>
              <span className="text-fg-dim">→</span>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">now</div>
                <div className="mono-num text-[15px] font-semibold tracking-tight text-fg">{c.now}</div>
              </div>
            </div>
            <div
              className={`mt-2 inline-flex items-center gap-1 font-mono text-[11px] ${
                c.tone === "red" ? "text-red" : c.tone === "amber" ? "text-amber" : c.tone === "green" ? "text-green" : "text-fg-muted"
              }`}
            >
              <span>{c.up ? "↑" : "↓"}</span>
              <span>{c.delta}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   REPLAY BAR
   ========================================================================= */

function ReplayBar() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-r from-cyan/[0.04] via-surface to-surface">
      <div className="flex flex-wrap items-center gap-4 px-5 py-4">
        <span className="grid size-9 place-items-center rounded-md border border-cyan/40 bg-cyan/[0.08]">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="text-cyan animate-pulse">
            <path d="M4 2.75A.75.75 0 0 1 4.75 2h.5a.75.75 0 0 1 .75.75v10.5A.75.75 0 0 1 5.25 14h-.5a.75.75 0 0 1-.75-.75V2.75ZM7.06 2.296a.75.75 0 0 1 .75 0l5.5 3.25a.75.75 0 0 1 0 1.302l-5.5 3.25A.75.75 0 0 1 6.69 9.5V2.75a.75.75 0 0 1 .375-.65" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-medium text-cyan">Replay these events</div>
          <div className="mt-0.5 text-[11px] text-fg-muted">Animate through the next 1h at chosen speed · safe simulation only</div>
        </div>

        {/* speed controls */}
        <div className="flex items-center gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[11px]">
          {[
            ["1×", false],
            ["4×", true],
            ["16×", false],
            ["instant", false],
          ].map(([l, active]) => (
            <button
              key={l as string}
              className={`rounded px-2.5 py-1 ${active ? "bg-cyan/[0.08] text-cyan" : "text-fg-muted hover:text-fg"}`}
            >
              {l as string}
            </button>
          ))}
        </div>

        {/* progress bar */}
        <div className="flex w-[280px] items-center gap-2.5">
          <span className="font-mono text-[11px] text-fg-muted mono-num">14:32</span>
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
            <div className="absolute inset-y-0 left-0 w-[42%] rounded-full bg-gradient-to-r from-cyan/40 to-cyan" />
            <div className="absolute left-[42%] top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan ring-2 ring-cyan/30 animate-pulse" />
          </div>
          <span className="font-mono text-[11px] text-fg-muted mono-num">15:32</span>
        </div>

        {/* play status */}
        <div className="flex items-center gap-2 rounded-md border border-cyan/40 bg-cyan/[0.08] px-3 py-1.5">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan">playing</span>
        </div>

        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
          ⏸ Pause
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function Footer() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface px-5 py-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">retention</div>
          <div className="text-[12px] text-fg">90 days <span className="text-fg-muted">· Pro plan</span></div>
          <div className="mt-1 h-1 overflow-hidden rounded bg-surface-2">
            <span className="block h-full w-[3%] rounded bg-cyan" />
          </div>
          <div className="mt-1 font-mono text-[10px] text-fg-dim">2d 14h ago of 90d</div>
        </div>
        <div>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">data sources</div>
          <div className="flex flex-wrap gap-1.5">
            {["audit log", "metric retention", "deploy events", "alert log", "key events"].map((s) => (
              <span key={s} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="text-[11px] text-fg-muted">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">tip</div>
          <div className="mt-1">
            Time warp uses your audit log + metric retention. Available retention:
            <strong className="text-fg"> 90 days </strong>
            (Pro). Upgrade for 1y on Enterprise.
          </div>
        </div>
      </div>
    </section>
  );
}
