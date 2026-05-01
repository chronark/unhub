import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/runbooks")({
  component: RunbooksPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  michael: "https://avatars.githubusercontent.com/u/148160799?v=4",
};

function RunbooksPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <RunbooksGrid />
        <SelectedRunbook />
      </div>
      <Templates />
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
          <span className="text-fg">Runbooks</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Runbooks</h1>
        <div className="mt-2 text-xs text-fg-muted">
          <strong className="text-fg">32</strong> runbooks
          <span className="text-fg-dim"> · </span>
          <strong className="text-fg">12</strong> most-used
          <span className="text-fg-dim"> · </span>
          <strong className="text-amber">4 stale</strong> (need review)
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Import from GitHub
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + New runbook
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP — 4 tiles
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Total runbooks", v: "32", delta: "12 active · 16 archived", spark: "M0,16 L20,15 L40,15 L60,14 L80,14" },
    { lbl: "Most-used", v: "auth-api 5xx", delta: "8 runs last 30d", color: "fg" as const },
    { lbl: "Avg execute time", v: "6m 12", unit: "s", delta: "p50 · ↓ 1m vs prev", up: true, spark: "M0,12 L20,11 L40,11 L60,10 L80,9" },
    { lbl: "Stale", v: "4", delta: ">180d since edit", color: "amber" as const, spark: "M0,16 L20,16 L40,17 L60,17 L80,17" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x, i) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num leading-none tracking-tighter ${i === 1 ? "text-[14px] font-medium text-fg pt-1" : `text-[26px] font-semibold ${x.color === "amber" ? "text-amber" : "text-fg"}`}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "amber" ? "text-amber" : x.up ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          {x.spark && (
            <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
              <path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
          )}
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  const tags: Array<[string, number, "active" | "off"]> = [
    ["All", 32, "active"],
    ["gateway", 8, "off"],
    ["database", 6, "off"],
    ["billing", 4, "off"],
    ["auth", 7, "off"],
    ["general", 7, "off"],
  ];
  return (
    <section className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface px-4 py-3">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Tags</span>
      <div className="flex flex-wrap gap-1">
        {tags.map(([l, c, on]) => (
          <button
            key={l}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs ${on === "active" ? "border-line-strong bg-surface-2 text-fg" : "border-line bg-surface text-fg-muted hover:text-fg"}`}
          >
            {l}
            <span className="font-mono text-[10px] text-fg-dim">{c}</span>
          </button>
        ))}
      </div>
      <span className="ml-2 text-fg-dim">·</span>
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Status</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
        {["Published", "Draft", "Stale", "All"].map((s, i) => (
          <button key={s} className={`rounded px-2 py-1 ${i === 3 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{s}</button>
        ))}
      </div>
      <span className="ml-auto inline-flex items-center gap-2 rounded-md border border-line bg-surface-2 px-2 py-1">
        <span className="font-mono text-[10px] text-fg-dim">⌕</span>
        <input
          placeholder="Search runbooks…"
          className="w-56 bg-transparent font-mono text-[11px] text-fg placeholder:text-fg-dim focus:outline-none"
        />
      </span>
    </section>
  );
}

/* =========================================================================
   RUNBOOKS GRID
   ========================================================================= */

type Tag = "gateway" | "database" | "billing" | "auth" | "general" | "security";

const TAG_CLS: Record<Tag, string> = {
  gateway: "border-cyan/30 bg-cyan/[0.04] text-cyan",
  database: "border-blue/30 bg-blue/[0.04] text-blue",
  billing: "border-amber/30 bg-amber/[0.04] text-amber",
  auth: "border-purple/30 bg-purple/[0.04] text-purple",
  general: "border-line-strong bg-surface-2 text-fg-muted",
  security: "border-red/30 bg-red/[0.04] text-red",
};

type Runbook = {
  title: string;
  tags: Tag[];
  lastUsed: string;
  lastUpdated: string;
  authors: Array<{ name: string; av: string }>;
  alertsLinked: number;
  incidentsLinked: number;
  pinned?: boolean;
  selected?: boolean;
  stale?: boolean;
  uses30d?: number;
};

