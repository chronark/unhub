import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/oncall")({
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
    <div className="space-y-12 pb-16">
      <Header />
      <Hero />
      <HealthSection />
      <ScheduleSection />
      <EscalationSection />
      <RecentPagesSection />
      <ToolsSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-2">
      <div className="mb-3 flex items-center gap-2 font-mono text-[11px] text-fg-dim">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span>/</span>
        <Link to="/v2/incidents" className="hover:text-fg">Incidents</Link>
        <span>/</span>
        <span className="text-fg-muted">On-call</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">On-call &amp; paging</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Two active rotations route alerts to the right engineer in seconds. Right now, perkinsjr is on call.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Calendar export
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            New rotation
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Page someone
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — currently on call
   ========================================================================= */

function Hero() {
  return (
    <section>
      <Eyebrow>On call right now</Eyebrow>
      <div className="rounded-2xl border border-line bg-surface px-8 py-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[auto_1fr] lg:items-center">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img src={AV.perkinsjr} alt="perkinsjr" className="!size-20 ring-2 ring-line-strong" />
              <span className="absolute -bottom-0.5 -right-0.5 flex size-4">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-50" />
                <span className="relative inline-flex size-4 rounded-full bg-green ring-2 ring-surface" />
              </span>
            </div>
            <div>
              <div className="text-[32px] font-semibold leading-none tracking-tighter">perkinsjr</div>
              <div className="mt-2 text-[14px] text-fg-muted">Primary on-call · auth-api default rotation</div>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-fg-dim">
                <span>+1 (415) 555-0142</span>
                <span>perkins@unkey.com</span>
                <span>@perkinsjr</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-6 lg:items-end">
            <div className="grid grid-cols-3 gap-8 lg:text-right">
              <HeroStat label="Shift ends" value="2d 14h" sub="Fri 10:00 UTC" />
              <HeroStat label="Pages this shift" value="3" sub="2 acked · 1 escalated" />
              <HeroStat label="Rotation" value="Week 8" sub="of 12" />
            </div>
            <div className="flex gap-2 lg:justify-end">
              <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
                Override shift
              </button>
              <button className="rounded-md border border-red bg-red px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-red/90">
                Page perkinsjr
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className="mono-num mt-1.5 text-[28px] font-semibold leading-none tracking-tighter text-fg">{value}</div>
      {sub && <div className="mt-1.5 font-mono text-[11px] text-fg-muted">{sub}</div>}
    </div>
  );
}

/* =========================================================================
   HEALTH — fewer, larger KPIs
   ========================================================================= */

function HealthSection() {
  return (
    <section>
      <Eyebrow>Health · 7 days</Eyebrow>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <BigStat
          label="Pages received"
          value="12"
          delta="18% lower than last week"
          tone="green"
        />
        <BigStat
          label="MTTA · p50"
          value="4m 32s"
          delta="Target under 5m"
          tone="green"
        />
        <BigStat
          label="Escalations"
          value="1"
          delta="Primary missed ack"
          tone="amber"
        />
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  delta,
  tone,
}: {
  label: string;
  value: string;
  delta: string;
  tone: "green" | "amber" | "neutral";
}) {
  const toneCls =
    tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : "text-fg-muted";
  return (
    <div className="bg-surface px-7 py-7">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter text-fg">{value}</div>
      <div className={`mt-3 text-[13px] ${toneCls}`}>{delta}</div>
    </div>
  );
}

/* =========================================================================
   SCHEDULE
   ========================================================================= */

const PEOPLE = {
  chronark: { name: "chronark", av: AV.chronark, color: "bg-cyan/20 border-cyan/40" },
  perkinsjr: { name: "perkinsjr", av: AV.perkinsjr, color: "bg-purple/20 border-purple/40" },
  ogzhan: { name: "ogzhanolguncu", av: AV.ogzhan, color: "bg-green/20 border-green/40" },
  flo: { name: "Flo4604", av: AV.flo, color: "bg-blue/20 border-blue/40" },
  michael: { name: "imeyer", av: AV.michael, color: "bg-amber/20 border-amber/40" },
};

