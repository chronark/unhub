import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/incident")({
  component: IncidentPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  michael: "https://avatars.githubusercontent.com/u/148160799?v=4",
};

function IncidentPage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <PageHeader />
      <HeroImpact />
      <ResponseSection />
      <TimelineSection />
      <ImpactSection />
      <FollowupSection />
    </div>
  );
}

/* =========================================================================
   EYEBROW
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </div>
  );
}

/* =========================================================================
   PAGE HEADER
   ========================================================================= */

function PageHeader() {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/incidents">Incidents</Link>
        <span className="text-fg-dim">/</span>
        <span className="font-mono text-fg">inc-2147</span>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-red/40 bg-red/[0.08] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-red">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-red" />
            </span>
            SEV1 active
          </span>
          <span className="font-mono text-[12px] text-fg-dim mono-num">10:28 UTC · 14m ago</span>
        </div>

        <h1 className="max-w-3xl text-[34px] font-semibold leading-[1.05] tracking-tight text-fg">
          auth-api 5xx spike on <code className="font-mono text-amber">bom1</code>
        </h1>

        <p className="max-w-2xl text-[16px] leading-relaxed text-fg-muted">
          Sync DNS lookup in <code className="font-mono text-fg">v1.42.3</code> queued under
          load in Mumbai. Traffic drained, rollback in progress, monitoring before resolved.
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[13px] text-fg-muted">
          <span className="inline-flex items-center gap-2">
            <img src={AV.perkinsjr} alt="perkinsjr" className="!size-5" />
            <span className="text-fg">perkinsjr</span>
            <span className="text-fg-dim">commander</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <img src={AV.chronark} alt="chronark" className="!size-5" />
            <span className="text-fg">chronark</span>
            <span className="text-fg-dim">comms</span>
          </span>
          <a href="#" className="font-mono text-cyan hover:underline">#inc-2147</a>
          <a href="#" className="font-mono text-fg-muted hover:text-fg">SUP-2147</a>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3.5 py-2 text-[13px] font-medium text-amber hover:bg-amber/[0.12]">
            Mark mitigated
          </button>
          <button className="rounded-md border border-green/40 bg-green/[0.06] px-3.5 py-2 text-[13px] font-medium text-green hover:bg-green/[0.12]">
            Mark resolved
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] text-fg hover:bg-surface-2">
            Post update
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] text-fg hover:bg-surface-2">
            Page someone
          </button>
          <span className="ml-auto inline-flex items-center gap-2 font-mono text-[11px] text-fg-dim">
            <span className="size-1.5 rounded-full bg-cyan" />
            live · 8 watching
          </span>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO IMPACT — single primary insight
   ========================================================================= */

function HeroImpact() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Current impact</Eyebrow>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        <div className="md:col-span-2 flex flex-col gap-3">
          <div className="flex items-baseline gap-3">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tight text-red">412</span>
            <span className="text-[16px] text-fg-muted">customers affected</span>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-fg-muted">
            <strong className="mono-num text-fg">2.3k</strong> failed verifications on{" "}
            <code className="font-mono text-amber">bom1</code> · error rate{" "}
            <strong className="mono-num text-red">12.4%</strong> vs baseline 0.2%.
          </p>
        </div>
        <div className="flex flex-col justify-end gap-6 border-l border-line pl-6 md:gap-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Error rate · last 5m</div>
            <ErrorRateChart />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
        <StatCell
          label="Error budget burn"
          value="38%"
          tone="red"
          sub="of monthly · projected 46% if > 30m"
        />
        <StatCell
          label="Cost of downtime"
          value="$1.8k"
          tone="amber"
          sub="SLA credits estimate"
        />
        <StatCell
          label="Regions affected"
          value="1 / 4"
          tone="amber"
          sub="bom1 · iad lhr gru healthy"
        />
      </div>
    </section>
  );
}

