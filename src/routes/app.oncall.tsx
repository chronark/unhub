import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/oncall")({
  component: OncallPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  michael: "https://avatars.githubusercontent.com/u/148160799?v=4",
};

function OncallPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <CurrentlyOnCall />
      <ScheduleGrid />
      <EscalationPolicies />
      <RecentPages />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.4fr]">
        <PagerTest />
        <Integrations />
      </div>
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <Link to="/app/incidents">Incidents</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">On-call</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">On-call & paging</h1>
        <div className="mt-2 text-xs text-fg-muted">
          <strong className="text-fg">2</strong> active rotations
          <span className="text-fg-dim"> · </span>
          <strong className="text-fg">3</strong> escalation policies
          <span className="text-fg-dim"> · </span>
          <strong className="text-fg">perkinsjr</strong> is on call now
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Calendar export (.ics)
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          + New rotation
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Page someone
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   CURRENTLY ON CALL
   ========================================================================= */

function CurrentlyOnCall() {
  return (
    <section className="relative mb-4 overflow-hidden rounded-xl border border-cyan/20 bg-gradient-to-b from-cyan/[0.04] to-surface px-6 py-5">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(34,211,238,0.08),transparent_55%)]" />
      <div className="relative grid grid-cols-1 gap-5 lg:grid-cols-[auto_1fr_auto] lg:items-center">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={AV.perkinsjr} alt="perkinsjr" className="!size-14 ring-2 ring-cyan/40" />
            <span className="absolute -bottom-0.5 -right-0.5 flex size-3.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-50" />
              <span className="relative inline-flex size-3.5 rounded-full bg-green ring-2 ring-canvas" />
            </span>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-cyan">currently on call</div>
            <div className="text-[24px] font-semibold leading-tight tracking-tighter">perkinsjr</div>
            <div className="font-mono text-[11px] text-fg-muted">primary · auth-api default rotation</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          <Mini lbl="Rotation" v="week 8 of 12" />
          <Mini lbl="Shift ends" v="in 2d 14h" sub="Fri 10:00 UTC" />
          <Mini lbl="Pages this shift" v="3" sub="2 acked · 1 escalated" />
        </div>

        <div className="flex flex-col gap-2 lg:flex-row">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge icon="📱" label="+1 (415) 555-0142" />
            <Badge icon="✉" label="perkins@unkey.com" />
            <Badge icon="#" label="@perkinsjr" />
          </div>
          <div className="flex flex-col gap-1.5 lg:flex-row">
            <button className="rounded-md border border-red bg-red px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-red/90">
              Page perkinsjr
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium hover:bg-surface-2">
              Override shift
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Mini({ lbl, v, sub }: { lbl: string; v: string; sub?: string }) {
  return (
    <div className="rounded-md border border-line bg-surface-2/40 px-3 py-2">
      <div className="font-mono text-[9.5px] uppercase tracking-wider text-fg-dim">{lbl}</div>
      <div className="mono-num mt-0.5 text-[14px] font-semibold tracking-tighter text-fg">{v}</div>
      {sub && <div className="font-mono text-[10px] text-fg-muted">{sub}</div>}
    </div>
  );
}

