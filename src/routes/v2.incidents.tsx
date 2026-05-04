import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/incidents")({
  component: IncidentsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  michael: "https://avatars.githubusercontent.com/u/148160799?v=4",
};

function IncidentsPage() {
  return (
    <div className="space-y-12 pb-16">
      <Header />
      <Hero />
      <Reliability />
      <Density />
      <IncidentsList />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-wider text-fg-dim">
          <Link to="/v2" className="hover:text-fg">Workspace</Link>
          <span>/</span>
          <span className="text-fg-muted">Incidents</span>
        </div>
        <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Incidents</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          One SEV1 is firing right now. Everything else has been resolved within target.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Link to="/v2/oncall" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          On-call rotations
        </Link>
        <Link to="/v2/runbooks" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Runbooks
        </Link>
        <Link to="/v2/postmortem" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Post-mortems
        </Link>
        <button className="rounded-md border border-red bg-red px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-red/90">
          Declare incident
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single primary insight: the active incident
   ========================================================================= */

function Hero() {
  return (
    <section>
      <div className="mb-4 flex items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Active now</span>
      </div>
      <article className="rounded-2xl border border-red/30 bg-gradient-to-b from-red/[0.06] to-surface px-8 py-8">
        <div className="flex items-center gap-3">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
            <span className="relative inline-flex size-2.5 rounded-full bg-red" />
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-red">
            SEV1 firing
          </span>
          <span className="font-mono text-[11px] text-fg-dim">#inc-2147</span>
        </div>

        <h2 className="mt-5 max-w-3xl text-[28px] font-semibold leading-[1.15] tracking-tight text-fg">
          <code className="font-mono text-fg">auth-api</code> 5xx spike on{" "}
          <code className="font-mono text-amber">bom1</code>
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-x-10 gap-y-6 lg:grid-cols-4">
          <Stat label="Error rate" value="12.4" unit="%" tone="red" />
          <Stat label="Started" value="14m" unit="ago" tone="red" />
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Commander</div>
            <div className="mt-2 flex items-center gap-2">
              <img src={AV.perkinsjr} alt="perkinsjr" className="size-6 rounded-full" />
              <span className="text-[16px] text-fg">perkinsjr</span>
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Source</div>
            <div className="mt-2">
              <Link to="/v2/alert" className="text-[16px] text-cyan hover:underline">
                auth-api err-rate
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-red/15 pt-6">
          <Link to="/v2/incident" className="rounded-md border border-red bg-red px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-red/90">
            Open incident page
          </Link>
          <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium hover:bg-surface-2">
            Join war room
          </button>
          <span className="ml-auto font-mono text-[11px] text-fg-dim">SUP-2147 · mail-service impacted</span>
        </div>
      </article>
    </section>
  );
}

function Stat({ label, value, unit, tone }: { label: string; value: string; unit?: string; tone?: "red" | "amber" | "green" }) {
  const color = tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className={`mono-num text-[32px] font-semibold leading-none tracking-tight ${color}`}>{value}</span>
        {unit && <span className="text-[14px] text-fg-muted">{unit}</span>}
      </div>
    </div>
  );
}

/* =========================================================================
   RELIABILITY — three large supporting stats
   ========================================================================= */

function Reliability() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Reliability</div>
          <h2 className="mt-1 text-[18px] font-medium text-fg">Last 30 days</h2>
        </div>
        <span className="font-mono text-[11px] text-fg-dim">14 resolved · 3 high-severity</span>
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
        <BigStat
          label="Mean time to resolve"
          value="18"
          unit="min"
          context="p50 · target 25m"
          tone="green"
        />
        <BigStat
          label="Mean time to acknowledge"
          value="3:42"
          context="14s faster than prev period"
          tone="green"
        />
        <BigStat
          label="Customer-impacting"
          value="4"
          unit="/quarter"
          context="1 enterprise SLA hit"
          tone="amber"
        />
      </div>
    </section>
  );
}

function BigStat({ label, value, unit, context, tone }: { label: string; value: string; unit?: string; context: string; tone?: "green" | "amber" | "red" }) {
  const accent = tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg-muted";
  return (
    <div className="bg-surface px-7 py-7">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-fg">{value}</span>
        {unit && <span className="text-[16px] text-fg-muted">{unit}</span>}
      </div>
      <div className={`mt-3 text-[13px] ${accent}`}>{context}</div>
    </div>
  );
}

/* =========================================================================
   DENSITY — heatmap, supporting context
   ========================================================================= */