function StatCell({
  label,
  value,
  tone,
  sub,
}: {
  label: string;
  value: string;
  tone: "red" | "amber" | "green";
  sub: string;
}) {
  const toneCls = tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-green";
  return (
    <div className="flex flex-col gap-2 bg-surface px-6 py-5">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className={`mono-num text-[28px] font-semibold tracking-tight ${toneCls}`}>{value}</div>
      <div className="text-[13px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   RESPONSE SECTION — roster + linked resources, breathing
   ========================================================================= */

function ResponseSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-baseline justify-between">
        <Eyebrow>Response</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">8 people on call</span>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <Roster />
        <LinkedResources />
      </div>
    </section>
  );
}

function Roster() {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-[18px] font-medium text-fg">Roster</h2>
      <div className="flex flex-col gap-px overflow-hidden rounded-xl border border-line bg-line">
        <RosterRow
          av={AV.perkinsjr}
          name="perkinsjr"
          role="commander"
          tone="red"
          meta="on call · joined 13m ago"
        />
        <RosterRow
          av={AV.chronark}
          name="chronark"
          role="comms"
          tone="cyan"
          meta="customer-comms · joined 11m"
        />
        <RosterRow
          av={AV.ogzhan}
          name="ogzhanolguncu"
          role="SME"
          tone="neutral"
          meta="gateway · joined 9m"
        />
        <RosterRow
          av={AV.flo}
          name="Flo4604"
          role="SME"
          tone="neutral"
          meta="postgres · joined 7m"
        />
      </div>

      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2 text-[13px] text-fg-muted">
          <div className="flex -space-x-1.5">
            <img src={AV.michael} alt="" className="!size-6 ring-2 ring-canvas" />
            <img src={AV.chronark} alt="" className="!size-6 ring-2 ring-canvas" style={{ filter: "hue-rotate(40deg)" }} />
            <img src={AV.perkinsjr} alt="" className="!size-6 ring-2 ring-canvas" style={{ filter: "hue-rotate(80deg)" }} />
            <span className="grid !size-6 place-items-center rounded-full border border-line-strong bg-surface-2 ring-2 ring-canvas font-mono text-[10px] text-fg-dim">
              +1
            </span>
          </div>
          <span>4 observers</span>
        </div>
        <button className="rounded-md border border-dashed border-line-strong px-3 py-1.5 font-mono text-[11px] text-fg-muted hover:border-cyan/40 hover:text-cyan">
          Page someone
        </button>
      </div>
    </div>
  );
}