function Badge({ icon, label }: { icon: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-2/40 px-2 py-1 font-mono text-[10.5px] text-fg-muted">
      <span className="text-fg-dim">{icon}</span> {label}
    </span>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Active rotations", v: "2", delta: "primary · secondary", spark: "M0,16 L20,15 L40,16 L60,15 L80,15" },
    { lbl: "Pages · 7d", v: "12", delta: "↓ 18% vs prev", up: true, spark: "M0,12 L20,11 L40,12 L60,9 L80,8" },
    { lbl: "MTTA", v: "4m 32", unit: "s", delta: "p50 · target {'<'} 5m", up: true, spark: "M0,14 L20,13 L40,12 L60,11 L80,10" },
    { lbl: "Escalations", v: "1", delta: "/7d · primary missed ack", color: "amber" as const, spark: "M0,18 L20,17 L40,17 L60,16 L80,12" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : "text-fg"}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "amber" ? "text-amber" : x.up ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   SCHEDULE GRID
   ========================================================================= */

const PEOPLE = {
  chronark: { name: "chronark", av: AV.chronark, color: "bg-cyan/30 border-cyan/50 text-cyan" },
  perkinsjr: { name: "perkinsjr", av: AV.perkinsjr, color: "bg-purple/30 border-purple/50 text-purple" },
  ogzhan: { name: "ogzhanolguncu", av: AV.ogzhan, color: "bg-green/30 border-green/50 text-green" },
  flo: { name: "Flo4604", av: AV.flo, color: "bg-blue/30 border-blue/50 text-blue" },
  michael: { name: "imeyer", av: AV.michael, color: "bg-amber/30 border-amber/50 text-amber" },
};

function ScheduleGrid() {
  // 14 days. Day index 0 = today (started). Show 5 days back, 9 forward.
  const days = Array.from({ length: 14 }, (_, i) => i - 5);
  const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // primary rotation: weekly across 4 people
  const primary: Array<keyof typeof PEOPLE> = [
    // 5 days back fall in week-N: chronark
    "chronark", "chronark", "chronark", "chronark", "chronark",
    // current week: perkinsjr (day 0–6)
    "perkinsjr", "perkinsjr", "perkinsjr", "perkinsjr", "perkinsjr", "perkinsjr", "perkinsjr",
    // next week starts: ogzhan
    "ogzhan", "ogzhan",
  ];
  const secondary: Array<keyof typeof PEOPLE> = [
    "michael", "michael", "michael", "michael", "michael",
    "flo", "flo", "flo", "flo", "flo", "flo", "flo",
    "michael", "michael",
  ];

  // override day 1 (yesterday) on secondary → "ogzhan" (depicted as amber stripes)
  const overrides = new Set<number>([1]); // day index in array (0..13) — yesterday is 4

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Schedule · 2 weeks</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">primary + secondary · drag to override</div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
            + Add override
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
            Edit rotation
          </button>
        </div>
      </div>

      <div className="px-5 py-4">
        {/* day header */}
        <div className="grid grid-cols-[120px_repeat(14,minmax(0,1fr))] gap-1 pb-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">rotation</span>
          {days.map((d, i) => {
            const today = d === 0;
            const date = new Date();
            date.setDate(date.getDate() + d);
            const month = date.toLocaleString("en-US", { month: "short" });
            const dayN = date.getDate();
            return (
              <div key={i} className={`text-center ${today ? "rounded-md border border-cyan/30 bg-cyan/[0.04]" : ""}`}>
                <div className={`font-mono text-[9px] uppercase tracking-wider ${today ? "text-cyan" : "text-fg-dim"}`}>
                  {dayLabels[(date.getDay() + 6) % 7]}
                </div>
                <div className={`font-mono text-[10px] ${today ? "text-cyan font-semibold" : "text-fg-muted"}`}>
                  {month} {dayN}
                </div>
              </div>
            );
          })}
        </div>

        {/* primary lane */}
        <Lane label="Primary" days={days} assignments={primary} overrides={new Set()} />
        <div className="my-2" />
        {/* secondary lane */}
        <Lane label="Secondary" days={days} assignments={secondary} overrides={overrides} />

        {/* legend */}
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-3 font-mono text-[10px] text-fg-muted">
          {Object.values(PEOPLE).map((p) => (
            <span key={p.name} className="inline-flex items-center gap-1.5">
              <span className={`size-2.5 rounded-sm ${p.color}`} />
              {p.name}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm border border-amber bg-[repeating-linear-gradient(45deg,rgba(251,191,36,0.4)_0_3px,transparent_3px_6px)]" />
            override
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm border border-cyan/40 bg-cyan/10" />
            today
          </span>
        </div>
      </div>
    </section>
  );
}

function Lane({
  label,
  days,
  assignments,
  overrides,
}: {
  label: string;
  days: number[];
  assignments: Array<keyof typeof PEOPLE>;
  overrides: Set<number>;
}) {
  return (
    <div className="grid grid-cols-[120px_repeat(14,minmax(0,1fr))] items-center gap-1">
      <span className="font-mono text-[11px] text-fg-muted">{label}</span>
      {days.map((d, i) => {
        const person = PEOPLE[assignments[i]];
        const today = d === 0;
        const override = overrides.has(i);
        return (
          <div
            key={i}
            className={`relative flex h-10 items-center justify-center rounded border ${person.color} ${today ? "ring-1 ring-cyan/40" : ""} ${
              override ? "bg-[repeating-linear-gradient(45deg,rgba(251,191,36,0.25)_0_4px,transparent_4px_8px)]" : ""
            }`}
            title={`${person.name} · ${d === 0 ? "today" : d > 0 ? `+${d}d` : `${d}d`}`}
          >
            <img src={person.av} alt={person.name} className="!size-5" />
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================================
   ESCALATION POLICIES
   ========================================================================= */

function EscalationPolicies() {
  const policies = [
    {
      name: "auth-api default",
      desc: "Used for all auth-api alerts and SEV1+",
      ladder: [
        { ts: "0m", who: "primary on-call", note: "perkinsjr · this week", av: AV.perkinsjr },
        { ts: "+5m", who: "secondary on-call", note: "Flo4604 · this week", av: AV.flo },
        { ts: "+15m", who: "engineering manager", note: "imeyer", av: AV.michael },
        { ts: "+30m", who: "CTO", note: "chronark", av: AV.chronark, last: true },
      ],
    },
    {
      name: "Webhook delivery",
      desc: "webhook-dispatcher · billing-worker",
      ladder: [
        { ts: "0m", who: "primary on-call", note: "perkinsjr · this week", av: AV.perkinsjr },
        { ts: "+5m", who: "secondary on-call", note: "Flo4604 · this week", av: AV.flo },
        { ts: "+10m", who: "CEO (only if SEV0)", note: "external · phone tree", last: true },
      ],
    },
    {
      name: "Storage incidents",
      desc: "postgres · KV · clickhouse",
      ladder: [
        { ts: "0m", who: "primary db expert", note: "Flo4604", av: AV.flo },
        { ts: "+5m", who: "secondary db expert", note: "ogzhanolguncu", av: AV.ogzhan },
        { ts: "+10m", who: "external on-call", note: "pg-vendor · phone tree", last: true },
      ],
    },
  ];

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Escalation policies</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 policies · ladder triggers if no ack</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
          + Policy
        </button>
      </div>
      <div className="grid grid-cols-1 divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {policies.map((p) => (
          <div key={p.name} className="px-5 py-4">
            <div className="mb-2.5">
              <div className="text-[13px] font-medium text-fg">{p.name}</div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-muted">{p.desc}</div>
            </div>
            <div className="space-y-1.5">
              {p.ladder.map((l, i) => (
                <div key={i} className="grid grid-cols-[40px_22px_1fr] items-center gap-2">
                  <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{l.ts}</span>
                  <span className="relative flex justify-center">
                    <span className="absolute inset-0 flex justify-center">
                      {!l.last && <span className="mt-3 h-full w-px bg-line" />}
                    </span>
                    <span className={`relative z-10 size-2.5 rounded-full ${i === 0 ? "bg-red ring-2 ring-red/20" : "bg-fg-dim ring-2 ring-line"}`} />
                  </span>
                  <div className="flex items-center gap-1.5 rounded-md border border-line bg-surface-2/40 px-2 py-1.5">
                    {l.av ? (
                      <img src={l.av} alt={l.who} />
                    ) : (
                      <span className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[7px] text-fg-dim">·</span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[11px] text-fg">{l.who}</div>
                      <div className="font-mono text-[9.5px] text-fg-dim">{l.note}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   RECENT PAGES
   ========================================================================= */

function RecentPages() {
  const rows = [
    { ts: "10:28:18", inc: "auth-api 5xx spike on bom1 (active)", incRef: "inc-2147" as const, who: "perkinsjr", av: AV.perkinsjr, ack: "1m 28s", channel: "PagerDuty · SMS+voice", status: "acked" },
    { ts: "yesterday · 22:14", inc: "webhook delivery lag", incRef: null, who: "Flo4604", av: AV.flo, ack: "4m 12s", channel: "PagerDuty · SMS", status: "acked" },
    { ts: "yesterday · 14:08", inc: "billing-worker stripe webhook", incRef: null, who: "perkinsjr", av: AV.perkinsjr, ack: "—", channel: "PagerDuty · voice", status: "no-ack" },
    { ts: "yesterday · 14:13", inc: "billing-worker stripe webhook (escalation)", incRef: null, who: "Flo4604", av: AV.flo, ack: "2m 06s", channel: "PagerDuty · SMS", status: "escalated" },
    { ts: "2d ago · 04:11", inc: "synthetic probe ssl·iad1", incRef: null, who: "perkinsjr", av: AV.perkinsjr, ack: "8m 42s", channel: "Slack /pager", status: "acked" },
    { ts: "3d ago · 11:42", inc: "auth-api err-rate", incRef: null, who: "perkinsjr", av: AV.perkinsjr, ack: "2m 18s", channel: "PagerDuty · SMS", status: "acked" },
    { ts: "3d ago · 22:08", inc: "manual page · oncall test", incRef: null, who: "perkinsjr", av: AV.perkinsjr, ack: "0m 42s", channel: "Slack /pager", status: "acked" },
    { ts: "4d ago · 18:24", inc: "ap-south-1 connectivity probe", incRef: "inc-2143" as const, who: "ogzhanolguncu", av: AV.ogzhan, ack: "3m 48s", channel: "PagerDuty · SMS", status: "acked" },
    { ts: "5d ago · 08:12", inc: "ch-lag analytics-ingestor", incRef: null, who: "Flo4604", av: AV.flo, ack: "5m 24s", channel: "PagerDuty · voice", status: "acked" },
    { ts: "6d ago · 13:42", inc: "leaked-key scanner", incRef: null, who: "chronark", av: AV.chronark, ack: "1m 04s", channel: "Slack /pager", status: "acked" },
    { ts: "6d ago · 23:18", inc: "synthetic probe dns·gru1", incRef: null, who: "ogzhanolguncu", av: AV.ogzhan, ack: "12m 18s", channel: "PagerDuty · SMS", status: "acked" },
    { ts: "7d ago · 02:42", inc: "manual page · sev2 drill", incRef: null, who: "imeyer", av: AV.michael, ack: "1m 32s", channel: "Slack /pager", status: "acked" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Recent pages</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 pages · last 7 days · MTTA 4m 32s</div>
        </div>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">Export →</a>
      </div>
      <div className="grid grid-cols-[140px_1fr_140px_90px_180px_90px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>alert · incident</span>
        <span>paged</span>
        <span className="text-right">ack lag</span>
        <span>channel</span>
        <span className="text-right">status</span>
      </div>
      {rows.map((r, i) => {
        const stCls = r.status === "no-ack" ? "text-red" : r.status === "escalated" ? "text-amber" : "text-green";
        return (
          <div key={i} className="grid grid-cols-[140px_1fr_140px_90px_180px_90px] items-center gap-3 border-t border-line px-5 py-2 text-[11.5px] hover:bg-surface-2">
            <span className="mono-num font-mono text-[10.5px] text-fg-dim">{r.ts}</span>
            <span className="min-w-0 truncate text-fg-muted">
              {r.incRef ? (
                <Link to="/app/incident" className="hover:text-cyan">
                  {r.inc}
                </Link>
              ) : (
                r.inc
              )}
            </span>
            <span className="flex items-center gap-1.5">
              <img src={r.av} alt={r.who} />
              <span className="truncate text-fg">{r.who}</span>
            </span>
            <span className={`mono-num text-right font-mono text-[11px] ${r.status === "no-ack" ? "text-red" : "text-fg"}`}>{r.ack}</span>
            <span className="font-mono text-[10.5px] text-fg-muted">{r.channel}</span>
            <span className={`text-right font-mono text-[11px] ${stCls}`}>{r.status}</span>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   PAGER TEST + INTEGRATIONS
   ========================================================================= */

function PagerTest() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3">
        <h3 className="text-[13px] font-medium">Test page</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">verify your phone, voice, and Slack reach you</div>
      </div>
      <div className="px-5 py-4">
        <button className="w-full rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-2 text-[12px] font-semibold text-cyan hover:bg-cyan/[0.1]">
          Test page yourself
        </button>
        <div className="mt-3 rounded-md border border-line bg-surface-2/40 px-3 py-2.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">last test</div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-[12px] text-fg">7 days ago · all channels green</span>
            <span className="font-mono text-[10px] text-green">✓ healthy</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { lbl: "SMS", v: "1.2s", ok: true },
            { lbl: "Voice", v: "4.1s", ok: true },
            { lbl: "Slack DM", v: "0.4s", ok: true },
          ].map((c) => (
            <div key={c.lbl} className="rounded-md border border-line bg-surface-2/40 px-2 py-1.5">
              <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">{c.lbl}</div>
              <div className="mono-num text-[12px] text-green">{c.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Integrations() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3">
        <h3 className="text-[13px] font-medium">Integrations</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">paging providers + chat ops</div>
      </div>

      <div className="grid grid-cols-2 gap-px bg-line">
        <Integration
          name="PagerDuty"
          status="ok"
          detail="Connected as workspace · 12 pages last 7d"
          tags={["primary", "voice + SMS", "v2 events"]}
        />
        <Integration
          name="Opsgenie"
          status="off"
          detail="Disconnected"
          tags={["fallback"]}
        />
        <Integration
          name="Twilio"
          status="ok"
          detail="+1 (415) 555-0142 · verified"
          tags={["voice", "SMS"]}
        />
        <Integration
          name="Slack /pager"
          status="ok"
          detail="In #incidents and #inc-2147"
          tags={["chat ops", "DM"]}
        />
      </div>

      <div className="border-t border-line bg-surface-2/40 px-5 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">slack /pager preview</div>
        <pre className="mt-1.5 overflow-x-auto rounded-md border border-line bg-canvas/60 px-3 py-2 font-mono text-[11px] leading-relaxed text-fg">
{`/pager perkinsjr "auth-api 5xx on bom1" --sev=1
> Page sent · ETA ack 1m`}
        </pre>
      </div>
    </div>
  );
}

function Integration({ name, status, detail, tags }: { name: string; status: "ok" | "off"; detail: string; tags: string[] }) {
  return (
    <div className="bg-surface px-5 py-3.5">
      <div className="flex items-center gap-2">
        <span className={`size-1.5 rounded-full ${status === "ok" ? "bg-green" : "bg-fg-dim"}`} />
        <span className="text-[13px] font-medium text-fg">{name}</span>
        <span className={`ml-auto font-mono text-[9.5px] uppercase tracking-wider ${status === "ok" ? "text-green" : "text-fg-dim"}`}>
          {status === "ok" ? "connected" : "off"}
        </span>
      </div>
      <div className="mt-1 text-[11px] text-fg-muted">{detail}</div>
      <div className="mt-2 flex flex-wrap gap-1">
        {tags.map((t) => (
          <span key={t} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
