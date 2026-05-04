import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/runbooks")({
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
    <div className="space-y-12">
      <Header />
      <Hero />
      <Library />
      <SelectedRunbook />
      <Templates />
    </div>
  );
}

/* =========================================================================
   HEADER — confident, breathing room
   ========================================================================= */

function Header() {
  return (
    <header>
      <div className="mb-3 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/incidents">Incidents</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Runbooks</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">Runbooks</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Playbooks your on-call team runs during incidents. One is live right now.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Import from GitHub
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New runbook
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single most important insight: live runbook driving inc-2147
   ========================================================================= */

function Hero() {
  return (
    <section>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
        Right now
      </div>

      <Link
        to="/v2/incident"
        className="block overflow-hidden rounded-2xl border border-cyan/40 bg-cyan/[0.03] p-8 transition-colors hover:bg-cyan/[0.05]"
      >
        <div className="flex items-start gap-3">
          <span className="mt-2 relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <div className="flex-1">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-cyan">
              Live · pinned runbook
            </div>
            <h2 className="mt-2 text-[28px] font-semibold leading-[1.15] tracking-tight text-fg">
              auth-api 5xx spike response
            </h2>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-fg-muted">
              Linked to <span className="text-red">inc-2147</span>, currently active. Used 8 times in the last 30 days — your most-run playbook.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-line pt-8 sm:grid-cols-3">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
              Runs · 30d
            </div>
            <div className="mt-2 mono-num text-[32px] font-semibold leading-none tracking-tighter text-fg">
              8
            </div>
            <div className="mt-2 text-[13px] text-fg-muted">most-used in your workspace</div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
              Avg execute time
            </div>
            <div className="mt-2 mono-num text-[32px] font-semibold leading-none tracking-tighter text-fg">
              6m 12<span className="ml-1 text-[16px] font-normal text-fg-muted">s</span>
            </div>
            <div className="mt-2 text-[13px] text-green">1m faster than last quarter</div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
              Linked alerts
            </div>
            <div className="mt-2 mono-num text-[32px] font-semibold leading-none tracking-tighter text-fg">
              4
            </div>
            <div className="mt-2 text-[13px] text-fg-muted">14 incidents to date</div>
          </div>
        </div>
      </Link>
    </section>
  );
}

/* =========================================================================
   LIBRARY — runbooks + summary stats, looser stacking
   ========================================================================= */

function Library() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
            Library
          </div>
          <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight">
            All runbooks
          </h2>
        </div>
        <div className="flex items-baseline gap-6 text-right">
          <Stat value="32" label="total" />
          <Stat value="12" label="active" />
          <Stat value="4" label="stale" tone="amber" />
        </div>
      </div>

      <FilterBar />

      <div className="mt-6 overflow-hidden rounded-xl border border-line">
        {RUNBOOKS.map((r, i) => (
          <Card key={i} r={r} first={i === 0} />
        ))}
      </div>
    </section>
  );
}