function RosterRow({
  av,
  name,
  role,
  tone,
  meta,
}: {
  av: string;
  name: string;
  role: string;
  tone: "red" | "cyan" | "neutral";
  meta: string;
}) {
  const toneCls =
    tone === "red"
      ? "border-red/30 bg-red/[0.05] text-red"
      : tone === "cyan"
        ? "border-cyan/30 bg-cyan/[0.05] text-cyan"
        : "border-line-strong bg-surface-2 text-fg-muted";
  return (
    <div className="flex items-center gap-4 bg-surface px-5 py-4">
      <img src={av} alt={name} className="!size-9" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[14px] font-medium text-fg">{name}</span>
          <span className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${toneCls}`}>
            {role}
          </span>
        </div>
        <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{meta}</div>
      </div>
    </div>
  );
}

function LinkedResources() {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-[18px] font-medium text-fg">Linked resources</h2>

      <div className="flex flex-col gap-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Suspect deploy</div>
          <Link
            to="/v2/deploy"
            className="mt-3 block rounded-xl border border-red/30 bg-red/[0.04] px-5 py-4 hover:bg-red/[0.08]"
          >
            <div className="flex items-center gap-2">
              <span className="rounded border border-red/40 bg-red/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">
                suspect
              </span>
              <span className="font-mono text-[14px] font-medium text-fg">v1.42.3</span>
            </div>
            <div className="mt-1.5 text-[13px] text-fg-muted">
              deployed <strong className="text-fg">22m ago</strong> by chronark
            </div>
            <div className="mt-1 font-mono text-[11px] text-cyan">Open in /deploy</div>
          </Link>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Affected services</div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="rounded-md border border-red/30 bg-red/[0.05] px-2.5 py-1 font-mono text-[12px] text-red">auth-api</span>
            <span className="rounded-md border border-amber/30 bg-amber/[0.04] px-2.5 py-1 font-mono text-[12px] text-amber">mail-service</span>
            <span className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 font-mono text-[12px] text-fg-dim">+downstream</span>
          </div>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Linked alerts</div>
          <div className="mt-3 flex flex-col gap-px overflow-hidden rounded-xl border border-line bg-line">
            {[
              { name: "auth-api · err-rate", sev: "red" as const, ts: "14m ago" },
              { name: "auth-api · p99 latency", sev: "red" as const, ts: "13m ago" },
              { name: "mail-service · queue depth", sev: "amber" as const, ts: "9m ago" },
            ].map((a) => (
              <Link
                key={a.name}
                to="/v2/alert"
                className="flex items-center gap-3 bg-surface px-4 py-3 text-[13px] hover:bg-surface-2"
              >
                <span className={`size-1.5 rounded-full ${a.sev === "red" ? "bg-red" : "bg-amber"}`} />
                <span className="truncate font-mono text-[12.5px] text-fg">{a.name}</span>
                <span className="ml-auto font-mono text-[11px] text-fg-dim">{a.ts}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   TIMELINE SECTION
   ========================================================================= */

type EventKind =
  | "alert"
  | "page"
  | "join"
  | "comment"
  | "mitigation"
  | "status-public"
  | "deploy-link"
  | "annotation"
  | "comms"
  | "auto";

type TimelineEvent = {
  ts: string;
  kind: EventKind;
  actor?: { name: string; av?: string };
  title: React.ReactNode;
  body?: React.ReactNode;
  audience?: "internal" | "customer" | "public";
};

const EVENTS: TimelineEvent[] = [
  {
    ts: "10:28:14",
    kind: "alert",
    actor: { name: "auto · sentry" },
    title: <><strong className="text-fg">Alert fired</strong> · auth-api err-rate <code className="font-mono text-red">{">"} 5%</code> on <code className="font-mono text-amber">bom1</code></>,
    body: <span>Threshold tripped: 12.4% over 60s window. Tags: <code className="font-mono text-fg-dim">svc=auth-api region=bom1 env=prod</code>.</span>,
  },
  {
    ts: "10:28:18",
    kind: "page",
    actor: { name: "PagerDuty" },
    title: <>Paged <strong className="text-fg">perkinsjr</strong> (primary on-call) via <span className="font-mono text-cyan">SMS + voice</span></>,
    body: <span>Escalation policy <code className="font-mono text-fg-muted">auth-api default</code> · ack within 5min or escalate.</span>,
  },
  {
    ts: "10:29:42",
    kind: "join",
    actor: { name: "perkinsjr", av: AV.perkinsjr },
    title: <>Acknowledged page · joined as <strong className="text-fg">commander</strong></>,
    body: <span>Ack lag <strong className="mono-num text-green">1m 28s</strong>. Took commander role.</span>,
  },
  {
    ts: "10:30:11",
    kind: "auto",
    actor: { name: "Unkey · auto" },
    title: <>Created Slack room <code className="font-mono text-cyan">#inc-2147</code> and Linear ticket <code className="font-mono text-fg-muted">SUP-2147</code></>,
  },
  {
    ts: "10:31:04",
    kind: "join",
    actor: { name: "chronark", av: AV.chronark },
    title: <>Joined as <strong className="text-fg">communications lead</strong></>,
  },
  {
    ts: "10:31:48",
    kind: "comment",
    actor: { name: "perkinsjr", av: AV.perkinsjr },
    title: <>Comment</>,
    body: (
      <div className="space-y-2 text-fg">
        <p>
          Looking at the suspect deploy <code className="font-mono text-amber">v1.42.3</code> shipped 22m ago.
          Errors started right when the canary hit 100% in bom1. The other regions look clean —
          rolling traffic out of bom1 is the safest first move.
        </p>
        <p>
          Reading the diff now to see if there's a hot-fix or if we just roll back.
        </p>
      </div>
    ),
  },
  {
    ts: "10:32:18",
    kind: "annotation",
    title: <><strong className="text-fg">Error rate</strong> climbed 0.4% → 12.4% on bom1 between 10:28 and 10:32</>,
    body: <ErrorRateChart />,
  },
  {
    ts: "10:33:42",
    kind: "join",
    actor: { name: "ogzhanolguncu", av: AV.ogzhan },
    title: <>Paged in as <strong className="text-fg">SME</strong> · gateway</>,
  },
  {
    ts: "10:34:06",
    kind: "comment",
    actor: { name: "ogzhanolguncu", av: AV.ogzhan },
    title: <>Comment</>,
    body: (
      <div className="space-y-2 text-fg">
        <p>The new code path in <code className="font-mono text-cyan">v1.42.3</code> calls a sync DNS resolver inline:</p>
        <CodeBlock>
{`// auth-api · src/middleware/identity.rs
let host = std::net::ToSocketAddrs::to_socket_addrs(
    &(cfg.upstream.as_str(), cfg.port)
)?.next().ok_or(Error::DnsResolve)?; // <- blocking DNS in async path`}
        </CodeBlock>
        <p>
          The sync DNS lookup is queueing under load. p99 went from 38ms → 412ms in 90s. Same change
          worked fine in iad/lhr because the resolver is local; bom1 hits the upstream resolver over WAN.
        </p>
      </div>
    ),
  },
  {
    ts: "10:35:11",
    kind: "mitigation",
    actor: { name: "chronark", av: AV.chronark },
    title: <><strong className="text-fg">Drained bom1 traffic</strong> · routed to lhr1 + iad1</>,
    body: <span>Traffic shift completed in <strong className="mono-num text-green">2.7s</strong>. Affected users: ~412. Auto-mitigation engaged: <code className="font-mono text-cyan">edge.failover=on</code>.</span>,
  },
  {
    ts: "10:36:00",
    kind: "status-public",
    actor: { name: "chronark", av: AV.chronark },
    title: <>Posted public status update · <strong className="text-fg">Investigating</strong></>,
    body: (
      <div className="rounded-md border border-cyan/20 bg-cyan/[0.03] px-4 py-3 text-[13px] text-fg-muted">
        <div className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">audience · public-status</div>
        We're investigating elevated error rates on the auth-api in our Mumbai (bom1) region.
        Customers may see <code className="font-mono text-fg">5xx</code> on key verification.
        Other regions are unaffected.
      </div>
    ),
    audience: "public",
  },
  {
    ts: "10:37:42",
    kind: "comms",
    actor: { name: "chronark", av: AV.chronark },
    title: <>Sent customer comms · <strong className="text-fg">6 enterprise customers</strong></>,
    body: <span>Direct Slack DM with <code className="font-mono text-fg-muted">fireworks-ai</code>, <code className="font-mono text-fg-muted">cal.com</code>, <code className="font-mono text-fg-muted">midday</code>, <code className="font-mono text-fg-muted">dub</code>, <code className="font-mono text-fg-muted">papermark</code>, <code className="font-mono text-fg-muted">trigger.dev</code>. Template <code className="font-mono text-cyan">enterprise-incident-active</code>.</span>,
  },
  {
    ts: "10:38:14",
    kind: "comment",
    actor: { name: "Flo4604", av: AV.flo },
    title: <>Comment</>,
    body: (
      <div className="space-y-2 text-fg">
        <p>Verified: postgres replicas in iad/lhr are fine. The issue is purely in the auth-api binary.</p>
        <p className="text-fg-muted">+1 to rollback. Hot-fix would take 15m+ to ship and we're already bleeding errors.</p>
      </div>
    ),
  },
  {
    ts: "10:39:18",
    kind: "deploy-link",
    actor: { name: "perkinsjr", av: AV.perkinsjr },
    title: <>Triggered rollback · <code className="font-mono text-amber">v1.42.3</code> → <code className="font-mono text-fg">v1.42.2</code></>,
    body: (
      <Link to="/v2/deploy" className="block rounded-md border border-line bg-surface-2/40 px-4 py-3 hover:bg-surface-2">
        <div className="flex items-center gap-2">
          <span className="rounded border border-red/40 bg-red/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">rollback</span>
          <span className="font-mono text-[12.5px] text-fg">v1.42.2</span>
          <span className="ml-auto font-mono text-[11px] text-cyan">/deploy</span>
        </div>
        <div className="mt-1.5 font-mono text-[11px] text-fg-muted">
          target: auth-api · all 4 regions · build cached · ETA 1m 18s
        </div>
      </Link>
    ),
  },
  {
    ts: "10:40:42",
    kind: "annotation",
    title: <>Rollback complete · <code className="font-mono text-green">v1.42.2</code> live in 4 regions</>,
    body: <span>Build skipped (cached) · traffic shift 0 → 100% in 2.4s · health checks green.</span>,
  },
  {
    ts: "10:41:04",
    kind: "annotation",
    title: <><strong className="text-fg">Error rate</strong> dropped 12.4% → 0.6% in bom1 · still elevated vs baseline (0.2%)</>,
    body: <ErrorRateChart recovering />,
  },
  {
    ts: "10:41:38",
    kind: "comment",
    actor: { name: "ogzhanolguncu", av: AV.ogzhan },
    title: <>Comment</>,
    body: (
      <div className="space-y-2 text-fg">
        <p>
          Cleanly recovered. I'll start a fix branch tonight that moves the resolver to{" "}
          <code className="font-mono text-cyan">tokio::net::lookup_host</code> with a 1s timeout
          and a circuit breaker. Will write a small repro test before reshipping.
        </p>
        <p className="text-fg-muted">Calling postgres-vendor stand-down on the secondary page.</p>
      </div>
    ),
  },
  {
    ts: "10:42:10",
    kind: "status-public",
    actor: { name: "chronark", av: AV.chronark },
    title: <>Posted public status update · <strong className="text-amber">Monitoring</strong></>,
    body: (
      <div className="rounded-md border border-amber/20 bg-amber/[0.03] px-4 py-3 text-[13px] text-fg-muted">
        <div className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-amber">audience · public-status</div>
        Mitigation deployed. Error rates are back to normal. We're monitoring before declaring resolved.
      </div>
    ),
    audience: "public",
  },
];

function TimelineSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-baseline justify-between">
        <Eyebrow>Timeline</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">{EVENTS.length} events</span>
      </div>

      <h2 className="text-[18px] font-medium text-fg">What happened, in order</h2>

      <div className="relative">
        <div className="absolute left-[78px] top-2 bottom-2 w-px bg-line" aria-hidden />
        <ol className="flex flex-col gap-4">
          {EVENTS.map((e, i) => (
            <Row key={i} e={e} />
          ))}
        </ol>
      </div>

      <UpdateComposerCard />
    </section>
  );
}

function Row({ e }: { e: TimelineEvent }) {
  const { dot, ring } = kindStyle(e.kind);
  return (
    <li className="relative grid grid-cols-[78px_24px_1fr] items-start gap-0">
      <div className="pt-2.5 pr-4 text-right">
        <div className="font-mono text-[11px] text-fg-dim mono-num">{e.ts}</div>
      </div>
      <div className="relative flex h-full justify-center pt-3.5">
        <span className={`relative z-10 size-2.5 rounded-full ${dot} ${ring}`} />
      </div>
      <div className="rounded-lg px-1 py-1.5">
        <div className="flex flex-wrap items-center gap-2 text-[13.5px]">
          {kindBadge(e.kind)}
          {e.actor && (
            <span className="inline-flex items-center gap-1.5">
              {e.actor.av ? (
                <img src={e.actor.av} alt={e.actor.name} className="!size-5" />
              ) : (
                <span className="grid size-5 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[8px] text-fg-dim">·</span>
              )}
              <span className="font-medium text-fg">{e.actor.name}</span>
            </span>
          )}
          <span className="text-fg-muted">{e.title}</span>
        </div>
        {e.body && <div className="mt-2.5 max-w-2xl text-[13px] leading-relaxed text-fg-muted">{e.body}</div>}
      </div>
    </li>
  );
}