function ScheduleSection() {
  const days = Array.from({ length: 14 }, (_, i) => i - 5);
  const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const primary: Array<keyof typeof PEOPLE> = [
    "chronark", "chronark", "chronark", "chronark", "chronark",
    "perkinsjr", "perkinsjr", "perkinsjr", "perkinsjr", "perkinsjr", "perkinsjr", "perkinsjr",
    "ogzhan", "ogzhan",
  ];
  const secondary: Array<keyof typeof PEOPLE> = [
    "michael", "michael", "michael", "michael", "michael",
    "flo", "flo", "flo", "flo", "flo", "flo", "flo",
    "michael", "michael",
  ];
  const overrides = new Set<number>([1]);

  return (
    <section>
      <SectionHead
        eyebrow="Schedule · two weeks"
        title="Primary and secondary rotations"
        meta="Drag any day to override"
        actions={
          <>
            <SectionAction>Add override</SectionAction>
            <SectionAction>Edit rotation</SectionAction>
          </>
        }
      />

      <div className="rounded-2xl border border-line bg-surface px-6 py-6">
        <div className="grid grid-cols-[110px_repeat(14,minmax(0,1fr))] gap-1.5 pb-3">
          <span />
          {days.map((d, i) => {
            const today = d === 0;
            const date = new Date();
            date.setDate(date.getDate() + d);
            const month = date.toLocaleString("en-US", { month: "short" });
            const dayN = date.getDate();
            return (
              <div key={i} className="text-center">
                <div className={`font-mono text-[10px] uppercase tracking-wider ${today ? "text-cyan" : "text-fg-dim"}`}>
                  {dayLabels[(date.getDay() + 6) % 7]}
                </div>
                <div className={`mono-num text-[11px] ${today ? "text-cyan font-semibold" : "text-fg-muted"}`}>
                  {month} {dayN}
                </div>
              </div>
            );
          })}
        </div>

        <Lane label="Primary" days={days} assignments={primary} overrides={new Set()} />
        <div className="my-2.5" />
        <Lane label="Secondary" days={days} assignments={secondary} overrides={overrides} />

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 font-mono text-[11px] text-fg-dim">
          {Object.values(PEOPLE).map((p) => (
            <span key={p.name} className="inline-flex items-center gap-1.5">
              <span className={`size-2.5 rounded-sm ${p.color}`} />
              {p.name}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm border border-amber/60 bg-[repeating-linear-gradient(45deg,rgba(251,191,36,0.4)_0_3px,transparent_3px_6px)]" />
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
    <div className="grid grid-cols-[110px_repeat(14,minmax(0,1fr))] items-center gap-1.5">
      <span className="text-[12px] text-fg-muted">{label}</span>
      {days.map((d, i) => {
        const person = PEOPLE[assignments[i]];
        const today = d === 0;
        const override = overrides.has(i);
        return (
          <div
            key={i}
            className={`relative flex h-11 items-center justify-center rounded border ${person.color} ${today ? "ring-1 ring-cyan/50" : ""} ${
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

function EscalationSection() {
  const policies = [
    {
      name: "auth-api default",
      desc: "All auth-api alerts and SEV1+",
      ladder: [
        { ts: "0m", who: "Primary on-call", note: "perkinsjr · this week", av: AV.perkinsjr },
        { ts: "+5m", who: "Secondary on-call", note: "Flo4604 · this week", av: AV.flo },
        { ts: "+15m", who: "Engineering manager", note: "imeyer", av: AV.michael },
        { ts: "+30m", who: "CTO", note: "chronark", av: AV.chronark, last: true },
      ],
    },
    {
      name: "Webhook delivery",
      desc: "webhook-dispatcher · billing-worker",
      ladder: [
        { ts: "0m", who: "Primary on-call", note: "perkinsjr · this week", av: AV.perkinsjr },
        { ts: "+5m", who: "Secondary on-call", note: "Flo4604 · this week", av: AV.flo },
        { ts: "+10m", who: "CEO (only if SEV0)", note: "external · phone tree", last: true },
      ],
    },
    {
      name: "Storage incidents",
      desc: "postgres · KV · clickhouse",
      ladder: [
        { ts: "0m", who: "Primary db expert", note: "Flo4604", av: AV.flo },
        { ts: "+5m", who: "Secondary db expert", note: "ogzhanolguncu", av: AV.ogzhan },
        { ts: "+10m", who: "External on-call", note: "pg-vendor · phone tree", last: true },
      ],
    },
  ];

  return (
    <section>
      <SectionHead
        eyebrow="Escalation policies"
        title="Three ladders trigger when ack is missed"
        actions={<SectionAction>New policy</SectionAction>}
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        {policies.map((p) => (
          <div key={p.name} className="bg-surface px-6 py-6">
            <div className="text-[15px] font-medium text-fg">{p.name}</div>
            <div className="mt-1 font-mono text-[11px] text-fg-dim">{p.desc}</div>

            <div className="mt-5 space-y-3">
              {p.ladder.map((l, i) => (
                <div key={i} className="grid grid-cols-[44px_18px_1fr] items-center gap-3">
                  <span className="mono-num text-right font-mono text-[11px] text-fg-dim">{l.ts}</span>
                  <span className="relative flex justify-center">
                    <span className="absolute inset-0 flex justify-center">
                      {!l.last && <span className="mt-3 h-full w-px bg-line-strong" />}
                    </span>
                    <span className={`relative z-10 size-2.5 rounded-full ${i === 0 ? "bg-red" : "bg-fg-dim"}`} />
                  </span>
                  <div className="flex items-center gap-2">
                    {l.av ? (
                      <img src={l.av} alt={l.who} />
                    ) : (
                      <span className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[7px] text-fg-dim">·</span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] text-fg">{l.who}</div>
                      <div className="font-mono text-[10.5px] text-fg-dim">{l.note}</div>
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
   RECENT PAGES — slimmer table
   ========================================================================= */

function RecentPagesSection() {
  const rows = [
    { ts: "10:28:18", inc: "auth-api 5xx spike on bom1 (active)", incRef: "inc-2147" as const, who: "perkinsjr", av: AV.perkinsjr, ack: "1m 28s", channel: "PagerDuty", status: "acked" },
    { ts: "yesterday · 22:14", inc: "webhook delivery lag", incRef: null, who: "Flo4604", av: AV.flo, ack: "4m 12s", channel: "PagerDuty", status: "acked" },
    { ts: "yesterday · 14:08", inc: "billing-worker stripe webhook", incRef: null, who: "perkinsjr", av: AV.perkinsjr, ack: "—", channel: "PagerDuty", status: "no-ack" },
    { ts: "yesterday · 14:13", inc: "billing-worker stripe webhook (escalation)", incRef: null, who: "Flo4604", av: AV.flo, ack: "2m 06s", channel: "PagerDuty", status: "escalated" },
    { ts: "2d ago · 04:11", inc: "synthetic probe ssl·iad1", incRef: null, who: "perkinsjr", av: AV.perkinsjr, ack: "8m 42s", channel: "Slack /pager", status: "acked" },
    { ts: "3d ago · 11:42", inc: "auth-api err-rate", incRef: null, who: "perkinsjr", av: AV.perkinsjr, ack: "2m 18s", channel: "PagerDuty", status: "acked" },
    { ts: "3d ago · 22:08", inc: "manual page · oncall test", incRef: null, who: "perkinsjr", av: AV.perkinsjr, ack: "0m 42s", channel: "Slack /pager", status: "acked" },
    { ts: "4d ago · 18:24", inc: "ap-south-1 connectivity probe", incRef: "inc-2143" as const, who: "ogzhanolguncu", av: AV.ogzhan, ack: "3m 48s", channel: "PagerDuty", status: "acked" },
    { ts: "5d ago · 08:12", inc: "ch-lag analytics-ingestor", incRef: null, who: "Flo4604", av: AV.flo, ack: "5m 24s", channel: "PagerDuty", status: "acked" },
    { ts: "6d ago · 13:42", inc: "leaked-key scanner", incRef: null, who: "chronark", av: AV.chronark, ack: "1m 04s", channel: "Slack /pager", status: "acked" },
    { ts: "6d ago · 23:18", inc: "synthetic probe dns·gru1", incRef: null, who: "ogzhanolguncu", av: AV.ogzhan, ack: "12m 18s", channel: "PagerDuty", status: "acked" },
    { ts: "7d ago · 02:42", inc: "manual page · sev2 drill", incRef: null, who: "imeyer", av: AV.michael, ack: "1m 32s", channel: "Slack /pager", status: "acked" },
  ];

  return (
    <section>
      <SectionHead
        eyebrow="Recent pages"
        title="12 pages over the last seven days"
        meta="MTTA 4m 32s"
        actions={
          <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">Export</a>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[160px_1fr_180px_100px_90px] gap-4 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
          <span>time</span>
          <span>alert</span>
          <span>paged</span>
          <span className="text-right">ack</span>
          <span className="text-right">status</span>
        </div>
        {rows.map((r, i) => {
          const stCls =
            r.status === "no-ack" ? "text-red" : r.status === "escalated" ? "text-amber" : "text-green";
          return (
            <div
              key={i}
              className="grid grid-cols-[160px_1fr_180px_100px_90px] items-center gap-4 border-t border-line px-6 py-3.5 text-[13px] hover:bg-surface-2"
            >
              <span className="mono-num font-mono text-[11px] text-fg-dim">{r.ts}</span>
              <span className="min-w-0 truncate text-fg">
                {r.incRef ? (
                  <Link to="/v2/incident" className="hover:text-cyan">
                    {r.inc}
                  </Link>
                ) : (
                  r.inc
                )}
                <span className="ml-2 font-mono text-[10.5px] text-fg-dim">via {r.channel}</span>
              </span>
              <span className="flex items-center gap-2">
                <img src={r.av} alt={r.who} />
                <span className="truncate text-fg-muted">{r.who}</span>
              </span>
              <span className={`mono-num text-right font-mono text-[12px] ${r.status === "no-ack" ? "text-red" : "text-fg"}`}>
                {r.ack}
              </span>
              <span className={`text-right font-mono text-[11px] ${stCls}`}>{r.status}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   TOOLS — pager test + integrations
   ========================================================================= */

function ToolsSection() {
  return (
    <section>
      <Eyebrow>Reachability &amp; integrations</Eyebrow>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr]">
        <PagerTest />
        <Integrations />
      </div>
    </section>
  );
}

function PagerTest() {
  return (
    <div className="rounded-2xl border border-line bg-surface px-6 py-6">
      <div className="text-[15px] font-medium text-fg">Test page</div>
      <div className="mt-1 text-[13px] text-fg-muted">Verify your phone, voice, and Slack reach you.</div>

      <button className="mt-5 w-full rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-2.5 text-[13px] font-semibold text-cyan hover:bg-cyan/[0.1]">
        Send test page
      </button>

      <div className="mt-5 flex items-baseline justify-between border-t border-line pt-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Last test</div>
          <div className="mt-1 text-[13px] text-fg">7 days ago · all channels green</div>
        </div>
        <span className="font-mono text-[11px] text-green">healthy</span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-4">
        {[
          { lbl: "SMS", v: "1.2s" },
          { lbl: "Voice", v: "4.1s" },
          { lbl: "Slack DM", v: "0.4s" },
        ].map((c) => (
          <div key={c.lbl}>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">{c.lbl}</div>
            <div className="mono-num mt-1 text-[18px] font-semibold tracking-tighter text-green">{c.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Integrations() {
  return (
    <div className="rounded-2xl border border-line bg-surface">
      <div className="px-6 py-5">
        <div className="text-[15px] font-medium text-fg">Integrations</div>
        <div className="mt-1 text-[13px] text-fg-muted">Paging providers and chat ops.</div>
      </div>

      <div className="grid grid-cols-1 gap-px border-t border-line bg-line md:grid-cols-2">
        <Integration name="PagerDuty" status="ok" detail="Connected · 12 pages last 7d" tags={["primary", "voice + SMS"]} />
        <Integration name="Opsgenie" status="off" detail="Disconnected" tags={["fallback"]} />
        <Integration name="Twilio" status="ok" detail="+1 (415) 555-0142 · verified" tags={["voice", "SMS"]} />
        <Integration name="Slack /pager" status="ok" detail="In #incidents and #inc-2147" tags={["chat ops", "DM"]} />
      </div>

      <div className="border-t border-line px-6 py-5">
        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">Slack /pager preview</div>
        <pre className="mt-2 overflow-x-auto rounded-md border border-line bg-canvas/60 px-3 py-2.5 font-mono text-[12px] leading-relaxed text-fg">
{`/pager perkinsjr "auth-api 5xx on bom1" --sev=1
> Page sent · ETA ack 1m`}
        </pre>
      </div>
    </div>
  );
}

function Integration({ name, status, detail, tags }: { name: string; status: "ok" | "off"; detail: string; tags: string[] }) {
  return (
    <div className="bg-surface px-6 py-4">
      <div className="flex items-center gap-2">
        <span className={`size-1.5 rounded-full ${status === "ok" ? "bg-green" : "bg-fg-dim"}`} />
        <span className="text-[14px] font-medium text-fg">{name}</span>
        <span className={`ml-auto font-mono text-[10px] uppercase tracking-[0.14em] ${status === "ok" ? "text-green" : "text-fg-dim"}`}>
          {status === "ok" ? "connected" : "off"}
        </span>
      </div>
      <div className="mt-1.5 text-[12px] text-fg-muted">{detail}</div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span key={t} className="rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-dim">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-fg-dim">
      {children}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  meta,
  actions,
}: {
  eyebrow: string;
  title: string;
  meta?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-6">
      <div>
        <div className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-fg-dim">{eyebrow}</div>
        <div className="mt-2 flex items-baseline gap-3">
          <h2 className="text-[18px] font-medium tracking-tight text-fg">{title}</h2>
          {meta && <span className="text-[13px] text-fg-muted">{meta}</span>}
        </div>
      </div>
      {actions && <div className="flex shrink-0 gap-2">{actions}</div>}
    </div>
  );
}

function SectionAction({ children }: { children: React.ReactNode }) {
  return (
    <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
      {children}
    </button>
  );
}