const RUNBOOKS: Runbook[] = [
  {
    title: "auth-api 5xx spike response",
    tags: ["auth", "gateway"],
    lastUsed: "active now (inc-2147)",
    lastUpdated: "12d ago",
    authors: [{ name: "perkinsjr", av: AV.perkinsjr }, { name: "chronark", av: AV.chronark }],
    alertsLinked: 4,
    incidentsLinked: 14,
    pinned: true,
    selected: true,
    uses30d: 8,
  },
  {
    title: "Database failover",
    tags: ["database"],
    lastUsed: "14d ago",
    lastUpdated: "8d ago",
    authors: [{ name: "Flo4604", av: AV.flo }, { name: "ogzhanolguncu", av: AV.ogzhan }],
    alertsLinked: 3,
    incidentsLinked: 4,
    uses30d: 1,
  },
  {
    title: "Webhook backlog drain",
    tags: ["billing", "general"],
    lastUsed: "3d ago",
    lastUpdated: "2d ago",
    authors: [{ name: "Flo4604", av: AV.flo }],
    alertsLinked: 2,
    incidentsLinked: 7,
    uses30d: 2,
  },
  {
    title: "Cert renewal failure",
    tags: ["gateway", "general"],
    lastUsed: "25d ago",
    lastUpdated: "9d ago",
    authors: [{ name: "michael", av: AV.michael }],
    alertsLinked: 2,
    incidentsLinked: 2,
    uses30d: 1,
  },
  {
    title: "Gateway false-positive triage",
    tags: ["gateway", "auth"],
    lastUsed: "21d ago",
    lastUpdated: "21d ago",
    authors: [{ name: "Flo4604", av: AV.flo }, { name: "chronark", av: AV.chronark }],
    alertsLinked: 5,
    incidentsLinked: 3,
    uses30d: 2,
  },
  {
    title: "Mail delivery troubleshoot",
    tags: ["general"],
    lastUsed: "9d ago",
    lastUpdated: "1y ago",
    authors: [{ name: "ogzhanolguncu", av: AV.ogzhan }],
    alertsLinked: 1,
    incidentsLinked: 2,
    stale: true,
    uses30d: 1,
  },
  {
    title: "KV namespace flush",
    tags: ["database", "general"],
    lastUsed: "12d ago",
    lastUpdated: "32d ago",
    authors: [{ name: "Flo4604", av: AV.flo }],
    alertsLinked: 0,
    incidentsLinked: 1,
    uses30d: 1,
  },
  {
    title: "Customer-key leaked playbook",
    tags: ["security", "auth"],
    lastUsed: "32d ago",
    lastUpdated: "7d ago",
    authors: [{ name: "chronark", av: AV.chronark }, { name: "perkinsjr", av: AV.perkinsjr }],
    alertsLinked: 3,
    incidentsLinked: 6,
    uses30d: 1,
  },
  {
    title: "Onboarding new on-call engineer",
    tags: ["general"],
    lastUsed: "2mo ago",
    lastUpdated: "210d ago",
    authors: [{ name: "michael", av: AV.michael }, { name: "perkinsjr", av: AV.perkinsjr }],
    alertsLinked: 0,
    incidentsLinked: 0,
    stale: true,
  },
  {
    title: "Stripe webhook signature mismatch",
    tags: ["billing"],
    lastUsed: "34d ago",
    lastUpdated: "34d ago",
    authors: [{ name: "perkinsjr", av: AV.perkinsjr }],
    alertsLinked: 2,
    incidentsLinked: 3,
    uses30d: 0,
  },
  {
    title: "ap-south-1 isolated drift",
    tags: ["gateway", "general"],
    lastUsed: "9d ago",
    lastUpdated: "10d ago",
    authors: [{ name: "ogzhanolguncu", av: AV.ogzhan }],
    alertsLinked: 1,
    incidentsLinked: 2,
    uses30d: 1,
  },
  {
    title: "Stale-deploy auto-rollback",
    tags: ["general"],
    lastUsed: "18d ago",
    lastUpdated: "18d ago",
    authors: [{ name: "chronark", av: AV.chronark }],
    alertsLinked: 0,
    incidentsLinked: 1,
    uses30d: 1,
  },
];