function kindStyle(k: EventKind) {
  switch (k) {
    case "alert":
    case "page":
      return { dot: "bg-red", ring: "ring-3 ring-red/15 [box-shadow:0_0_8px_rgba(248,113,113,0.4)]" };
    case "mitigation":
    case "deploy-link":
      return { dot: "bg-green", ring: "ring-3 ring-green/15" };
    case "status-public":
    case "comms":
      return { dot: "bg-cyan", ring: "ring-2 ring-cyan/15" };
    case "annotation":
      return { dot: "bg-amber", ring: "ring-2 ring-amber/15" };
    case "join":
    case "auto":
      return { dot: "bg-fg-muted", ring: "ring-2 ring-line" };
    case "comment":
    default:
      return { dot: "bg-fg-dim", ring: "ring-2 ring-line" };
  }
}

function kindBadge(k: EventKind) {
  const map: Record<EventKind, { l: string; cls: string }> = {
    alert: { l: "alert", cls: "border-red/40 bg-red/[0.06] text-red" },
    page: { l: "page", cls: "border-red/40 bg-red/[0.06] text-red" },
    join: { l: "join", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    comment: { l: "comment", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    mitigation: { l: "mitigation", cls: "border-green/40 bg-green/[0.06] text-green" },
    "status-public": { l: "status update", cls: "border-cyan/40 bg-cyan/[0.06] text-cyan" },
    "deploy-link": { l: "rollback", cls: "border-amber/40 bg-amber/[0.06] text-amber" },
    annotation: { l: "auto", cls: "border-amber/30 bg-amber/[0.04] text-amber" },
    comms: { l: "customer comms", cls: "border-cyan/40 bg-cyan/[0.06] text-cyan" },
    auto: { l: "auto", cls: "border-line-strong bg-surface-2 text-fg-muted" },
  };
  const m = map[k];
  return (
    <span className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${m.cls}`}>
      {m.l}
    </span>
  );
}

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-md border border-line bg-canvas/60 px-4 py-3 font-mono text-[12px] leading-relaxed text-fg">
      {children}
    </pre>
  );
}

function ErrorRateChart({ recovering }: { recovering?: boolean }) {
  const path = recovering
    ? "M0,30 L20,28 L40,32 L60,8 L80,6 L100,28 L120,40 L140,42 L160,42"
    : "M0,40 L20,40 L40,38 L60,36 L80,32 L100,18 L120,8 L140,6 L160,4";
  const baseline = "M0,42 L160,42";
  return (
    <div className="mt-2">
      <svg className="h-16 w-full" viewBox="0 0 160 50" preserveAspectRatio="none">
        <path d={baseline} stroke="var(--color-fg-dim)" strokeWidth="0.6" strokeDasharray="2 3" fill="none" />
        <path d={path} stroke={recovering ? "var(--color-green)" : "var(--color-red)"} strokeWidth="1.4" fill="none" />
        <path d={`${path} L160,50 L0,50 Z`} fill={recovering ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)"} />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>-5m</span>
        <span>now</span>
      </div>
    </div>
  );
}

function UpdateComposerCard() {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-cyan/25 bg-cyan/[0.02]">
      <div className="border-b border-cyan/15 bg-cyan/[0.04] px-5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">Add update</span>
          <span className="font-mono text-[11px] text-fg-dim">posts to timeline + notifies channel</span>
        </div>
      </div>
      <textarea
        rows={3}
        defaultValue="Mitigation deployed. Error rates back to baseline in bom1. Monitoring before resolved."
        className="w-full resize-none bg-transparent px-5 py-4 text-[13.5px] text-fg placeholder:text-fg-dim focus:outline-none"
      />
      <div className="flex flex-wrap items-center gap-3 border-t border-cyan/15 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">severity</span>
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px] font-mono text-[11px]">
            {["mitigated", "monitoring", "resolved"].map((s, i) => (
              <button key={s} className={`rounded px-2 py-0.5 ${i === 1 ? "bg-amber/[0.08] text-amber" : "text-fg-muted hover:text-fg"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">visibility</span>
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px] font-mono text-[11px]">
            {["internal", "customer", "public-status"].map((s, i) => (
              <button key={s} className={`rounded px-2 py-0.5 ${i === 2 ? "bg-cyan/[0.08] text-cyan" : "text-fg-muted hover:text-fg"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <button className="ml-auto rounded-md border border-cyan bg-cyan px-4 py-1.5 text-[12.5px] font-semibold text-canvas hover:bg-cyan/90">
          Post update
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   IMPACT SECTION — affected customers + SLO
   ========================================================================= */

function ImpactSection() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Customer impact</Eyebrow>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <AffectedCustomers />
        <SloImpact />
      </div>
    </section>
  );
}

function AffectedCustomers() {
  const cs = [
    { name: "fireworks-ai", fails: 412, plan: "enterprise" },
    { name: "cal.com", fails: 218, plan: "enterprise" },
    { name: "midday", fails: 184, plan: "enterprise" },
    { name: "dub", fails: 142, plan: "pro" },
    { name: "papermark", fails: 89, plan: "enterprise" },
    { name: "trigger.dev", fails: 64, plan: "pro" },
  ];
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[18px] font-medium text-fg">Top affected customers</h2>
        <span className="font-mono text-[11px] text-fg-dim">412 total · top 6 shown</span>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-line text-fg-dim">
            <th className="py-2 pr-4 font-mono text-[10px] font-normal uppercase tracking-[0.14em]">Customer</th>
            <th className="py-2 pr-4 font-mono text-[10px] font-normal uppercase tracking-[0.14em]">Plan</th>
            <th className="py-2 pr-4 text-right font-mono text-[10px] font-normal uppercase tracking-[0.14em]">Failed verifications</th>
            <th className="py-2 text-right font-mono text-[10px] font-normal uppercase tracking-[0.14em]"></th>
          </tr>
        </thead>
        <tbody>
          {cs.map((c) => (
            <tr key={c.name} className="border-b border-line last:border-b-0 hover:bg-surface-2/30">
              <td className="py-3.5 pr-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-md border border-line-strong bg-surface-2 font-mono text-[11px] uppercase text-fg-muted">
                    {c.name.slice(0, 1)}
                  </span>
                  <span className="text-[13.5px] text-fg">{c.name}</span>
                </div>
              </td>
              <td className="py-3.5 pr-4">
                <span
                  className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${
                    c.plan === "enterprise"
                      ? "border-cyan/30 bg-cyan/[0.04] text-cyan"
                      : "border-line-strong bg-surface-2 text-fg-muted"
                  }`}
                >
                  {c.plan}
                </span>
              </td>
              <td className="py-3.5 pr-4 text-right">
                <span className="mono-num text-[13.5px] text-red">{c.fails}</span>
              </td>
              <td className="py-3.5 text-right">
                <button className="rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">
                  Notify
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <CommsTemplates />
    </div>
  );
}

function SloImpact() {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-[18px] font-medium text-fg">SLO impact</h2>

      <div className="rounded-xl border border-amber/25 bg-amber/[0.02] px-6 py-6">
        <div className="flex items-baseline gap-2.5">
          <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-amber">38%</span>
          <span className="text-[14px] text-fg-muted">of monthly budget</span>
        </div>
        <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-surface-2">
          <span className="block bg-amber" style={{ width: "38%" }} />
          <span className="block bg-amber/40" style={{ width: "8%" }} />
        </div>
        <div className="mt-2 font-mono text-[11px] text-fg-dim">
          used 38% · projected 46% if {">"} 30m
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-amber/15 pt-5">
          <SloStat label="Target" value="99.95%" tone="fg" />
          <SloStat label="Current" value="99.91%" tone="amber" />
          <SloStat label="Slip days" value="12" tone="fg" />
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <Eyebrow>Blast radius</Eyebrow>
        <div className="mt-3 flex flex-col gap-2.5 text-[13px]">
          <ImpactRow k="Traffic affected" v={<><strong className="mono-num text-red">18%</strong> · ~2.3k req/min</>} />
          <ImpactRow k="Cost of downtime" v={<>~<strong className="mono-num text-red">$1,840</strong> est. SLA credits</>} />
          <ImpactRow k="Revenue at risk" v={<>~<strong className="mono-num text-amber">$8.4k</strong> if {">"} 30m</>} />
        </div>
      </div>
    </div>
  );
}

function SloStat({ label, value, tone }: { label: string; value: string; tone: "fg" | "amber" }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className={`mt-1.5 mono-num text-[16px] ${tone === "amber" ? "text-amber" : "text-fg"}`}>{value}</div>
    </div>
  );
}

function ImpactRow({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">{k}</span>
      <span className="text-right text-fg">{v}</span>
    </div>
  );
}

function CommsTemplates() {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <div className="flex items-baseline justify-between">
        <Eyebrow>Comms templates</Eyebrow>
        <span className="font-mono text-[11px] text-cyan">enterprise-incident-monitoring</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          "enterprise-incident-active",
          "enterprise-incident-monitoring",
          "enterprise-incident-resolved",
          "public-status-investigating",
        ].map((t) => (
          <button
            key={t}
            className="rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5 font-mono text-[11.5px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   FOLLOWUP SECTION
   ========================================================================= */

function FollowupSection() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Follow-up</Eyebrow>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-surface px-6 py-5">
          <h3 className="text-[16px] font-medium text-fg">Postmortem</h3>
          <p className="mt-2 max-w-md text-[13px] text-fg-muted">
            Auto-creates a draft and invites the roster. Locked until the incident is resolved.
          </p>
          <button
            disabled
            className="mt-4 cursor-not-allowed rounded-md border border-line-strong bg-surface-2 px-4 py-2 text-[13px] font-medium text-fg-dim"
          >
            Schedule postmortem
          </button>
        </div>

        <div className="rounded-xl border border-line bg-surface px-6 py-5">
          <h3 className="text-[16px] font-medium text-fg">Channel</h3>
          <p className="mt-2 text-[13px] text-fg-muted">
            Chat is bridged to <code className="font-mono text-cyan">#inc-2147</code>.
            <span className="ml-1 inline-flex items-center gap-1.5 text-fg-dim">
              <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
              ogzhanolguncu is typing
            </span>
          </p>
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-line-strong bg-canvas px-3 py-2 focus-within:border-cyan/40">
            <input
              placeholder="Comment in #inc-2147"
              className="flex-1 bg-transparent text-[13px] text-fg placeholder:text-fg-dim focus:outline-none"
            />
            <button className="rounded-md border border-cyan bg-cyan px-3 py-1 font-mono text-[11px] font-semibold text-canvas hover:bg-cyan/90">
              Send
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