function Density() {
  const map: Record<number, { sev: Sev; n: number }> = {
    0: { sev: "SEV1", n: 1 },
    3: { sev: "SEV1", n: 1 },
    9: { sev: "SEV2", n: 1 },
    14: { sev: "SEV0", n: 1 },
    18: { sev: "SEV2", n: 1 },
    21: { sev: "SEV1", n: 1 },
    25: { sev: "SEV3", n: 1 },
    27: { sev: "SEV2", n: 1 },
    29: { sev: "SEV3", n: 1 },
  };
  const cells = Array.from({ length: 30 }, (_, i) => map[i] || null);
  const sevCls = (s: Sev) =>
    s === "SEV0" ? "bg-red ring-1 ring-red/60" :
    s === "SEV1" ? "bg-red/80 ring-1 ring-red/40" :
    s === "SEV2" ? "bg-amber/80 ring-1 ring-amber/40" :
    "bg-amber/40";

  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Density</div>
          <h2 className="mt-1 text-[18px] font-medium text-fg">When incidents fired</h2>
        </div>
        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[2px] bg-red" /> SEV0
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[2px] bg-red/80" /> SEV1
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[2px] bg-amber/80" /> SEV2
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[2px] bg-amber/40" /> SEV3
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface px-8 py-8">
        <div className="grid gap-1.5" style={{ gridTemplateColumns: "repeat(30, 1fr)" }}>
          {cells.map((c, i) => (
            <div
              key={i}
              className={`aspect-square rounded-[3px] ${c ? sevCls(c.sev) : "bg-surface-2"}`}
              title={c ? `${c.sev} · ${30 - i}d ago` : `no incident · ${30 - i}d ago`}
            />
          ))}
        </div>
        <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>30d ago</span>
          <span>15d ago</span>
          <span>today</span>
        </div>
        <p className="mt-6 text-[13px] text-fg-muted">
          9 incidents over the last 30 days — 1 SEV0, 3 SEV1, 3 SEV2, 2 SEV3. Down 22% versus the previous period.
        </p>
      </div>
    </section>
  );
}

/* =========================================================================
   INCIDENTS LIST
   ========================================================================= */

type Sev = "SEV0" | "SEV1" | "SEV2" | "SEV3";
type Status = "active" | "mitigated" | "resolved" | "postmortem-pending";
type Impact = "yes" | "no" | "investigating";

type Incident = {
  id: string;
  sev: Sev;
  title: React.ReactNode;
  status: Status;
  commander: { name: string; av: string };
  started: string;
  duration: string;
  services: string[];
  impact: Impact;
  source: { kind: "alert" | "manual" | "synthetic"; label: string; href?: "/v2/alerts" | "/v2/alert" };
  pmPublished?: boolean;
};