function RunbooksGrid() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">All runbooks</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 of 32 visible</div>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px]">
          <span className="text-fg-dim">sort:</span>
          <button className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 text-fg">most-used</button>
          <button className="rounded border border-line bg-surface px-2 py-0.5 text-fg-muted hover:text-fg">recent</button>
          <button className="rounded border border-line bg-surface px-2 py-0.5 text-fg-muted hover:text-fg">a→z</button>
        </div>
      </div>
      <div className="divide-y divide-line">
        {RUNBOOKS.map((r, i) => (
          <Card key={i} r={r} />
        ))}
      </div>
    </div>
  );
}

function Card({ r }: { r: Runbook }) {
  return (
    <div className={`px-4 py-3 hover:bg-surface-2/40 ${r.selected ? "bg-surface-2/60 ring-1 ring-cyan/30" : ""}`}>
      {r.pinned && (
        <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/[0.04] px-2 py-px font-mono text-[9.5px] uppercase tracking-wider text-cyan">
          <span>★</span> pinned · most-used · linked from active inc-2147
        </div>
      )}
      <div className="flex items-center gap-2">
        <h4 className={`text-[13.5px] font-medium ${r.selected ? "text-cyan" : "text-fg"}`}>
          {r.title}
        </h4>
        {r.stale && (
          <span className="rounded border border-amber/30 bg-amber/[0.04] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">
            stale · review
          </span>
        )}
        {r.uses30d !== undefined && r.uses30d > 0 && (
          <span className="ml-auto inline-flex items-center gap-1 font-mono text-[10px] text-fg-dim">
            <span className="size-1 rounded-full bg-cyan" />
            <span className="mono-num text-fg">{r.uses30d}×</span> last 30d
          </span>
        )}
      </div>

      <div className="mt-1.5 flex flex-wrap items-center gap-1">
        {r.tags.map((t) => (
          <span key={t} className={`rounded border px-1.5 py-px font-mono text-[9.5px] ${TAG_CLS[t]}`}>
            {t}
          </span>
        ))}
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10.5px] text-fg-dim">
        <span>last used <span className="text-fg-muted">{r.lastUsed}</span></span>
        <span>·</span>
        <span>updated <span className="text-fg-muted">{r.lastUpdated}</span></span>
        <span>·</span>
        <span><span className="text-fg-muted">{r.alertsLinked}</span> alerts</span>
        <span>·</span>
        <span><span className="text-fg-muted">{r.incidentsLinked}</span> incidents</span>
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <div className="flex -space-x-1.5">
          {r.authors.map((a, i) => (
            <img key={i} src={a.av} alt={a.name} title={a.name} className="!size-5 ring-2 ring-surface" />
          ))}
        </div>
        <div className="flex gap-1.5">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10.5px] text-fg-muted hover:text-fg">
            Open
          </button>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.05] px-2.5 py-1 font-mono text-[10.5px] font-medium text-cyan hover:bg-cyan/[0.1]">
            ▶ Run
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SELECTED RUNBOOK PREVIEW
   ========================================================================= */

function SelectedRunbook() {
  return (
    <aside className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-3.5">
        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-wider text-cyan">runbook · pinned</div>
          <h3 className="mt-0.5 text-[16px] font-semibold tracking-tighter">auth-api 5xx response</h3>
          <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] text-fg-dim">
            <span>step-by-step playbook · ~10 steps · ~6 min execute</span>
          </div>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">Edit</button>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.05] px-2.5 py-1 text-[11px] font-semibold text-cyan hover:bg-cyan/[0.1]">▶ Run</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_180px]">
        <div className="border-b border-line px-5 py-4 lg:border-b-0 lg:border-r">
          <Steps />
        </div>
        <div className="px-4 py-4">
          <Sidebar />
        </div>
      </div>
    </aside>
  );
}

