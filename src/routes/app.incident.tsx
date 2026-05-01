import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/incident")({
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
    <>
      <IncidentHeader />
      <ActionBar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr_320px]">
        <RosterPanel />
        <CenterColumn />
        <CustomerImpactPanel />
      </div>
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function IncidentHeader() {
  return (
    <section className="mb-3 flex flex-col gap-3 border-b border-line pb-4">
      <div className="flex items-center gap-2 text-xs text-fg-muted">
        <Link to="/app">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/app/incidents">Incidents</Link>
        <span className="text-fg-dim">/</span>
        <span className="font-mono text-fg">inc-2147</span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-md border border-red/40 bg-red/[0.08] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-red">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
            <span className="relative inline-flex size-2.5 rounded-full bg-red" />
          </span>
          SEV1 · ACTIVE
        </span>
        <h1 className="text-[24px] font-semibold leading-[1.1] tracking-tighter">
          auth-api 5xx spike on <code className="font-mono text-amber">bom1</code>
        </h1>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] text-fg-muted">
        <span>Started <strong className="text-fg">14m ago</strong> <span className="text-fg-dim mono-num">(10:28 UTC)</span></span>
        <span className="text-fg-dim">·</span>
        <span>Affecting <code className="font-mono text-amber">bom1</code></span>
        <span className="text-fg-dim">·</span>
        <span className="inline-flex items-center gap-1.5">
          <img src={AV.perkinsjr} alt="perkinsjr" />
          <span className="text-fg">perkinsjr</span>
          <span className="text-fg-dim">commander</span>
        </span>
        <span className="text-fg-dim">·</span>
        <a href="#" className="inline-flex items-center gap-1 font-mono text-cyan hover:underline">
          # inc-2147 <span className="text-fg-dim">slack</span>
        </a>
        <span className="text-fg-dim">·</span>
        <a href="#" className="inline-flex items-center gap-1 font-mono text-fg-muted hover:text-fg">
          SUP-2147 <span className="text-fg-dim">linear</span>
        </a>
      </div>
    </section>
  );
}

/* =========================================================================
   ACTION BAR
   ========================================================================= */

function ActionBar() {
  return (
    <section className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2">
      <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-1.5 text-xs font-semibold text-amber hover:bg-amber/[0.12]">
        Mark mitigated
      </button>
      <button className="rounded-md border border-green/40 bg-green/[0.06] px-3 py-1.5 text-xs font-semibold text-green hover:bg-green/[0.12]">
        Mark resolved
      </button>
      <span className="h-5 w-px bg-line" />
      <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
        ↗ Open status page
      </button>
      <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
        + Post update
      </button>
      <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
        Page someone
      </button>
      <span className="h-5 w-px bg-line" />
      <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:bg-surface-2 hover:text-fg">
        End war room
      </button>
      <span className="ml-auto inline-flex items-center gap-2 font-mono text-[10px] text-fg-dim">
        <span className="inline-flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-cyan" />
          live · 8 watching
        </span>
        <span>·</span>
        <span>auto-saved 4s ago</span>
      </span>
    </section>
  );
}

/* =========================================================================
   LEFT — ROSTER PANEL
   ========================================================================= */

function RosterPanel() {
  return (
    <aside className="flex flex-col gap-4">
      <Roster />
      <LinkedResources />
    </aside>
  );
}