function Stat({ value, label, tone }: { value: string; label: string; tone?: "amber" }) {
  return (
    <div>
      <div
        className={`mono-num text-[22px] font-semibold leading-none tracking-tight ${
          tone === "amber" ? "text-amber" : "text-fg"
        }`}
      >
        {value}
      </div>
      <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
        {label}
      </div>
    </div>
  );
}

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
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex flex-wrap gap-1.5">
        {tags.map(([l, c, on]) => (
          <button
            key={l}
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-[13px] ${
              on === "active"
                ? "border-line-strong bg-surface text-fg"
                : "border-line bg-canvas text-fg-muted hover:text-fg"
            }`}
          >
            {l}
            <span className="font-mono text-[11px] text-fg-dim">{c}</span>
          </button>
        ))}
      </div>
      <span className="ml-auto inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5">
        <span className="font-mono text-[11px] text-fg-dim">⌕</span>
        <input
          placeholder="Search runbooks…"
          className="w-56 bg-transparent text-[13px] text-fg placeholder:text-fg-dim focus:outline-none"
        />
      </span>
    </div>
  );
}

/* =========================================================================
   RUNBOOK CARDS — looser, fewer fields up front
   ========================================================================= */

type Tag = "gateway" | "database" | "billing" | "auth" | "general" | "security";

const TAG_CLS: Record<Tag, string> = {
  gateway: "text-cyan",
  database: "text-blue",
  billing: "text-amber",
  auth: "text-purple",
  general: "text-fg-muted",
  security: "text-red",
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

function Card({ r, first }: { r: Runbook; first: boolean }) {
  return (
    <div
      className={`flex items-center gap-6 px-6 py-5 hover:bg-surface ${
        first ? "" : "border-t border-line"
      } ${r.selected ? "bg-cyan/[0.02]" : ""}`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-3">
          <h3 className={`text-[15px] font-medium tracking-tight ${r.selected ? "text-cyan" : "text-fg"}`}>
            {r.title}
          </h3>
          {r.pinned && (
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-cyan">
              pinned
            </span>
          )}
          {r.stale && (
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-amber">
              stale
            </span>
          )}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-fg-muted">
          {r.tags.map((t, i) => (
            <span key={t} className={`font-mono text-[12px] ${TAG_CLS[t]}`}>
              {i > 0 && <span className="mr-3 text-fg-dim">·</span>}
              {t}
            </span>
          ))}
          <span className="text-fg-dim">·</span>
          <span>last used {r.lastUsed}</span>
        </div>
      </div>

      <div className="hidden w-24 text-right sm:block">
        {r.uses30d !== undefined && r.uses30d > 0 ? (
          <>
            <div className="mono-num text-[18px] font-semibold leading-none tracking-tight text-fg">
              {r.uses30d}
              <span className="ml-0.5 text-[12px] font-normal text-fg-muted">×</span>
            </div>
            <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-dim">
              30d
            </div>
          </>
        ) : (
          <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-dim">
            unused
          </div>
        )}
      </div>

      <div className="hidden w-20 sm:flex -space-x-1.5">
        {r.authors.map((a, i) => (
          <img
            key={i}
            src={a.av}
            alt={a.name}
            title={a.name}
            className="!size-6 ring-2 ring-canvas"
          />
        ))}
      </div>

      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
          Open
        </button>
        <button className="rounded-md border border-cyan/40 bg-cyan/[0.05] px-3 py-1.5 text-[12px] font-medium text-cyan hover:bg-cyan/[0.1]">
          Run
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   SELECTED RUNBOOK — focused step list
   ========================================================================= */

function SelectedRunbook() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
            Preview
          </div>
          <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight">
            auth-api 5xx response
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            10 steps · about 6 minutes to execute · v8, updated 12 days ago
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:text-fg">
            Edit
          </button>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.05] px-4 py-2 text-[13px] font-semibold text-cyan hover:bg-cyan/[0.1]">
            Run
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_240px]">
        <div>
          <Steps />
        </div>
        <aside className="space-y-8">
          <Sidebar />
        </aside>
      </div>
    </section>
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
    <ol className="space-y-7">
      {STEPS.map((s, i) => (
        <li key={i} className="grid grid-cols-[28px_1fr] gap-5">
          <span
            className={`grid size-7 place-items-center rounded-full border font-mono text-[12px] font-semibold ${
              s.done
                ? "border-green/40 bg-green/[0.06] text-green"
                : "border-line-strong bg-surface text-fg"
            }`}
          >
            {s.done ? "✓" : i + 1}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <h4
                className={`text-[15px] font-medium tracking-tight ${
                  s.done ? "text-fg-muted line-through" : "text-fg"
                }`}
              >
                {s.title}
              </h4>
              {s.runnable && (
                <button className="ml-auto rounded-md border border-cyan/40 bg-cyan/[0.05] px-2.5 py-1 font-mono text-[11px] font-medium text-cyan hover:bg-cyan/[0.1]">
                  Run this
                </button>
              )}
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{s.body}</p>
            {s.cmd && (
              <pre className="mt-3 overflow-x-auto rounded-md border border-line bg-canvas px-4 py-2.5 font-mono text-[12px] leading-relaxed text-fg">
                <span className="text-fg-dim">$ </span>
                {s.cmd}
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
    <>
      <SideSection eyebrow="Authors">
        <div className="space-y-2.5">
          <span className="flex items-center gap-2.5">
            <img src={AV.perkinsjr} alt="perkinsjr" className="!size-6" />
            <span className="text-[13px] text-fg">perkinsjr</span>
            <span className="text-[12px] text-fg-dim">primary</span>
          </span>
          <span className="flex items-center gap-2.5">
            <img src={AV.chronark} alt="chronark" className="!size-6" />
            <span className="text-[13px] text-fg">chronark</span>
            <span className="text-[12px] text-fg-dim">co-author</span>
          </span>
        </div>
      </SideSection>

      <SideSection eyebrow="Permissions">
        <div className="text-[13px] text-fg">on-call group</div>
        <div className="mt-1 text-[12px] text-fg-muted">5 people can edit</div>
      </SideSection>

      <SideSection eyebrow="Linked alerts">
        <div className="space-y-1.5">
          {[
            "auth-api · err-rate",
            "auth-api · p99 latency",
            "auth-api · 5xx",
            "auth-api · upstream timeouts",
          ].map((a) => (
            <Link
              key={a}
              to="/v2/alert"
              className="block truncate font-mono text-[12px] text-fg-muted hover:text-cyan"
            >
              {a}
            </Link>
          ))}
        </div>
      </SideSection>

      <SideSection eyebrow="Related runbooks">
        <div className="space-y-1.5">
          {["Database failover", "Webhook backlog drain", "Stale-deploy auto-rollback"].map(
            (a) => (
              <a
                key={a}
                href="#"
                className="block truncate text-[13px] text-fg-muted hover:text-fg"
              >
                {a}
              </a>
            ),
          )}
        </div>
      </SideSection>

      <SideSection eyebrow="Used by incident">
        <Link
          to="/v2/incident"
          className="block rounded-md border border-red/30 bg-red/[0.04] px-3 py-2.5 hover:bg-red/[0.08]"
        >
          <div className="flex items-center gap-2">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-red" />
            </span>
            <span className="font-mono text-[12px] text-red">inc-2147 · active</span>
          </div>
          <div className="mt-1.5 text-[12px] text-fg-muted">auth-api 5xx on bom1</div>
        </Link>
      </SideSection>
    </>
  );
}

function SideSection({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
        {eyebrow}
      </div>
      {children}
    </div>
  );
}

/* =========================================================================
   TEMPLATES — fewer columns, more breathing room
   ========================================================================= */

function Templates() {
  const cards = [
    {
      title: "Incident response",
      desc: "Generic SEV1 incident command playbook. Roster, comms, mitigation, recovery.",
      tone: "red" as const,
    },
    {
      title: "Capacity scaling",
      desc: "Scale up a service ahead of a known traffic event (launch, sale, marketing push).",
      tone: "cyan" as const,
    },
    {
      title: "Security event",
      desc: "Triage suspected key leak, brute-force, or credential stuffing. Includes comms template.",
      tone: "purple" as const,
    },
    {
      title: "Deployment rollback",
      desc: "Standardised rollback for any service. Pre-checks, traffic shift, verification.",
      tone: "amber" as const,
    },
  ];
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
            Templates
          </div>
          <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight">
            Starter playbooks
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">Fork to your workspace and customise.</p>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
          Browse all 14
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map((c) => {
          const accent =
            c.tone === "red"
              ? "text-red"
              : c.tone === "cyan"
                ? "text-cyan"
                : c.tone === "purple"
                  ? "text-purple"
                  : "text-amber";
          return (
            <div
              key={c.title}
              className="rounded-xl border border-line bg-surface p-6 hover:bg-surface-2/40"
            >
              <div
                className={`font-mono text-[11px] uppercase tracking-[0.12em] ${accent}`}
              >
                {c.tone}
              </div>
              <h3 className="mt-2 text-[17px] font-semibold tracking-tight text-fg">
                {c.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{c.desc}</p>
              <div className="mt-5 flex items-center gap-2">
                <button className="rounded-md border border-line-strong bg-canvas px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
                  Preview
                </button>
                <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">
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