const STEPS: Array<{
  title: string;
  body: React.ReactNode;
  cmd?: string;
  checkbox?: boolean;
  runnable?: boolean;
  done?: boolean;
}> = [
  {
    title: "Acknowledge the page",
    body: <>Ack from PagerDuty SMS or app. If you don't ack within 5 min, the secondary on-call gets paged automatically.</>,
    checkbox: true,
    done: true,
  },
  {
    title: "Join the war room",
    body: <>Click into <code className="font-mono text-cyan">#inc-XXXX</code> created by the bot. Everything is bridged: chat, status updates, audit log.</>,
    checkbox: true,
    done: true,
  },
  {
    title: "Confirm scope",
    body: <>Open the Diagnostics tab — check error rate, latency, traffic, and replica lag panels. Note the regions affected.</>,
    cmd: "unkey-cli incident scope --service=auth-api --since=10m",
    runnable: true,
  },
  {
    title: "Drain the worst region",
    body: <>If a single region is the source, drain its traffic to healthy peers first. This buys time and isolates the blast radius.</>,
    cmd: "unkey-cli edge drain auth-api --region=$REGION --to=auto",
    runnable: true,
  },
  {
    title: "Identify the suspect deploy",
    body: <>Look at deploys in the last 30 minutes. If a regression is obvious from the diff, prefer rollback over hot-fix — rollback ETA is &lt; 90s, hot-fix is 15min minimum.</>,
    cmd: "unkey-cli deploy list --service=auth-api --since=30m",
    runnable: true,
  },
  {
    title: "Roll back to the previous version",
    body: <>Triggers a no-build redeploy from the previous artifact. Cached builds make this safe and fast.</>,
    cmd: "unkey-cli deploy rollback auth-api --to=previous --confirm",
    runnable: true,
  },
  {
    title: "Verify recovery",
    body: <>Watch the error rate panel. Target: &lt; 1% sustained for 5 minutes before declaring mitigated.</>,
    checkbox: true,
  },
  {
    title: "Notify enterprise customers",
    body: <>If &gt;100 enterprise users were affected, send the customer comms template. Use <code className="font-mono text-cyan">enterprise-incident-monitoring</code> while you watch the recovery.</>,
    runnable: true,
  },
  {
    title: "Update the public status page",
    body: <>Move from <code className="font-mono text-amber">investigating</code> → <code className="font-mono text-amber">monitoring</code> → <code className="font-mono text-green">resolved</code>. Don't skip a status — customers refresh during incidents.</>,
    runnable: true,
  },
  {
    title: "Schedule postmortem",
    body: <>Once resolved, schedule the postmortem within 48h. The bot auto-fills the timeline and roster from the incident page.</>,
    cmd: "unkey-cli incident postmortem inc-XXXX --schedule=tomorrow-10am",
    runnable: true,
  },
];

