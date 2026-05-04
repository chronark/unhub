import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/alert")({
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
    <div className="space-y-12 pb-16">
      <Header />
      <Hero />
      <Section eyebrow="Timeline" title="Incident timeline" subtitle="14 events since fire, auto-tailing">
        <Timeline />
      </Section>
      <Section eyebrow="Live signal" title="Service health" subtitle="auth-api in bom1, last 30 minutes">
        <LiveMetrics />
      </Section>
      <Section eyebrow="Responders" title="On the alert" subtitle="3 responders, escalation policy active">
        <Responders />
      </Section>
      <Section eyebrow="Sample" title="Affected requests" subtitle="8 of 4,948 sampled, 1 in 600">
        <AffectedRequests />
      </Section>
      <Section eyebrow="Context" title="Linked resources" subtitle="Rule, service, ticket, and prior fires">
        <LinkedResources />
      </Section>
      <Section eyebrow="Update" title="Post a status update" subtitle="Visible in the timeline and notifications">
        <CommentBox />
      </Section>
    </div>
  );
}

/* =========================================================================
   SECTION WRAPPER
   ========================================================================= */

function Section({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-5">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{eyebrow}</div>
        <h2 className="mt-1.5 text-[20px] font-semibold tracking-tight text-fg">{title}</h2>
        {subtitle && <p className="mt-1 text-[13px] text-fg-muted">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="pt-2">
      <div className="mb-6 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/alerts">Alerts</Link>
        <span className="text-fg-dim">/</span>
        <span className="font-mono text-fg">5xx-spike-bom1</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-md border border-red/40 bg-red/[0.08] px-2.5 py-1">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-red">P0 firing</span>
        </span>
        <span className="font-mono text-[11px] text-fg-dim">alt_01HSJ4f1</span>
      </div>

      <h1 className="mt-5 max-w-3xl text-[34px] font-semibold leading-[1.05] tracking-tighter text-fg">
        ap-south-1 5xx spike <span className="text-red">over 2%</span>
      </h1>
      <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-fg-muted">
        The <Link to="/v2/deploy" className="text-fg underline-offset-4 hover:text-cyan hover:underline">auth-api</Link>{" "}
        service in <span className="font-mono text-fg">bom1</span> has been firing 5xx errors for 12 minutes,
        triggered by rule{" "}
        <Link to="/v2/alert-rules" className="text-fg underline-offset-4 hover:text-cyan hover:underline">
          5xx error rate &gt; 2%
        </Link>
        .
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-2">
        <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Open incident
        </button>
        <button className="rounded-md border border-amber/40 bg-amber/[0.08] px-3.5 py-2 text-[13px] font-medium text-amber hover:bg-amber/15">
          Acknowledge
        </button>
        <button className="rounded-md border border-green/40 bg-green/[0.08] px-3.5 py-2 text-[13px] font-medium text-green hover:bg-green/15">
          Resolve
        </button>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-md border border-line-strong bg-surface text-[12px] text-fg-muted">
            <span className="border-r border-line-strong px-3 py-1.5 text-fg-dim">Silence</span>
            <button className="border-r border-line-strong px-3 py-1.5 hover:bg-surface-2 hover:text-fg">1h</button>
            <button className="border-r border-line-strong px-3 py-1.5 hover:bg-surface-2 hover:text-fg">24h</button>
            <button className="px-3 py-1.5 hover:bg-surface-2 hover:text-fg">forever</button>
          </div>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Reassign
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO
   ========================================================================= */

function Hero() {
  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-3">
        <div className="border-b border-line p-8 lg:border-b-0 lg:border-r">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Current error rate</div>
          <div className="mono-num mt-3 text-[56px] font-semibold leading-none tracking-tighter text-red">
            412
            <span className="ml-2 text-[18px] font-normal tracking-tight text-fg-muted">err/min</span>
          </div>
          <div className="mt-3 text-[14px] text-fg-muted">
            24× above the <span className="font-mono text-fg">100 err/min</span> baseline. Threshold crossed at{" "}
            <span className="font-mono text-fg">12:42 UTC</span>.
          </div>
        </div>
        <div className="grid grid-cols-2 lg:col-span-2 lg:grid-cols-2">
          <HeroStat label="Duration" value="12m" hint="still firing" tone="red" />
          <HeroStat label="Affected requests" value="4,948" hint="since fire" tone="amber" />
          <HeroStat label="Fired at" value="12:42:18" hint="UTC, today" tone="fg" border />
          <HeroStat label="MTTR estimate" value="16m" hint="based on 4 prior" tone="fg" border />
        </div>
      </div>
    </section>
  );
}

function HeroStat({
  label,
  value,
  hint,
  tone,
  border,
}: {
  label: string;
  value: string;
  hint: string;
  tone: "red" | "amber" | "fg";
  border?: boolean;
}) {
  const text = tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div className={`p-7 ${border ? "border-t border-line" : ""} [&:nth-child(odd)]:border-r [&:nth-child(odd)]:border-line`}>
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className={`mono-num mt-2.5 text-[32px] font-semibold leading-none tracking-tighter ${text}`}>
        {value}
      </div>
      <div className="mt-2 text-[13px] text-fg-muted">{hint}</div>
    </div>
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
  link?: { to: "/v2/deploy" | "/v2/logs" | "/v2/topology"; label: string };
};

const TIMELINE: TLEvent[] = [
  {
    ts: "12:42:18",
    kind: "fire",
    text: (
      <>
        Alert <span className="font-semibold text-red">FIRED</span>. 5xx error rate on{" "}
        <span className="font-mono text-fg">auth-api</span> in <span className="font-mono text-fg">bom1</span>{" "}
        crossed the <span className="font-mono text-amber">2%</span> threshold (412 err/min, target &lt;100).
      </>
    ),
  },
  {
    ts: "12:42:18",
    kind: "notify",
    text: (
      <>
        Notifications dispatched to <span className="font-mono text-fg">PagerDuty</span> on-call{" "}
        <span className="font-medium text-fg">perkinsjr</span>, Slack{" "}
        <span className="font-mono text-fg">#unkey-incidents</span>, email, and SMS.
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
        <span className="font-medium text-fg">perkinsjr</span> acknowledged.
      </>
    ),
  },
  {
    ts: "12:44:18",
    kind: "comment",
    who: "perkinsjr",
    av: AV.perkinsjr,
    text: <span className="text-fg">"Looking at db connection pool, error pattern suggests we hit max."</span>,
  },
  {
    ts: "12:46:02",
    kind: "mitigate",
    text: (
      <>
        <span className="font-mono text-amber">Auto-mitigation</span> engaged. Drained{" "}
        <span className="font-mono text-fg">50%</span> of traffic from{" "}
        <span className="font-mono text-fg">bom1</span> to <span className="font-mono text-fg">iad1</span>.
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
        <span className="font-medium text-fg">chronark</span> joined the investigation.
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
        <span className="font-mono text-cyan">Linear</span> ticket{" "}
        <span className="font-mono text-fg">SUP-2147</span> created: "[P0] auth-api 5xx spike on bom1".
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
        <span className="font-medium text-fg">chronark</span> initiated rollback{" "}
        <span className="font-mono text-fg">v1.42.3 → v1.42.2</span>.
      </>
    ),
    link: { to: "/v2/deploy", label: "View rollback" },
  },
  {
    ts: "12:56:11",
    kind: "metric",
    text: (
      <>
        Error rate dropping. <span className="font-mono text-amber">412 → 184 err/min</span>, correlated with rollback at 12:54.
      </>
    ),
  },
  {
    ts: "12:58:42",
    kind: "metric",
    text: (
      <>
        Error rate normalized to <span className="font-mono text-green">14 err/min</span> (within baseline).
      </>
    ),
  },
  {
    ts: "13:01:02",
    kind: "comment",
    who: "perkinsjr",
    av: AV.perkinsjr,
    text: (
      <span className="text-fg">"Alert ready to resolve once we confirm 5min steady-state. Holding for now."</span>
    ),
  },
  {
    ts: "13:04:00",
    kind: "system",
    text: <>4-min steady-state confirmed. Alert eligible to resolve.</>,
  },
];

function Timeline() {
  return (
    <div className="rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-4">
        <div className="text-[13px] text-fg-muted">{TIMELINE.length} events</div>
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-cyan">Live</span>
        </div>
      </div>
      <div className="relative px-7 py-7">
        <div className="absolute bottom-7 left-[88px] top-7 w-px bg-line" />
        <div className="space-y-6">
          {TIMELINE.map((e, i) => (
            <TimelineItem key={i} e={e} />
          ))}
        </div>
      </div>
    </div>
  );
}

function TimelineItem({ e }: { e: TLEvent }) {
  return (
    <div className="relative grid grid-cols-[68px_24px_1fr] items-start gap-4">
      <span className="mono-num pt-1 text-right text-[12px] text-fg-dim">{e.ts}</span>
      <Dot kind={e.kind} av={e.av} />
      <div className="min-w-0 pt-0.5">
        <div className="text-[14px] leading-relaxed text-fg-muted">{e.text}</div>
        {e.code && (
          <pre className="mt-3 overflow-x-auto rounded-lg border border-line bg-surface-2 px-4 py-3 font-mono text-[11px] leading-relaxed text-fg-muted">
            {e.code}
          </pre>
        )}
        {e.link && (
          <Link
            to={e.link.to}
            className="mt-2 inline-block font-mono text-[12px] text-cyan underline-offset-4 hover:underline"
          >
            {e.link.label} →
          </Link>
        )}
      </div>
    </div>
  );
}

function Dot({ kind, av }: { kind: TLEvent["kind"]; av?: string }) {
  if (av) {
    return (
      <span className="relative z-10 grid size-6 place-items-center rounded-full border border-line-strong bg-surface">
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
    <span className={`relative z-10 grid size-6 place-items-center rounded-full border ${conf.ring}`}>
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
      return (
        <svg {...c}>
          <circle cx="8" cy="8" r="3" />
        </svg>
      );
  }
}

/* =========================================================================
   RESPONDERS + NOTIFICATIONS
   ========================================================================= */

function Responders() {
  const responders = [
    { who: "perkinsjr", role: "Primary on-call", av: AV.perkinsjr, status: "active", since: "12:43" },
    { who: "chronark", role: "Secondary, joined", av: AV.chronark, status: "active", since: "12:47" },
    { who: "ogzhanolguncu", role: "Manager, paged", av: AV.ogzhan, status: "notified", since: "12:50" },
  ];
  const notifications = [
    { ch: "pagerduty · P0", who: "perkinsjr", lag: "47s" },
    { ch: "slack · #unkey-incidents", who: "@channel", lag: "—" },
    { ch: "email · ops@unkey.com", who: "perkinsjr, chronark", lag: "—" },
    { ch: "sms · +1•••2941", who: "perkinsjr", lag: "47s" },
    { ch: "pagerduty · P0 (esc)", who: "chronark", lag: "1m 12s" },
    { ch: "webhook · linear", who: "SUP-2147", lag: "—" },
    { ch: "slack · #db-team", who: "@on-call", lag: "—" },
  ];
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-line bg-surface p-7">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Responders</div>
        <div className="mt-5 space-y-5">
          {responders.map((r) => (
            <div key={r.who} className="flex items-center gap-4">
              <img src={r.av} alt={r.who} className="!size-9 !rounded-full" />
              <div className="min-w-0 flex-1">
                <div className="text-[14px] text-fg">{r.who}</div>
                <div className="mt-0.5 text-[12px] text-fg-muted">{r.role}</div>
              </div>
              <div className="text-right">
                <span
                  className={`font-mono text-[11px] uppercase tracking-widest ${
                    r.status === "active" ? "text-green" : "text-amber"
                  }`}
                >
                  {r.status}
                </span>
                <div className="mt-0.5 font-mono text-[11px] text-fg-dim">since {r.since}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-7">
        <div className="flex items-baseline justify-between">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Notifications sent</div>
          <div className="text-[12px] text-fg-muted">7 dispatched · 0 failed</div>
        </div>
        <div className="mt-5 divide-y divide-line">
          {notifications.map((n, i) => (
            <div key={i} className="grid grid-cols-[1fr_auto] items-center gap-4 py-2.5 text-[13px]">
              <div className="min-w-0">
                <div className="truncate font-mono text-[12px] text-fg">{n.ch}</div>
                <div className="mt-0.5 truncate text-[12px] text-fg-muted">{n.who}</div>
              </div>
              <span className="mono-num text-[11px] text-fg-dim">{n.lag}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   LIVE METRICS
   ========================================================================= */

function LiveMetrics() {
  const charts: { lbl: string; v: string; sub: string; tone: "red" | "amber" | "green" | "fg"; data: string; fill: string }[] = [
    {
      lbl: "Error rate",
      v: "2.41%",
      sub: "24× baseline",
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
      lbl: "Saturation",
      v: "94.2%",
      sub: "conn pool max",
      tone: "red",
      data: "M0,30 L20,28 L40,26 L60,24 L80,20 L100,16 L120,12 L140,10 L160,8 L180,7 L200,6 L220,5 L240,5 L260,4 L280,4",
      fill: "M0,30 L20,28 L40,26 L60,24 L80,20 L100,16 L120,12 L140,10 L160,8 L180,7 L200,6 L220,5 L240,5 L260,4 L280,4 L280,60 L0,60 Z",
    },
  ];
  return (
    <div className="rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-4">
        <div className="text-[12px] text-fg-muted">Auto-refreshing every 15s</div>
        <Link
          to="/v2/topology"
          className="font-mono text-[12px] text-fg-muted underline-offset-4 hover:text-fg hover:underline"
        >
          View in topology →
        </Link>
      </div>
      <div className="grid grid-cols-1 divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {charts.map((c) => {
          const stroke =
            c.tone === "red"
              ? "var(--color-red)"
              : c.tone === "amber"
              ? "var(--color-amber)"
              : c.tone === "green"
              ? "var(--color-green)"
              : "var(--color-fg)";
          const text =
            c.tone === "red"
              ? "text-red"
              : c.tone === "amber"
              ? "text-amber"
              : c.tone === "green"
              ? "text-green"
              : "text-fg";
          return (
            <div key={c.lbl} className="p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{c.lbl}</div>
              <div className={`mono-num mt-3 text-[28px] font-semibold leading-none tracking-tighter ${text}`}>
                {c.v}
              </div>
              <div className="mt-2 text-[13px] text-fg-muted">{c.sub}</div>
              <svg viewBox="0 0 280 60" className="mt-5 w-full">
                <line
                  x1="0"
                  y1="40"
                  x2="280"
                  y2="40"
                  stroke="var(--color-fg-dim)"
                  strokeDasharray="2,3"
                  strokeWidth="0.6"
                />
                <path d={c.fill} fill={stroke} opacity="0.10" />
                <path d={c.data} fill="none" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
                <line
                  x1="160"
                  y1="0"
                  x2="160"
                  y2="60"
                  stroke="var(--color-fg-dim)"
                  strokeDasharray="2,3"
                  strokeWidth="0.6"
                />
                <text x="162" y="10" className="fill-fg-dim font-mono" fontSize="7">
                  rollback
                </text>
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   AFFECTED REQUESTS
   ========================================================================= */

function AffectedRequests() {
  const rows = [
    { ts: "12:54:18", st: 502, key: "k_2pLwSm9aQ4n…", err: "upstream connect timeout · auth-api:8080" },
    { ts: "12:54:14", st: 504, key: "k_3xQv9LpZ8nF…", err: "context deadline exceeded · db.query" },
    { ts: "12:54:11", st: 502, key: "k_5xVnPlKj4tB…", err: "connection pool exhausted · max_size=200" },
    { ts: "12:54:08", st: 503, key: "k_8nR2TqWfPa9…", err: "service unavailable · 3 healthy of 8 pods" },
    { ts: "12:54:04", st: 502, key: "k_7zJmRb1xYqW…", err: "upstream connect timeout · auth-api:8080" },
    { ts: "12:54:01", st: 500, key: "k_dashboard_int", err: "PreparedStatementCache leak detected at v1.42.3" },
    { ts: "12:53:58", st: 504, key: "k_2pLwSm9aQ4n…", err: "context deadline exceeded · db.query" },
    { ts: "12:53:54", st: 502, key: "k_3xQv9LpZ8nF…", err: "upstream connect timeout · auth-api:8080" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-4">
        <div className="text-[12px] text-fg-muted">Region <span className="font-mono text-fg">bom1</span> · sampled 1 in 600</div>
        <Link
          to="/v2/logs"
          className="font-mono text-[12px] text-fg-muted underline-offset-4 hover:text-fg hover:underline"
        >
          View all in logs →
        </Link>
      </div>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-line">
            <th className="px-7 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-fg-dim">Time</th>
            <th className="px-3 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-fg-dim">Code</th>
            <th className="px-3 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-fg-dim">Key</th>
            <th className="px-7 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-fg-dim">Error</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line last:border-b-0 hover:bg-surface-2">
              <td className="mono-num px-7 py-4 text-[12px] text-fg-muted">{r.ts}</td>
              <td className="px-3 py-4 font-mono text-[12px] text-red">{r.st}</td>
              <td className="px-3 py-4">
                <Link to="/v2/key" className="font-mono text-[12px] text-fg hover:text-cyan">
                  {r.key}
                </Link>
              </td>
              <td className="px-7 py-4 text-[13px] text-fg-muted">{r.err}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* =========================================================================
   LINKED RESOURCES
   ========================================================================= */

function LinkedResources() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Rule</div>
          <Link
            to="/v2/alert-rules"
            className="mt-3 block text-[15px] font-medium text-fg hover:text-cyan"
          >
            5xx error rate &gt; 2%
          </Link>
          <pre className="mt-4 overflow-x-auto rounded-lg border border-line bg-surface-2 px-3 py-3 font-mono text-[11px] leading-relaxed text-fg-muted">
            <span className="text-cyan">rate</span>(http_requests_total{`{status_class="5xx"}`}[5m])
            {" / "}
            <span className="text-cyan">rate</span>(http_requests_total[5m]) <span className="text-amber">&gt; 0.02</span>
          </pre>
          <div className="mt-4 flex items-center justify-between text-[12px] text-fg-muted">
            <span>
              Severity <span className="font-mono text-red">P0</span>
            </span>
            <span className="font-mono text-fg-dim">3 fires / 24h</span>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Service</div>
          <Link to="/v2/deploy" className="mt-3 block text-[15px] font-medium text-fg hover:text-cyan">
            auth-api
          </Link>
          <div className="mt-1 font-mono text-[12px] text-fg-muted">v1.42.3 → v1.42.2</div>
          <div className="mt-5 space-y-2.5 text-[13px] text-fg-muted">
            <div className="flex items-center justify-between">
              <span>Region</span>
              <span className="font-mono text-fg">bom1</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Pods healthy</span>
              <span className="font-mono text-fg">3 / 8</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Last deploy</span>
              <span className="font-mono text-fg">2h 14m ago</span>
            </div>
          </div>
          <Link
            to="/v2/topology"
            className="mt-5 inline-block font-mono text-[12px] text-cyan underline-offset-4 hover:underline"
          >
            Topology graph →
          </Link>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Ticket &amp; runbook</div>
          <a href="#" className="mt-3 block">
            <div className="text-[15px] font-medium text-fg hover:text-cyan">SUP-2147</div>
            <div className="mt-1 text-[13px] text-fg-muted">[P0] auth-api 5xx spike on bom1</div>
          </a>
          <a href="#" className="mt-5 block border-t border-line pt-4">
            <div className="font-mono text-[13px] text-fg-muted hover:text-fg">auth-api/5xx-spike.md</div>
            <div className="mt-1 text-[12px] text-fg-dim">Runbook</div>
          </a>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface">
        <div className="border-b border-line px-7 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Past similar fires
        </div>
        {[
          { when: "yesterday", title: "5xx spike on bom1, 412 err/min", who: "perkinsjr", dur: "16m", root: "v1.42.0 connection pool tuning" },
          { when: "3d ago", title: "5xx spike on bom1, 287 err/min", who: "chronark", dur: "9m", root: "downstream · planetscale failover" },
          { when: "1w ago", title: "5xx spike on bom1, 342 err/min", who: "perkinsjr", dur: "22m", root: "deploy · v1.41.7 race condition" },
        ].map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-1 gap-2 border-t border-line px-7 py-4 first:border-t-0 lg:grid-cols-[120px_1fr_1fr_80px] lg:items-center lg:gap-6 hover:bg-surface-2"
          >
            <span className="font-mono text-[12px] text-fg-dim">{r.when}</span>
            <span className="text-[14px] text-fg">{r.title}</span>
            <span className="text-[13px] text-fg-muted">{r.root}</span>
            <span className="mono-num text-right text-[12px] text-fg-muted">{r.dur} · {r.who}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   COMMENT BOX
   ========================================================================= */

function CommentBox() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center gap-3 border-b border-line px-7 py-4">
        <img src={AV.chronark} alt="chronark" className="!size-7 !rounded-full" />
        <div className="text-[13px]">
          <span className="font-medium text-fg">chronark</span>
          <span className="ml-2 text-fg-muted">commenting</span>
        </div>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">markdown · ⌘↵ to send</span>
      </div>
      <textarea
        rows={5}
        defaultValue="Rolled back to v1.42.2 — error rate is dropping. Holding alert until 5min steady-state."
        className="block w-full resize-none border-0 bg-surface px-7 py-5 font-mono text-[13px] leading-relaxed text-fg placeholder:text-fg-dim focus:outline-none"
      />
      <div className="flex items-center justify-between border-t border-line px-7 py-4">
        <label className="flex items-center gap-2 text-[12px] text-fg-muted">
          <input type="checkbox" defaultChecked className="size-3.5 rounded border-line-strong" />
          Also notify <span className="font-mono text-fg">#unkey-incidents</span>
        </label>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Save draft
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">
            Post update
          </button>
        </div>
      </div>
    </div>
  );
}