function Roster() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <h4 className="text-[12px] font-medium">Roster</h4>
        <span className="font-mono text-[10px] text-fg-dim">8 people</span>
      </div>

      <div className="px-4 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Commander</div>
        <div className="mt-2 flex items-center gap-2.5">
          <img src={AV.perkinsjr} alt="perkinsjr" className="!size-7" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[12.5px] font-medium text-fg">perkinsjr</span>
              <span className="rounded border border-red/30 bg-red/[0.05] px-1 py-px font-mono text-[8.5px] uppercase tracking-wider text-red">commander</span>
            </div>
            <div className="font-mono text-[10px] text-fg-dim">on call · joined 13m ago</div>
          </div>
        </div>
      </div>

      <div className="border-t border-line px-4 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Communications lead</div>
        <div className="mt-2 flex items-center gap-2.5">
          <img src={AV.chronark} alt="chronark" className="!size-7" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[12.5px] font-medium text-fg">chronark</span>
              <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1 py-px font-mono text-[8.5px] uppercase tracking-wider text-cyan">comms</span>
            </div>
            <div className="font-mono text-[10px] text-fg-dim">customer-comms · joined 11m</div>
          </div>
        </div>
      </div>

      <div className="border-t border-line px-4 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Subject-matter experts</div>
        <div className="mt-2 space-y-2">
          <div className="flex items-center gap-2.5">
            <img src={AV.ogzhan} alt="ogzhan" className="!size-6" />
            <div className="min-w-0 flex-1">
              <div className="text-[12px] text-fg">ogzhanolguncu</div>
              <div className="font-mono text-[10px] text-fg-dim">gateway · joined 9m</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <img src={AV.flo} alt="flo" className="!size-6" />
            <div className="min-w-0 flex-1">
              <div className="text-[12px] text-fg">Flo4604</div>
              <div className="font-mono text-[10px] text-fg-dim">postgres · joined 7m</div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Observers</span>
          <span className="font-mono text-[10px] text-fg-dim">4</span>
        </div>
        <div className="mt-2 flex -space-x-1.5">
          <img src={AV.michael} alt="michael" className="!size-6 ring-2 ring-surface" />
          <img src={AV.chronark} alt="chronark2" className="!size-6 ring-2 ring-surface" style={{ filter: "hue-rotate(40deg)" }} />
          <img src={AV.perkinsjr} alt="p2" className="!size-6 ring-2 ring-surface" style={{ filter: "hue-rotate(80deg)" }} />
          <span className="grid !size-6 place-items-center rounded-full border border-line-strong bg-surface-2 ring-2 ring-surface">
            <span className="font-mono text-[9px] text-fg-dim">+1</span>
          </span>
        </div>
      </div>

      <div className="border-t border-line bg-surface-2/40 px-4 py-2.5">
        <button className="w-full rounded-md border border-dashed border-line-strong px-2 py-1.5 font-mono text-[11px] text-fg-muted hover:border-cyan/40 hover:text-cyan">
          + Page someone
        </button>
        <PagerPreview />
      </div>
    </div>
  );
}