function Steps() {
  return (
    <ol className="space-y-3">
      {STEPS.map((s, i) => (
        <li key={i} className="grid grid-cols-[24px_1fr] gap-3">
          <span className={`grid size-6 place-items-center rounded-full border font-mono text-[11px] font-semibold ${s.done ? "border-green/40 bg-green/[0.06] text-green" : "border-line-strong bg-surface-2 text-fg"}`}>
            {s.done ? "✓" : i + 1}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h4 className={`text-[13px] font-medium ${s.done ? "text-fg-muted line-through" : "text-fg"}`}>{s.title}</h4>
              {s.checkbox && !s.done && (
                <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">manual</span>
              )}
              {s.runnable && (
                <button className="ml-auto rounded-md border border-cyan/40 bg-cyan/[0.05] px-2 py-0.5 font-mono text-[9.5px] font-medium text-cyan hover:bg-cyan/[0.1]">
                  ▶ Run this
                </button>
              )}
            </div>
            <div className="mt-1 text-[11.5px] leading-relaxed text-fg-muted">{s.body}</div>
            {s.cmd && (
              <pre className="mt-1.5 overflow-x-auto rounded-md border border-line bg-canvas/60 px-3 py-2 font-mono text-[11px] leading-relaxed text-fg">
                <span className="text-fg-dim">$ </span>{s.cmd}
              </pre>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

function Sidebar() {
  return (
    <div className="space-y-4 text-[11.5px]">
      <div>
        <div className="font-mono text-[9.5px] uppercase tracking-wider text-fg-dim">Last updated</div>
        <div className="mt-1 text-fg">12 days ago</div>
        <div className="font-mono text-[10px] text-fg-muted">v8 · changelog</div>
      </div>
      <div className="border-t border-line pt-3">
        <div className="font-mono text-[9.5px] uppercase tracking-wider text-fg-dim">Authors</div>
        <div className="mt-1.5 space-y-1.5">
          <span className="flex items-center gap-1.5">
            <img src={AV.perkinsjr} alt="perkinsjr" />
            <span className="text-fg">perkinsjr</span>
            <span className="text-fg-dim">primary</span>
          </span>
          <span className="flex items-center gap-1.5">
            <img src={AV.chronark} alt="chronark" />
            <span className="text-fg">chronark</span>
            <span className="text-fg-dim">co-author</span>
          </span>
        </div>
      </div>
      <div className="border-t border-line pt-3">
        <div className="font-mono text-[9.5px] uppercase tracking-wider text-fg-dim">Who can edit</div>
        <div className="mt-1 text-fg">on-call group</div>
        <div className="font-mono text-[10px] text-fg-muted">5 people</div>
      </div>
      <div className="border-t border-line pt-3">
        <div className="font-mono text-[9.5px] uppercase tracking-wider text-fg-dim">Linked alerts</div>
        <div className="mt-1.5 space-y-1">
          {[
            "auth-api · err-rate",
            "auth-api · p99 latency",
            "auth-api · 5xx",
            "auth-api · upstream timeouts",
          ].map((a) => (
            <Link key={a} to="/app/alert" className="block truncate font-mono text-[10.5px] text-fg-muted hover:text-cyan">
              ↗ {a}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-line pt-3">
        <div className="font-mono text-[9.5px] uppercase tracking-wider text-fg-dim">Related runbooks</div>
        <div className="mt-1.5 space-y-1">
          {[
            "Database failover",
            "Webhook backlog drain",
            "Stale-deploy auto-rollback",
          ].map((a) => (
            <a key={a} href="#" className="block truncate font-mono text-[10.5px] text-fg-muted hover:text-fg">
              ▸ {a}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-line pt-3">
        <div className="font-mono text-[9.5px] uppercase tracking-wider text-fg-dim">Used by incident</div>
        <Link to="/app/incident" className="mt-1.5 block rounded-md border border-red/30 bg-red/[0.04] px-2 py-1.5 hover:bg-red/[0.08]">
          <div className="flex items-center gap-1.5">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-red" />
            </span>
            <span className="font-mono text-[10px] text-red">inc-2147 · active</span>
          </div>
          <div className="mt-1 text-[10.5px] text-fg-muted">auth-api 5xx on bom1</div>
        </Link>
      </div>
    </div>
  );
}

/* =========================================================================
   TEMPLATES
   ========================================================================= */

function Templates() {
  const cards = [
    { title: "Incident response", desc: "Generic SEV1 incident command playbook. Roster, comms, mitigation, recovery.", icon: "⚠", tone: "red" as const },
    { title: "Capacity scaling", desc: "Scale up a service ahead of a known traffic event (launch, sale, marketing push).", icon: "↗", tone: "cyan" as const },
    { title: "Security event", desc: "Triage suspected key leak, brute-force, or credential stuffing. Includes comms template.", icon: "⛨", tone: "purple" as const },
    { title: "Deployment rollback", desc: "Standardised rollback for any service. Pre-checks, traffic shift, verification.", icon: "↶", tone: "amber" as const },
  ];
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Templates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">starter playbooks · fork to your workspace</div>
        </div>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">browse all 14 →</a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-4">
        {cards.map((c) => {
          const tone =
            c.tone === "red" ? "text-red border-red/30 bg-red/[0.03]" :
            c.tone === "cyan" ? "text-cyan border-cyan/30 bg-cyan/[0.03]" :
            c.tone === "purple" ? "text-purple border-purple/30 bg-purple/[0.03]" :
            "text-amber border-amber/30 bg-amber/[0.03]";
          return (
            <div key={c.title} className="bg-surface px-5 py-4 hover:bg-surface-2/40">
              <div className={`inline-flex size-7 items-center justify-center rounded-md border ${tone} font-mono text-[12px]`}>
                {c.icon}
              </div>
              <h4 className="mt-2.5 text-[13px] font-medium text-fg">{c.title}</h4>
              <p className="mt-1 text-[11.5px] leading-relaxed text-fg-muted">{c.desc}</p>
              <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
                <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10.5px] text-fg-muted hover:text-fg">
                  Preview
                </button>
                <button className="rounded-md border border-fg bg-fg px-2.5 py-1 font-mono text-[10.5px] font-semibold text-canvas hover:bg-fg/90">
                  Fork
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
