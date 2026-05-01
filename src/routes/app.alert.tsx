import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/alert")({
  component: AlertDetailPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function AlertDetailPage() {
  return (
    <>
      <Header />
      <Hero />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Timeline />
        <SidePanel />
      </div>
      <LiveMetrics />
      <AffectedRequests />
      <LinkedResources />
      <CommentBox />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4">
      <div className="mb-2 flex items-center gap-2 text-xs text-fg-muted">
        <Link to="/app">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/app/alerts">Alerts</Link>
        <span className="text-fg-dim">/</span>
        <span className="font-mono text-fg">5xx-spike-bom1</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="relative inline-flex items-center gap-2 rounded-md border border-red/40 bg-red/[0.10] px-2.5 py-1 [box-shadow:0_0_24px_rgba(248,113,113,0.18)]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-red" />
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-red">P0</span>
            </span>
            <span className="rounded-md border border-red/40 bg-red/[0.06] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-red">
              firing
            </span>
            <span className="font-mono text-[11px] text-fg-muted">alt_01HSJ4f1</span>
          </div>
          <h1 className="mt-2 text-[26px] font-semibold leading-[1.1] tracking-tighter text-fg">
            ap-south-1 5xx spike <span className="text-red">&gt;2%</span>
          </h1>
          <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
            <span>service</span>
            <Link to="/app/deploy" className="font-mono text-fg hover:text-cyan">auth-api</Link>
            <span className="text-fg-dim">·</span>
            <span>region</span>
            <span className="font-mono text-fg">bom1</span>
            <span className="text-fg-dim">·</span>
            <span>fired by rule</span>
            <Link to="/app/alert-rules" className="font-mono text-fg hover:text-cyan">5xx error rate &gt; 2%</Link>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button className="rounded-md border border-amber/40 bg-amber/[0.08] px-3 py-1.5 text-xs font-semibold text-amber hover:bg-amber/15">
            ✓ Acknowledge
          </button>
          <button className="rounded-md border border-green/40 bg-green/[0.08] px-3 py-1.5 text-xs font-semibold text-green hover:bg-green/15">
            ✓ Resolve
          </button>
          <div className="inline-flex rounded-md border border-line-strong bg-surface text-xs">
            <button className="border-r border-line-strong px-2.5 py-1.5 hover:bg-surface-2">Silence 1h</button>
            <button className="border-r border-line-strong px-2.5 py-1.5 hover:bg-surface-2">24h</button>
            <button className="px-2.5 py-1.5 hover:bg-surface-2">forever</button>
          </div>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">↻ Reassign</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">💬 Comment</button>
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">
            Open incident →
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO TILES
   ========================================================================= */

function Hero() {
  const tiles = [
    { lbl: "Fired at", v: "12:42:18", sub: "UTC · today", color: "fg" },
    { lbl: "Duration", v: "12m", sub: "still firing", color: "red" },
    { lbl: "Current value", v: "412", unit: "err/min", sub: "target <100", color: "red" },
    { lbl: "MTTR estimate", v: "16m", sub: "based on 4 prior", color: "fg" },
    { lbl: "Affected requests", v: "4,948", sub: "since fire", color: "amber" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {tiles.map((t) => (
        <div key={t.lbl} className="bg-surface px-4 py-4 hover:bg-surface-2">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{t.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold leading-none tracking-tighter ${
            t.color === "red" ? "text-red" : t.color === "amber" ? "text-amber" : "text-fg"
          }`}>
            {t.v}
            {t.unit && <span className="ml-1 text-[12px] font-normal text-fg-muted tracking-tight">{t.unit}</span>}
          </div>
          <div className="mt-1 text-[11px] text-fg-muted">{t.sub}</div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   TIMELINE
   ========================================================================= */

type TLEvent = {
  ts: string;
  kind: "fire" | "notify" | "ack" | "comment" | "system" | "join" | "ticket" | "mitigate" | "metric";
  who?: string;
  av?: string;
  text: React.ReactNode;
  code?: string;
  link?: { to: "/app/deploy" | "/app/logs" | "/app/topology"; label: string };
};

const TIMELINE: TLEvent[] = [
  {
    ts: "12:42:18",
    kind: "fire",
    text: (
      <>
        Alert <span className="font-semibold text-red">FIRED</span> · 5xx error rate on{" "}
        <span className="font-mono text-fg">auth-api</span> in <span className="font-mono text-fg">bom1</span>{" "}
        crossed <span className="font-mono text-amber">2%</span> threshold (412 err/min, target &lt;100)
      </>
    ),
  },
  {
    ts: "12:42:18",
    kind: "notify",
    text: (
      <>
        Notifications dispatched · <span className="font-mono text-fg">PagerDuty</span> page → on-call{" "}
        <span className="font-medium text-fg">perkinsjr</span> · Slack <span className="font-mono text-fg">#unkey-incidents</span> · email · SMS
      </>
    ),
  },
  {
    ts: "12:43:05",
    kind: "ack",
    who: "perkinsjr",
    av: AV.perkinsjr,
    text: (
      <>
        <span className="font-medium text-fg">perkinsjr</span> acknowledged
      </>
    ),
  },
  {
    ts: "12:44:18",
    kind: "comment",
    who: "perkinsjr",
    av: AV.perkinsjr,
    text: <span className="text-fg">"Looking at db connection pool, error pattern suggests we hit max"</span>,
  },
  {
    ts: "12:46:02",
    kind: "mitigate",
    text: (
      <>
        <span className="font-mono text-amber">SYSTEM</span> · auto-mitigation engaged · drained <span className="font-mono text-fg">50%</span> traffic from{" "}
        <span className="font-mono text-fg">bom1</span> to <span className="font-mono text-fg">iad1</span>
      </>
    ),
  },
  {
    ts: "12:47:11",
    kind: "join",
    who: "chronark",
    av: AV.chronark,
    text: (
      <>
        <span className="font-medium text-fg">chronark</span> joined the investigation
      </>
    ),
  },
  {
    ts: "12:49:24",
    kind: "comment",
    who: "chronark",
    av: AV.chronark,
    text: <span className="text-fg">"Pod state on bom1 — connection count maxing out:"</span>,
    code: `$ kubectl describe pod auth-api-7f9c84bbb-bmx4 -n prod
Containers:
  auth-api:
    State: Running
    Limits: { cpu: 2, memory: 4Gi }
    Liveness: HTTP-GET :8080/healthz delay=30s
Events:
  Warning  Unhealthy   3m   kubelet  Readiness probe failed: connection refused
  Warning  BackOff     1m   kubelet  Back-off restarting failed container`,
  },
  {
    ts: "12:51:08",
    kind: "ticket",
    text: (
      <>
        <span className="font-mono text-cyan">linear</span> · ticket created{" "}
        <span className="font-mono text-fg">SUP-2147</span> · "[P0] auth-api 5xx spike on bom1"
      </>
    ),
  },
  {
    ts: "12:52:42",
    kind: "comment",
    who: "perkinsjr",
    av: AV.perkinsjr,
    text: (
      <span className="text-fg">
        "Found root cause — connection leak introduced in <span className="font-mono">v1.42.3</span>. The new prepared statement cache isn't releasing on disconnect."
      </span>
    ),
  },
  {
    ts: "12:54:18",
    kind: "join",
    who: "chronark",
    av: AV.chronark,
    text: (
      <>
        <span className="font-medium text-fg">chronark</span> initiated rollback
        <span className="text-fg-muted"> · </span>
        <span className="font-mono text-fg">v1.42.3 → v1.42.2</span>
      </>
    ),
    link: { to: "/app/deploy", label: "view rollback ↗" },
  },
  {
    ts: "12:56:11",
    kind: "metric",
    text: (
      <>
        <span className="font-mono text-amber">SYSTEM</span> · error rate dropping ·{" "}
        <span className="font-mono text-amber">412 → 184 err/min</span> · correlated with rollback at 12:54
      </>
    ),
  },
  {
    ts: "12:58:42",
    kind: "metric",
    text: (
      <>
        <span className="font-mono text-green">SYSTEM</span> · error rate normalized ·{" "}
        <span className="font-mono text-green">14 err/min</span> (within baseline)
      </>
    ),
  },
  {
    ts: "13:01:02",
    kind: "comment",
    who: "perkinsjr",
    av: AV.perkinsjr,
    text: (
      <span className="text-fg">
        "Alert ready to resolve once we confirm 5min steady-state. Holding for now."
      </span>
    ),
  },
  {
    ts: "13:04:00",
    kind: "system",
    text: (
      <>
        <span className="font-mono text-fg-muted">SYSTEM</span> · 4-min steady-state confirmed · alert eligible to resolve
      </>
    ),
  },
];

function Timeline() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Incident timeline</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 events · {TIMELINE.length - 1} updates since fire · auto-tailing</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          <span className="font-mono text-[11px] text-fg-muted">live</span>
        </div>
      </div>
      <div className="relative px-5 py-5">
        <div className="absolute bottom-5 left-[34px] top-5 w-px bg-line" />
        <div className="space-y-4">
          {TIMELINE.map((e, i) => (
            <TimelineItem key={i} e={e} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ e }: { e: TLEvent }) {
  return (
    <div className="relative grid grid-cols-[58px_22px_1fr] items-start gap-3">
      <span className="mono-num pt-1.5 text-right text-[10px] text-fg-dim">{e.ts}</span>
      <Dot kind={e.kind} av={e.av} />
      <div className="min-w-0 pt-1">
        <div className="text-[12px] text-fg-muted">{e.text}</div>
        {e.code && (
          <pre className="mt-2 overflow-x-auto rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[11px] leading-relaxed text-fg-muted">
            {e.code}
          </pre>
        )}
        {e.link && (
          <Link to={e.link.to} className="mt-1.5 inline-block font-mono text-[11px] text-cyan hover:underline">
            {e.link.label}
          </Link>
        )}
      </div>
    </div>
  );
}

function Dot({ kind, av }: { kind: TLEvent["kind"]; av?: string }) {
  if (av) {
    return (
      <span className="relative z-10 grid size-[22px] place-items-center rounded-full border border-line-strong bg-surface">
        <img src={av} alt="" className="!size-4 !rounded-full" />
      </span>
    );
  }
  const conf =
    kind === "fire"
      ? { ring: "border-red/50 bg-red/15 text-red", icon: "fire" }
      : kind === "notify"
      ? { ring: "border-amber/40 bg-amber/10 text-amber", icon: "bell" }
      : kind === "ticket"
      ? { ring: "border-cyan/40 bg-cyan/10 text-cyan", icon: "doc" }
      : kind === "mitigate"
      ? { ring: "border-amber/40 bg-amber/10 text-amber", icon: "shield" }
      : kind === "metric"
      ? { ring: "border-fg-muted/40 bg-surface-2 text-fg-muted", icon: "chart" }
      : { ring: "border-line-strong bg-surface-2 text-fg-muted", icon: "dot" };
  return (
    <span className={`relative z-10 grid size-[22px] place-items-center rounded-full border ${conf.ring}`}>
      <Icon kind={conf.icon} />
    </span>
  );
}

function Icon({ kind }: { kind: string }) {
  const c = { width: "10", height: "10", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  switch (kind) {
    case "fire":
      return (
        <svg {...c}>
          <path d="M8 .5s2.5 3 2.5 5.5a2.5 2.5 0 0 1-5 0c0-1 .5-2 1-2.5 0 1.5 1 2 1.5 2 0-2-1-3-1-4.5L8 .5Zm-3 8a3 3 0 0 0 6 0c1 .5 2 2 2 4 0 3-2.5 5-5 5s-5-2-5-5c0-2 1-3.5 2-4Z" />
        </svg>
      );
    case "bell":
      return (
        <svg {...c}>
          <path d="M8 1.5a.75.75 0 0 1 .75.75v.502a4 4 0 0 1 3.25 3.93v3.13l1.06 1.058A.5.5 0 0 1 12.71 12H3.29a.5.5 0 0 1-.354-.853L4 10.092v-3.13a4 4 0 0 1 3.25-3.93V2.25A.75.75 0 0 1 8 1.5Zm0 13a2 2 0 0 1-2-2h4a2 2 0 0 1-2 2Z" />
        </svg>
      );
    case "doc":
      return (
        <svg {...c}>
          <path d="M3.75 1.5a.25.25 0 0 0-.25.25v11.5c0 .138.112.25.25.25h6.5a.75.75 0 0 1 0 1.5h-6.5A1.75 1.75 0 0 1 2 13.25V1.75C2 .784 2.784 0 3.75 0h5.586c.464 0 .909.184 1.237.513l2.914 2.914A1.75 1.75 0 0 1 14 4.664v.586a.75.75 0 0 1-1.5 0v-.586a.25.25 0 0 0-.073-.176L9.513 1.573a.25.25 0 0 0-.177-.073H3.75Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...c}>
          <path d="M7.467.133a1.748 1.748 0 0 1 1.066 0l5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667Z" />
        </svg>
      );
    case "chart":
      return (
        <svg {...c}>
          <path d="M1.75 14.5a.75.75 0 0 1-.75-.75V2.25a.75.75 0 0 1 1.5 0v10.5h11.75a.75.75 0 0 1 0 1.5H1.75ZM6 11.5a.75.75 0 0 1-.75-.75V8a.75.75 0 0 1 1.5 0v2.75A.75.75 0 0 1 6 11.5Zm3-1.5a.75.75 0 0 1-.75-.75V5.5a.75.75 0 0 1 1.5 0v3.75A.75.75 0 0 1 9 10Zm3 1.5a.75.75 0 0 1-.75-.75V7a.75.75 0 0 1 1.5 0v3.75a.75.75 0 0 1-.75.75Z" />
        </svg>
      );
    default:
      return <svg {...c}><circle cx="8" cy="8" r="3" /></svg>;
  }
}

/* =========================================================================
   SIDE PANEL
   ========================================================================= */

function SidePanel() {
  return (
    <aside className="space-y-4">
      <div className="rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-3.5">
          <h3 className="text-[13px] font-medium">Assignees</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 responders · escalation policy active</div>
        </div>
        <div className="px-5 py-3 space-y-2">
          {[
            { who: "perkinsjr", role: "primary on-call", av: AV.perkinsjr, status: "active", since: "12:43" },
            { who: "chronark", role: "secondary · joined", av: AV.chronark, status: "active", since: "12:47" },
            { who: "ogzhanolguncu", role: "manager · paged", av: AV.ogzhan, status: "notified", since: "12:50" },
          ].map((r) => (
            <div key={r.who} className="flex items-center gap-2.5 text-[12px]">
              <img src={r.av} alt={r.who} className="!size-6" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-fg">{r.who}</div>
                <div className="truncate font-mono text-[10px] text-fg-dim">{r.role}</div>
              </div>
              <span className={`font-mono text-[10px] ${r.status === "active" ? "text-green" : "text-amber"}`}>{r.status}</span>
              <span className="font-mono text-[10px] text-fg-dim">since {r.since}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-3.5">
          <h3 className="text-[13px] font-medium">Notifications sent</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">7 dispatched · 3 acknowledged · 0 failed</div>
        </div>
        <div className="px-5 py-3 space-y-2 text-[11px]">
          {[
            { ch: "pagerduty · P0", who: "perkinsjr", lag: "47s", ok: true },
            { ch: "slack · #unkey-incidents", who: "@channel", lag: "—", ok: true },
            { ch: "email · ops@unkey.com", who: "perkinsjr, chronark", lag: "—", ok: true },
            { ch: "sms · +1•••2941", who: "perkinsjr", lag: "47s", ok: true },
            { ch: "pagerduty · P0 (esc)", who: "chronark", lag: "1m 12s", ok: true },
            { ch: "webhook · linear", who: "SUP-2147", lag: "—", ok: true },
            { ch: "slack · #db-team", who: "@on-call", lag: "—", ok: true },
          ].map((n, i) => (
            <div key={i} className="grid grid-cols-[1fr_auto_auto] items-center gap-2">
              <span className="truncate font-mono text-[11px] text-fg">{n.ch}</span>
              <span className="truncate text-fg-muted">{n.who}</span>
              <span className="mono-num text-[10px] text-fg-dim">{n.lag}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* =========================================================================
   LIVE METRICS — 4 mini SVG charts
   ========================================================================= */

function LiveMetrics() {
  const charts: { lbl: string; v: string; sub: string; tone: "red" | "amber" | "green" | "fg"; data: string; fill: string }[] = [
    {
      lbl: "Error rate",
      v: "2.41%",
      sub: "↑ 24× baseline",
      tone: "red",
      data: "M0,46 L20,45 L40,44 L60,43 L80,40 L100,32 L120,22 L140,16 L160,12 L180,10 L200,9 L220,8 L240,7 L260,7 L280,6",
      fill: "M0,46 L20,45 L40,44 L60,43 L80,40 L100,32 L120,22 L140,16 L160,12 L180,10 L200,9 L220,8 L240,7 L260,7 L280,6 L280,60 L0,60 Z",
    },
    {
      lbl: "Latency p99",
      v: "412ms",
      sub: "target <100ms",
      tone: "amber",
      data: "M0,40 L20,38 L40,36 L60,34 L80,30 L100,24 L120,18 L140,14 L160,11 L180,10 L200,8 L220,7 L240,7 L260,6 L280,6",
      fill: "M0,40 L20,38 L40,36 L60,34 L80,30 L100,24 L120,18 L140,14 L160,11 L180,10 L200,8 L220,7 L240,7 L260,6 L280,6 L280,60 L0,60 Z",
    },
    {
      lbl: "Throughput",
      v: "1.2k req/s",
      sub: "↓ drained 50%",
      tone: "green",
      data: "M0,12 L20,12 L40,13 L60,12 L80,14 L100,18 L120,24 L140,30 L160,38 L180,42 L200,44 L220,46 L240,46 L260,46 L280,47",
      fill: "M0,12 L20,12 L40,13 L60,12 L80,14 L100,18 L120,24 L140,30 L160,38 L180,42 L200,44 L220,46 L240,46 L260,46 L280,47 L280,60 L0,60 Z",
    },
    {
      lbl: "Saturation",
      v: "94.2%",
      sub: "conn pool max",
      tone: "red",
      data: "M0,30 L20,28 L40,26 L60,24 L80,20 L100,16 L120,12 L140,10 L160,8 L180,7 L200,6 L220,5 L240,5 L260,4 L280,4",
      fill: "M0,30 L20,28 L40,26 L60,24 L80,20 L100,16 L120,12 L140,10 L160,8 L180,7 L200,6 L220,5 L240,5 L260,4 L280,4 L280,60 L0,60 Z",
    },
  ];
  return (
    <section className="my-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Live metrics · auth-api · bom1</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 30 minutes · auto-refreshing every 15s</div>
        </div>
        <Link to="/app/topology" className="font-mono text-[11px] text-fg-muted hover:text-fg">view in topology →</Link>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {charts.map((c) => {
          const stroke =
            c.tone === "red" ? "var(--color-red)" : c.tone === "amber" ? "var(--color-amber)" : c.tone === "green" ? "var(--color-green)" : "var(--color-fg)";
          const text =
            c.tone === "red" ? "text-red" : c.tone === "amber" ? "text-amber" : c.tone === "green" ? "text-green" : "text-fg";
          return (
            <div key={c.lbl} className="bg-surface px-4 py-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{c.lbl}</div>
              <div className={`mono-num mt-1 text-[20px] font-semibold leading-none tracking-tighter ${text}`}>{c.v}</div>
              <div className={`mt-1 mono-num text-[11px] ${text}`}>{c.sub}</div>
              <svg viewBox="0 0 280 60" className="mt-2 w-full">
                <line x1="0" y1="40" x2="280" y2="40" stroke="var(--color-fg-dim)" strokeDasharray="2,3" strokeWidth="0.6" />
                <path d={c.fill} fill={stroke} opacity="0.10" />
                <path d={c.data} fill="none" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
                <line x1="160" y1="0" x2="160" y2="60" stroke="var(--color-fg-dim)" strokeDasharray="2,3" strokeWidth="0.6" />
                <text x="162" y="10" className="fill-fg-dim font-mono" fontSize="7">rollback</text>
              </svg>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   AFFECTED REQUESTS
   ========================================================================= */

function AffectedRequests() {
  const rows = [
    { ts: "12:54:18.412", st: 502, region: "bom1", key: "k_2pLwSm9aQ4n…", lat: "8124ms", err: "upstream connect timeout · auth-api:8080" },
    { ts: "12:54:14.218", st: 504, region: "bom1", key: "k_3xQv9LpZ8nF…", lat: "10042ms", err: "context deadline exceeded · db.query" },
    { ts: "12:54:11.918", st: 502, region: "bom1", key: "k_5xVnPlKj4tB…", lat: "5021ms", err: "connection pool exhausted · max_size=200" },
    { ts: "12:54:08.418", st: 503, region: "bom1", key: "k_8nR2TqWfPa9…", lat: "—", err: "service unavailable · 3 healthy of 8 pods" },
    { ts: "12:54:04.018", st: 502, region: "bom1", key: "k_7zJmRb1xYqW…", lat: "9842ms", err: "upstream connect timeout · auth-api:8080" },
    { ts: "12:54:01.218", st: 500, region: "bom1", key: "k_dashboard_int", lat: "412ms", err: "PreparedStatementCache: leak detected at v1.42.3" },
    { ts: "12:53:58.918", st: 504, region: "bom1", key: "k_2pLwSm9aQ4n…", lat: "10001ms", err: "context deadline exceeded · db.query" },
    { ts: "12:53:54.018", st: 502, region: "bom1", key: "k_3xQv9LpZ8nF…", lat: "8341ms", err: "upstream connect timeout · auth-api:8080" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Affected requests · sample</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 of 4,948 since fire · sampled 1 in 600</div>
        </div>
        <Link to="/app/logs" className="font-mono text-[11px] text-fg-muted hover:text-fg">view all in logs →</Link>
      </div>
      <div className="grid grid-cols-[120px_50px_60px_140px_70px_1fr] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>timestamp</span>
        <span>code</span>
        <span>region</span>
        <span>key</span>
        <span className="text-right">latency</span>
        <span>error</span>
      </div>
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-[120px_50px_60px_140px_70px_1fr] items-center gap-3 border-t border-line px-5 py-1.5 font-mono text-[11px] hover:bg-surface-2">
          <span className="mono-num text-fg-dim">{r.ts}</span>
          <span className="text-red">{r.st}</span>
          <span className="text-fg-muted">{r.region}</span>
          <Link to="/app/key" className="truncate text-fg hover:text-cyan">{r.key}</Link>
          <span className="mono-num text-right text-amber">{r.lat}</span>
          <span className="truncate text-fg-muted">{r.err}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   LINKED RESOURCES
   ========================================================================= */

function LinkedResources() {
  return (
    <section className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Rule that fired</div>
        </div>
        <div className="px-5 py-3 space-y-2.5">
          <Link to="/app/alert-rules" className="flex items-center gap-2 text-[12px] hover:text-cyan">
            <span className="size-1.5 rounded-full bg-red" />
            <span className="truncate text-fg">5xx error rate &gt; 2%</span>
            <span className="ml-auto font-mono text-[10px] text-fg-dim">rule_5xx_p0</span>
          </Link>
          <pre className="overflow-x-auto rounded border border-line bg-surface-2 px-2.5 py-2 font-mono text-[10px] leading-relaxed text-fg-muted">
            <span className="text-cyan">rate</span>(http_requests_total{`{status_class="5xx"}`}[5m])
            {" / "}
            <span className="text-cyan">rate</span>(http_requests_total[5m])
            {" "}
            <span className="text-amber">&gt; 0.02</span>
          </pre>
          <div className="flex items-center justify-between text-[11px] text-fg-muted">
            <span>severity <span className="font-mono text-red">P0</span></span>
            <span className="font-mono text-fg-dim">3 fires / 24h</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Affected service</div>
        </div>
        <div className="px-5 py-3 space-y-2">
          <Link to="/app/deploy" className="flex items-center gap-2 text-[12px] hover:text-cyan">
            <span className="grid size-5 place-items-center rounded border border-line-strong bg-surface-2 font-mono text-[10px] text-fg">a</span>
            <span className="truncate text-fg">auth-api</span>
            <span className="ml-auto font-mono text-[10px] text-fg-dim">v1.42.3 → v1.42.2</span>
          </Link>
          <div className="flex items-center justify-between text-[11px] text-fg-muted">
            <span>region <span className="font-mono text-fg">bom1</span></span>
            <span className="font-mono text-fg-dim">8 pods · 3 healthy</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-fg-muted">
            <span>last deploy</span>
            <span className="font-mono text-fg">2h 14m ago</span>
          </div>
          <Link to="/app/topology" className="block text-[11px] text-fg-muted hover:text-fg">topology graph →</Link>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Linear ticket · runbook</div>
        </div>
        <div className="px-5 py-3 space-y-2 text-[12px]">
          <a href="#" className="flex items-center gap-2 text-fg hover:text-cyan">
            <span className="size-1.5 rounded-full bg-cyan" />
            <span className="font-mono text-fg">SUP-2147</span>
            <span className="truncate text-fg-muted">[P0] auth-api 5xx spike on bom1</span>
          </a>
          <a href="#" className="flex items-center gap-2 text-fg hover:text-cyan">
            <span className="size-1.5 rounded-full bg-amber" />
            <span className="truncate text-fg-muted">runbook · auth-api/5xx-spike.md</span>
          </a>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface lg:col-span-3">
        <div className="border-b border-line px-5 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Past similar fires</div>
        </div>
        <div>
          {[
            { when: "yesterday", title: "5xx spike on bom1 · 412 err/min", who: "perkinsjr", dur: "16m", root: "v1.42.0 connection pool tuning" },
            { when: "3d ago", title: "5xx spike on bom1 · 287 err/min", who: "chronark", dur: "9m", root: "downstream · planetscale failover" },
            { when: "1w ago", title: "5xx spike on bom1 · 342 err/min", who: "perkinsjr", dur: "22m", root: "deploy · v1.41.7 race condition" },
          ].map((r, i) => (
            <div key={i} className="grid grid-cols-[100px_1fr_120px_70px_1fr] items-center gap-3 border-t border-line px-5 py-2.5 text-[11px] first:border-t-0 hover:bg-surface-2">
              <span className="font-mono text-[10px] text-fg-dim">{r.when}</span>
              <span className="truncate text-fg">{r.title}</span>
              <span className="truncate text-fg-muted">{r.who}</span>
              <span className="mono-num text-fg-muted">{r.dur}</span>
              <span className="truncate font-mono text-[10px] text-fg-dim">root: {r.root}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   COMMENT BOX
   ========================================================================= */

function CommentBox() {
  return (
    <section className="my-4 rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-2 text-[12px]">
          <img src={AV.chronark} alt="chronark" className="!size-5" />
          <span className="font-medium text-fg">chronark</span>
          <span className="text-fg-muted">commenting as</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-fg-dim">
          <span>markdown · ⌘↵ to send</span>
        </div>
      </div>
      <div className="flex items-center gap-1 border-b border-line bg-surface-2/50 px-3 py-1.5 font-mono text-[11px] text-fg-muted">
        <button className="rounded px-1.5 py-0.5 font-bold hover:bg-surface-2">B</button>
        <button className="rounded px-1.5 py-0.5 italic hover:bg-surface-2">I</button>
        <button className="rounded px-1.5 py-0.5 hover:bg-surface-2">{"<>"}</button>
        <button className="rounded px-1.5 py-0.5 hover:bg-surface-2">{"{}"} code</button>
        <button className="rounded px-1.5 py-0.5 hover:bg-surface-2">@ mention</button>
        <button className="rounded px-1.5 py-0.5 hover:bg-surface-2">↗ link</button>
        <button className="rounded px-1.5 py-0.5 hover:bg-surface-2"># issue</button>
        <span className="ml-auto text-fg-dim">supports markdown</span>
      </div>
      <textarea
        rows={4}
        defaultValue="Rolled back to v1.42.2 — error rate is dropping. Holding alert until 5min steady-state."
        className="block w-full resize-none border-0 bg-surface px-4 py-3 font-mono text-[12px] text-fg placeholder:text-fg-dim focus:outline-none"
      />
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2.5">
        <div className="flex items-center gap-2 text-[11px] text-fg-muted">
          <label className="flex items-center gap-1.5">
            <input type="checkbox" defaultChecked className="size-3 rounded border-line-strong" />
            also notify <span className="font-mono text-fg">#unkey-incidents</span>
          </label>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[11px] text-fg-muted hover:text-fg">Save draft</button>
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[11px] font-semibold text-canvas hover:bg-fg/90">Post update</button>
        </div>
      </div>
    </section>
  );
}