const INCIDENTS: Incident[] = [
  {
    id: "inc-2147",
    sev: "SEV1",
    title: <>auth-api 5xx spike on <code className="font-mono text-amber">bom1</code></>,
    status: "active",
    commander: { name: "perkinsjr", av: AV.perkinsjr },
    started: "14m ago",
    duration: "14m+",
    services: ["auth-api", "mail-service"],
    impact: "yes",
    source: { kind: "alert", label: "auth-api err-rate", href: "/v2/alert" },
  },
  {
    id: "inc-2146",
    sev: "SEV1",
    title: <>Webhook delivery delayed 14min</>,
    status: "postmortem-pending",
    commander: { name: "Flo4604", av: AV.flo },
    started: "3d ago",
    duration: "23m",
    services: ["webhook-dispatcher", "billing-worker"],
    impact: "yes",
    source: { kind: "alert", label: "webhook lag", href: "/v2/alerts" },
  },
  {
    id: "inc-2143",
    sev: "SEV2",
    title: <>ap-south-1 intermittent connectivity</>,
    status: "resolved",
    commander: { name: "ogzhanolguncu", av: AV.ogzhan },
    started: "9d ago",
    duration: "42m",
    services: ["edge-router", "auth-api"],
    impact: "no",
    source: { kind: "synthetic", label: "synthetic probe" },
  },
  {
    id: "inc-2138",
    sev: "SEV0",
    title: <>prod-postgres-iad failover</>,
    status: "resolved",
    commander: { name: "perkinsjr", av: AV.perkinsjr },
    started: "14d ago",
    duration: "47m",
    services: ["auth-api", "billing-worker", "analytics-ingestor"],
    impact: "yes",
    source: { kind: "alert", label: "pg replica lag", href: "/v2/alerts" },
    pmPublished: true,
  },
  {
    id: "inc-2134",
    sev: "SEV2",
    title: <>Brief dashboard outage during deploy</>,
    status: "resolved",
    commander: { name: "chronark", av: AV.chronark },
    started: "18d ago",
    duration: "8m",
    services: ["dashboard"],
    impact: "investigating",
    source: { kind: "manual", label: "manual" },
  },
  {
    id: "inc-2128",
    sev: "SEV1",
    title: <>Gateway false-positive on /v1/keys.verify</>,
    status: "resolved",
    commander: { name: "Flo4604", av: AV.flo },
    started: "21d ago",
    duration: "8m",
    services: ["edge-router"],
    impact: "yes",
    source: { kind: "alert", label: "WAF block-rate", href: "/v2/alerts" },
    pmPublished: true,
  },
  {
    id: "inc-2122",
    sev: "SEV3",
    title: <>Cert renewal anomaly</>,
    status: "resolved",
    commander: { name: "michael", av: AV.michael },
    started: "25d ago",
    duration: "1h 12m",
    services: ["edge-router"],
    impact: "no",
    source: { kind: "synthetic", label: "ssl probe" },
  },
  {
    id: "inc-2118",
    sev: "SEV2",
    title: <>analytics-ingestor partition lag</>,
    status: "resolved",
    commander: { name: "ogzhanolguncu", av: AV.ogzhan },
    started: "27d ago",
    duration: "18m",
    services: ["analytics-ingestor"],
    impact: "no",
    source: { kind: "alert", label: "ch-lag", href: "/v2/alerts" },
  },
  {
    id: "inc-2114",
    sev: "SEV3",
    title: <>billing-worker stripe webhook backlog</>,
    status: "resolved",
    commander: { name: "perkinsjr", av: AV.perkinsjr },
    started: "29d ago",
    duration: "34m",
    services: ["billing-worker"],
    impact: "investigating",
    source: { kind: "alert", label: "stripe webhook lag", href: "/v2/alerts" },
  },
  {
    id: "inc-2112",
    sev: "SEV2",
    title: <>cdg1 KV replica lag</>,
    status: "resolved",
    commander: { name: "Flo4604", av: AV.flo },
    started: "30d ago",
    duration: "22m",
    services: ["edge-router"],
    impact: "no",
    source: { kind: "synthetic", label: "kv probe" },
  },
  {
    id: "inc-2108",
    sev: "SEV3",
    title: <>mail-service smtp upstream timeouts</>,
    status: "resolved",
    commander: { name: "ogzhanolguncu", av: AV.ogzhan },
    started: "31d ago",
    duration: "11m",
    services: ["mail-service"],
    impact: "no",
    source: { kind: "alert", label: "mail-deliv", href: "/v2/alerts" },
  },
  {
    id: "inc-2104",
    sev: "SEV2",
    title: <>Customer leaked key on public repo</>,
    status: "resolved",
    commander: { name: "chronark", av: AV.chronark },
    started: "32d ago",
    duration: "6m",
    services: ["auth-api"],
    impact: "yes",
    source: { kind: "alert", label: "leaked-key scanner", href: "/v2/alerts" },
    pmPublished: true,
  },
  {
    id: "inc-2099",
    sev: "SEV3",
    title: <>edge-router config drift on lhr1</>,
    status: "resolved",
    commander: { name: "michael", av: AV.michael },
    started: "33d ago",
    duration: "14m",
    services: ["edge-router"],
    impact: "no",
    source: { kind: "synthetic", label: "drift check" },
  },
  {
    id: "inc-2096",
    sev: "SEV2",
    title: <>Stripe webhook signature mismatch</>,
    status: "resolved",
    commander: { name: "perkinsjr", av: AV.perkinsjr },
    started: "34d ago",
    duration: "1h 04m",
    services: ["billing-worker"],
    impact: "yes",
    source: { kind: "manual", label: "manual" },
  },
  {
    id: "inc-2092",
    sev: "SEV3",
    title: <>iad1 DNS resolver flap</>,
    status: "resolved",
    commander: { name: "Flo4604", av: AV.flo },
    started: "36d ago",
    duration: "9m",
    services: ["edge-router"],
    impact: "no",
    source: { kind: "synthetic", label: "dns probe" },
  },
];