function PagerPreview() {
  return (
    <div className="mt-2 rounded-md border border-line bg-surface px-2 py-1.5">
      <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">page who?</div>
      <div className="mt-1.5 space-y-1">
        {[
          { name: "imeyer", role: "secondary on-call", av: AV.michael },
          { name: "engineering manager", role: "escalation", av: undefined },
          { name: "external · pg-vendor", role: "vendor", av: undefined },
        ].map((p) => (
          <div key={p.name} className="flex items-center gap-2 rounded px-1.5 py-1 hover:bg-surface-2">
            {p.av ? (
              <img src={p.av} alt={p.name} className="!size-4" />
            ) : (
              <span className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[7px] text-fg-dim">·</span>
            )}
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11px] text-fg">{p.name}</div>
              <div className="font-mono text-[9px] text-fg-dim">{p.role}</div>
            </div>
            <button className="rounded border border-line-strong bg-surface px-1 py-px font-mono text-[8px] text-fg-muted hover:text-fg">
              page
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function LinkedResources() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-4 py-2.5">
        <h4 className="text-[12px] font-medium">Linked resources</h4>
      </div>

      <div className="border-b border-line px-4 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Affected services</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <span className="rounded border border-red/30 bg-red/[0.05] px-2 py-0.5 font-mono text-[10.5px] text-red">auth-api</span>
          <span className="rounded border border-amber/30 bg-amber/[0.04] px-2 py-0.5 font-mono text-[10.5px] text-amber">mail-service</span>
          <span className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10.5px] text-fg-dim">+downstream</span>
        </div>
      </div>

      <div className="border-b border-line px-4 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Affected regions</div>
        <div className="mt-2 grid grid-cols-4 gap-1.5 font-mono text-[10px]">
          <span className="rounded border border-amber/40 bg-amber/[0.06] px-2 py-1 text-center text-amber">bom1</span>
          <span className="rounded border border-line-strong bg-surface-2 px-2 py-1 text-center text-fg-muted">iad1</span>
          <span className="rounded border border-line-strong bg-surface-2 px-2 py-1 text-center text-fg-muted">lhr1</span>
          <span className="rounded border border-line-strong bg-surface-2 px-2 py-1 text-center text-fg-muted">gru1</span>
        </div>
      </div>

      <div className="border-b border-line px-4 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Customer impact</div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="mono-num text-[20px] font-semibold tracking-tighter text-red">412</span>
          <span className="text-[11px] text-fg-muted">customers</span>
        </div>
        <div className="mt-1 font-mono text-[10.5px] text-fg-muted">
          <strong className="mono-num text-fg">2.3k</strong> requests affected so far · err-rate{" "}
          <strong className="mono-num text-red">12.4%</strong>
        </div>
      </div>

      <div className="border-b border-line px-4 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Linked alerts</div>
        <div className="mt-2 space-y-1.5">
          {[
            { name: "auth-api · err-rate", sev: "red" as const, ts: "14m" },
            { name: "auth-api · p99 latency", sev: "red" as const, ts: "13m" },
            { name: "mail-service · queue depth", sev: "amber" as const, ts: "9m" },
          ].map((a) => (
            <Link
              key={a.name}
              to="/app/alert"
              className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-2 py-1.5 text-[11px] hover:bg-surface-2"
            >
              <span className={`size-1.5 rounded-full ${a.sev === "red" ? "bg-red" : "bg-amber"}`} />
              <span className="truncate font-mono text-[10.5px] text-fg">{a.name}</span>
              <span className="ml-auto font-mono text-[9.5px] text-fg-dim">{a.ts}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="px-4 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Linked deploys</div>
        <Link to="/app/deploy" className="mt-2 block rounded border border-red/30 bg-red/[0.04] px-2.5 py-2 hover:bg-red/[0.08]">
          <div className="flex items-center gap-1.5">
            <span className="rounded border border-red/40 bg-red/[0.05] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-red">suspect</span>
            <span className="font-mono text-[11px] font-medium text-fg">v1.42.3</span>
          </div>
          <div className="mt-1 text-[11px] text-fg-muted">
            deployed <strong className="text-fg">22m ago</strong> by chronark
          </div>
          <div className="mt-1 font-mono text-[10px] text-fg-dim">→ open in /deploy</div>
        </Link>
      </div>
    </div>
  );
}

/* =========================================================================
   CENTER COLUMN — TABS
   ========================================================================= */

function CenterColumn() {
  return (
    <div className="flex min-h-[820px] flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <Tabs />
      <Timeline />
      <Composer />
    </div>
  );
}

function Tabs() {
  const tabs: Array<[string, number, boolean]> = [
    ["Timeline", 18, true],
    ["Chat", 14, false],
    ["Updates", 3, false],
    ["Tasks", 8, false],
    ["Diagnostics", 4, false],
  ];
  return (
    <div className="flex items-center justify-between border-b border-line bg-surface-2/40">
      <div className="flex items-end gap-0.5 px-3 pt-2">
        {tabs.map(([l, n, on]) => (
          <button
            key={l}
            className={`relative flex items-center gap-2 rounded-t-md px-3 py-2 text-[12px] ${on ? "border border-b-0 border-line bg-surface text-fg" : "text-fg-muted hover:bg-surface/60 hover:text-fg"}`}
            style={on ? { marginBottom: "-1px" } : undefined}
          >
            {l}
            <span className={`mono-num font-mono text-[10px] ${on ? "text-fg-dim" : "text-fg-dim"}`}>{n}</span>
            {on && <span className="absolute inset-x-0 -bottom-px h-px bg-surface" />}
          </button>
        ))}
      </div>
      <button className="mr-3 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[11px] font-medium hover:bg-surface-2">
        + Add update
      </button>
    </div>
  );
}

/* =========================================================================
   TIMELINE — CENTER MAIN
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
    body: (
      <ErrorRateChart />
    ),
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
      <div className="rounded-md border border-cyan/20 bg-cyan/[0.03] px-3 py-2 text-[12px] text-fg-muted">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-cyan">audience · public-status</div>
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
      <Link to="/app/deploy" className="block rounded-md border border-line bg-surface-2/40 px-3 py-2 hover:bg-surface-2">
        <div className="flex items-center gap-2">
          <span className="rounded border border-red/40 bg-red/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">rollback</span>
          <span className="font-mono text-[11px] text-fg">v1.42.2</span>
          <span className="ml-auto font-mono text-[9.5px] text-fg-dim">→ /app/deploy</span>
        </div>
        <div className="mt-1 font-mono text-[10.5px] text-fg-muted">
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
      <div className="rounded-md border border-amber/20 bg-amber/[0.03] px-3 py-2 text-[12px] text-fg-muted">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-amber">audience · public-status</div>
        Mitigation deployed. Error rates are back to normal. We're monitoring before declaring resolved.
      </div>
    ),
    audience: "public",
  },
];

function Timeline() {
  return (
    <div className="flex-1 overflow-y-auto px-5 py-5">
      <div className="relative">
        <div className="absolute left-[68px] top-0 bottom-0 w-px bg-line" aria-hidden />
        <ol className="space-y-3">
          {EVENTS.map((e, i) => (
            <Row key={i} e={e} />
          ))}
        </ol>
      </div>
      <UpdateComposerCard />
    </div>
  );
}

function Row({ e }: { e: TimelineEvent }) {
  const { dot, ring, border } = kindStyle(e.kind);
  return (
    <li className="relative grid grid-cols-[68px_22px_1fr] items-start gap-0">
      <div className="pt-2 pr-3 text-right">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted mono-num">{e.ts}</div>
      </div>
      <div className="relative flex h-full justify-center pt-2.5">
        <span className={`relative z-10 size-2.5 rounded-full ${dot} ${ring}`} />
      </div>
      <div className={`rounded-lg border ${border} bg-surface-2/30 px-4 py-2.5`}>
        <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
          {kindBadge(e.kind)}
          {e.actor && (
            <span className="inline-flex items-center gap-1.5">
              {e.actor.av ? (
                <img src={e.actor.av} alt={e.actor.name} />
              ) : (
                <span className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[7px] text-fg-dim">·</span>
              )}
              <span className="font-medium text-fg">{e.actor.name}</span>
            </span>
          )}
          <span className="text-fg-muted">{e.title}</span>
        </div>
        {e.body && <div className="mt-2 text-[12px] leading-relaxed text-fg-muted">{e.body}</div>}
      </div>
    </li>
  );
}

function kindStyle(k: EventKind) {
  switch (k) {
    case "alert":
    case "page":
      return { dot: "bg-red", ring: "ring-3 ring-red/15 [box-shadow:0_0_8px_rgba(248,113,113,0.4)]", border: "border-red/25" };
    case "mitigation":
    case "deploy-link":
      return { dot: "bg-green", ring: "ring-3 ring-green/15", border: "border-green/25" };
    case "status-public":
    case "comms":
      return { dot: "bg-cyan", ring: "ring-2 ring-cyan/15", border: "border-cyan/20" };
    case "annotation":
      return { dot: "bg-amber", ring: "ring-2 ring-amber/15", border: "border-amber/20" };
    case "join":
    case "auto":
      return { dot: "bg-fg-muted", ring: "ring-2 ring-line", border: "border-line" };
    case "comment":
    default:
      return { dot: "bg-fg-dim", ring: "ring-2 ring-line", border: "border-line" };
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
    <span className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${m.cls}`}>
      {m.l}
    </span>
  );
}

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-md border border-line bg-canvas/60 px-3 py-2 font-mono text-[11px] leading-relaxed text-fg">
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
    <div className="rounded-md border border-line bg-canvas/40 px-3 py-2.5">
      <div className="flex items-center justify-between font-mono text-[10px] text-fg-dim">
        <span>err-rate · auth-api · bom1</span>
        <span className="text-fg-muted">window: last 5m</span>
      </div>
      <svg className="mt-1.5 h-12 w-full" viewBox="0 0 160 50" preserveAspectRatio="none">
        <path d={baseline} stroke="var(--color-fg-dim)" strokeWidth="0.6" strokeDasharray="2 3" fill="none" />
        <path d={path} stroke={recovering ? "var(--color-green)" : "var(--color-red)"} strokeWidth="1.4" fill="none" />
        <path d={`${path} L160,50 L0,50 Z`} fill={recovering ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)"} />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
        <span>-5m</span>
        <span>now</span>
      </div>
    </div>
  );
}

function UpdateComposerCard() {
  return (
    <div className="mt-5 overflow-hidden rounded-lg border border-cyan/25 bg-cyan/[0.02]">
      <div className="border-b border-cyan/15 bg-cyan/[0.04] px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">+ add update</span>
          <span className="font-mono text-[10px] text-fg-dim">posts to timeline + notifies channel</span>
        </div>
      </div>
      <textarea
        rows={3}
        defaultValue="Mitigation deployed. Error rates back to baseline in bom1. Monitoring before resolved."
        className="w-full resize-none bg-transparent px-3 py-2.5 text-[12px] text-fg placeholder:text-fg-dim focus:outline-none"
      />
      <div className="flex items-center gap-2 border-t border-cyan/15 px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">severity</span>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px] font-mono text-[10px]">
          {["mitigated", "monitoring", "resolved"].map((s, i) => (
            <button key={s} className={`rounded px-2 py-0.5 ${i === 1 ? "bg-amber/[0.08] text-amber" : "text-fg-muted hover:text-fg"}`}>
              {s}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">visibility</span>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px] font-mono text-[10px]">
          {["internal", "customer", "public-status"].map((s, i) => (
            <button key={s} className={`rounded px-2 py-0.5 ${i === 2 ? "bg-cyan/[0.08] text-cyan" : "text-fg-muted hover:text-fg"}`}>
              {s}
            </button>
          ))}
        </div>
        <button className="ml-auto rounded-md border border-cyan bg-cyan px-3 py-1 text-[11px] font-semibold text-canvas hover:bg-cyan/90">
          ↑ Post update
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   COMPOSER (chat-style at bottom — for context)
   ========================================================================= */

function Composer() {
  return (
    <div className="border-t border-line bg-surface-2/40 px-4 py-3">
      <div className="flex items-center gap-2 font-mono text-[10px] text-fg-dim">
        <span className="inline-flex items-center gap-1">
          <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
          ogzhanolguncu is typing
        </span>
        <span>·</span>
        <span>chat is bridged to <code className="text-cyan">#inc-2147</code></span>
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-2 py-1.5 focus-within:border-cyan/40">
        <input
          placeholder="Comment in #inc-2147 · ⏎ to send"
          className="flex-1 bg-transparent text-[12.5px] text-fg placeholder:text-fg-dim focus:outline-none"
        />
        <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-dim hover:text-fg">
          @ mention
        </button>
        <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-dim hover:text-fg">
          ⊕ attach
        </button>
        <button className="rounded-md border border-cyan bg-cyan px-3 py-1 font-mono text-[10px] font-semibold text-canvas hover:bg-cyan/90">
          send
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   RIGHT — CUSTOMER IMPACT
   ========================================================================= */

function CustomerImpactPanel() {
  return (
    <aside className="flex flex-col gap-4">
      <AffectedCustomers />
      <BlastRadius />
      <CommsTemplates />
      <SloImpact />
      <PostmortemSchedule />
    </aside>
  );
}

function AffectedCustomers() {
  const cs = [
    { name: "fireworks-ai", fails: 412, plan: "enterprise", av: AV.chronark },
    { name: "cal.com", fails: 218, plan: "enterprise", av: AV.perkinsjr },
    { name: "midday", fails: 184, plan: "enterprise", av: AV.ogzhan },
    { name: "dub", fails: 142, plan: "pro", av: AV.flo },
    { name: "papermark", fails: 89, plan: "enterprise", av: AV.michael },
    { name: "trigger.dev", fails: 64, plan: "pro", av: AV.chronark },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div>
          <h4 className="text-[12px] font-medium">Affected customers</h4>
          <div className="font-mono text-[10px] text-fg-dim">top 6 by failed verifications</div>
        </div>
        <span className="mono-num font-mono text-[10px] text-fg-dim">412 total</span>
      </div>
      <div className="divide-y divide-line">
        {cs.map((c) => (
          <div key={c.name} className="px-4 py-2 hover:bg-surface-2/40">
            <div className="flex items-center gap-2">
              <span className="grid size-5 place-items-center rounded-md border border-line-strong bg-surface-2 font-mono text-[10px] uppercase text-fg-muted">
                {c.name.slice(0, 1)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-[12px] text-fg">{c.name}</span>
                  <span className={`rounded border px-1 py-px font-mono text-[8.5px] uppercase tracking-wider ${c.plan === "enterprise" ? "border-cyan/30 bg-cyan/[0.04] text-cyan" : "border-line-strong bg-surface-2 text-fg-muted"}`}>
                    {c.plan}
                  </span>
                </div>
                <div className="mono-num font-mono text-[10.5px] text-red">
                  {c.fails} fails
                </div>
              </div>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5">
              <button className="flex-1 rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">
                ↗ Notify {c.name}
              </button>
              <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-dim hover:text-fg">
                ⊕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlastRadius() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-4 py-2.5">
        <h4 className="text-[12px] font-medium">Auto-detected blast radius</h4>
      </div>
      <div className="space-y-2.5 px-4 py-3 text-[11.5px]">
        <KV k="regions affected" v={<>1 / 4 (<code className="font-mono text-amber">bom1</code>)</>} />
        <KV k="% traffic affected" v={<><strong className="mono-num text-red">18%</strong> · ~2.3k req/min</>} />
        <KV k="cost-of-downtime" v={<>~<strong className="mono-num text-red">$1,840</strong> est. (SLA credits)</>} />
        <KV k="revenue at risk" v={<>~<strong className="mono-num text-amber">$8.4k</strong> if {">"} 30m</>} />
        <KV k="error budget burn" v={<><strong className="mono-num text-red">38%</strong> of monthly</>} />
      </div>
    </div>
  );
}

function KV({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-line py-1.5 last:border-b-0">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{k}</span>
      <span className="text-right text-fg">{v}</span>
    </div>
  );
}

function CommsTemplates() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-4 py-2.5">
        <h4 className="text-[12px] font-medium">Customer-comms templates</h4>
      </div>
      <div className="px-4 py-3">
        <div className="rounded-md border border-line-strong bg-surface-2 px-2 py-1.5">
          <span className="font-mono text-[10px] text-fg-dim">template:</span>{" "}
          <span className="font-mono text-[11px] text-cyan">enterprise-incident-monitoring</span>
        </div>
        <div className="mt-2 space-y-1 font-mono text-[10.5px]">
          <button className="block w-full rounded border border-line bg-surface-2/40 px-2 py-1 text-left text-fg-muted hover:bg-surface-2 hover:text-fg">
            ▸ enterprise-incident-active
          </button>
          <button className="block w-full rounded border border-line bg-surface-2/40 px-2 py-1 text-left text-fg-muted hover:bg-surface-2 hover:text-fg">
            ▸ enterprise-incident-monitoring
          </button>
          <button className="block w-full rounded border border-line bg-surface-2/40 px-2 py-1 text-left text-fg-muted hover:bg-surface-2 hover:text-fg">
            ▸ enterprise-incident-resolved
          </button>
          <button className="block w-full rounded border border-line bg-surface-2/40 px-2 py-1 text-left text-fg-muted hover:bg-surface-2 hover:text-fg">
            ▸ public-status-investigating
          </button>
        </div>
      </div>
    </div>
  );
}

function SloImpact() {
  return (
    <div className="overflow-hidden rounded-xl border border-amber/25 bg-amber/[0.02]">
      <div className="border-b border-amber/15 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-amber" />
          <h4 className="text-[12px] font-medium">SLO impact</h4>
        </div>
      </div>
      <div className="px-4 py-3">
        <div className="flex items-baseline gap-2">
          <span className="mono-num text-[24px] font-semibold tracking-tighter text-amber">38%</span>
          <span className="text-[11px] text-fg-muted">of monthly error budget</span>
        </div>
        <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-surface-2">
          <span className="block bg-amber" style={{ width: "38%" }} />
          <span className="block bg-amber/40" style={{ width: "8%" }} />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
          <span>used 38% · projected 46% if {">"} 30m</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">target</div>
            <div className="mono-num text-[12px] text-fg">99.95%</div>
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">current</div>
            <div className="mono-num text-[12px] text-amber">99.91%</div>
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">slip days</div>
            <div className="mono-num text-[12px] text-fg">12</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PostmortemSchedule() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="px-4 py-3">
        <button
          disabled
          className="w-full cursor-not-allowed rounded-md border border-line-strong bg-surface-2 px-3 py-2 text-[12px] font-medium text-fg-dim"
          title="Locked until incident is resolved"
        >
          ⛌ Schedule postmortem
        </button>
        <div className="mt-2 font-mono text-[10px] text-fg-dim">
          locked until incident is resolved · auto-creates draft and invites roster
        </div>
      </div>
    </div>
  );
}