function IncidentsList() {
  const tabs: Array<[string, number, "active" | "amber" | "muted" | "fg"]> = [
    ["Active", 1, "active"],
    ["PM-pending", 2, "amber"],
    ["Resolved", 14, "muted"],
    ["All", 17, "fg"],
  ];
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">History</div>
          <h2 className="mt-1 text-[18px] font-medium text-fg">All incidents</h2>
        </div>
        <span className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5">
          <span className="font-mono text-[11px] text-fg-dim">Search</span>
          <input
            placeholder="title, service, commander…"
            className="w-56 bg-transparent font-mono text-[11px] text-fg placeholder:text-fg-dim focus:outline-none"
          />
        </span>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {tabs.map(([l, c, t], i) => {
          const cls =
            t === "active" ? "border-red/40 bg-red/[0.06] text-red" :
            t === "amber" ? "border-amber/30 bg-amber/[0.04] text-amber" :
            i === 3 ? "border-line-strong bg-surface-2 text-fg" :
            "border-line bg-surface text-fg-muted hover:text-fg";
          return (
            <button key={l} className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-[13px] font-medium ${cls}`}>
              {l}
              <span className="mono-num font-mono text-[11px] text-fg-dim">{c}</span>
            </button>
          );
        })}
        <span className="ml-auto inline-flex items-center gap-3 font-mono text-[11px] text-fg-muted">
          <span className="text-fg-dim">Range</span>
          <div className="flex gap-0.5 rounded-md border border-line bg-surface p-[3px]">
            {["7d", "30d", "90d", "Custom"].map((s, i) => (
              <button key={s} className={`rounded px-2 py-1 ${i === 1 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{s}</button>
            ))}
          </div>
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[64px_1fr_140px_140px_120px_90px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Sev</span>
          <span>Incident</span>
          <span>Status</span>
          <span>Commander</span>
          <span>Started</span>
          <span className="text-right">Duration</span>
        </div>
        {INCIDENTS.map((inc) => (
          <Row key={inc.id} inc={inc} />
        ))}
        <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[12px] text-fg-muted">
          <span>Showing 15 of <strong className="text-fg">17</strong> incidents · last 30 days</span>
          <a href="#" className="font-mono text-[11px] text-fg-dim hover:text-fg">load older</a>
        </div>
      </div>
    </section>
  );
}

function Row({ inc }: { inc: Incident }) {
  const sevCls =
    inc.sev === "SEV0" ? "border-red/40 bg-red/[0.08] text-red" :
    inc.sev === "SEV1" ? "border-red/40 bg-red/[0.05] text-red" :
    inc.sev === "SEV2" ? "border-amber/40 bg-amber/[0.05] text-amber" :
    "border-line-strong bg-surface-2 text-fg-muted";

  const isActive = inc.status === "active";
  return (
    <Link
      to="/v2/incident"
      className={`grid grid-cols-[64px_1fr_140px_140px_120px_90px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2 ${isActive ? "bg-red/[0.025]" : ""}`}
    >
      <span className={`pill border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${sevCls}`}>
        {inc.sev}
      </span>
      <div className="min-w-0">
        <div className="truncate text-fg">{inc.title}</div>
        <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-fg-dim">
          <span>{inc.id}</span>
          <span>·</span>
          <span className="truncate">{inc.services.join(", ")}</span>
          {inc.impact === "yes" && (
            <>
              <span>·</span>
              <span className="text-red">customer impact</span>
            </>
          )}
        </div>
      </div>
      <StatusPill status={inc.status} />
      <span className="flex items-center gap-2">
        <img src={inc.commander.av} alt={inc.commander.name} className="size-5 rounded-full" />
        <span className="truncate text-fg-muted">{inc.commander.name}</span>
      </span>
      <span className="font-mono text-[11px] text-fg-dim">{inc.started}</span>
      <span className={`mono-num text-right ${isActive ? "text-red" : "text-fg-muted"}`}>{inc.duration}</span>
    </Link>
  );
}

function StatusPill({ status }: { status: Status }) {
  if (status === "active") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-red/40 bg-red/[0.05] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-red">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
          <span className="relative inline-flex size-1.5 rounded-full bg-red" />
        </span>
        firing
      </span>
    );
  }
  if (status === "mitigated") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-amber/40 bg-amber/[0.05] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">
        <span className="size-1.5 rounded-full bg-amber" />
        mitigated
      </span>
    );
  }
  if (status === "postmortem-pending") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-amber/40 bg-amber/[0.05] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">
        <span className="size-1.5 rounded-full bg-amber" />
        pm-pending
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-green/40 bg-green/[0.04] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-green">
      <span className="size-1.5 rounded-full bg-green" />
      resolved
    </span>
  );
}
