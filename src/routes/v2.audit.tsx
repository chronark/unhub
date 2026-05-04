import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/audit")({
  component: AuditLogPage,
});

function AuditLogPage() {
  return (
    <div className="space-y-12 pb-16">
      <Header />
      <Hero />
      <ActivitySection />
      <DetailSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-col gap-6 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
          Workspace · ws_unkey_inc
        </span>
        <h1 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">
          Audit log
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          Every change to keys, identities, gateways, and settings — who did it, where from, and what
          shifted.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Search
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Export CSV
        </button>
        <Link
          to="/v2/logs"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg"
        >
          Open in Logs
        </Link>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single primary insight + supporting stats
   ========================================================================= */

function Hero() {
  return (
    <section>
      <Eyebrow>Last 24 hours</Eyebrow>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Primary insight */}
        <div className="rounded-2xl border border-line bg-surface p-8">
          <div className="flex items-baseline gap-3">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tight text-fg">
              1,418
            </span>
            <span className="text-[14px] text-fg-muted">events</span>
          </div>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-fg">
            Up <span className="text-green">6%</span> over the prior day. Activity is dominated by
            key changes, with a small but elevated cluster of destructive actions.
          </p>
          <Spark />
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 text-[13px] text-fg-muted">
            <span>
              <span className="mono-num text-fg">47,212</span> events in 30 days
            </span>
            <span className="text-fg-dim">·</span>
            <span>retained 1 year on Pro</span>
            <span className="text-fg-dim">·</span>
            <span>forever on Enterprise</span>
          </div>
        </div>

        {/* Two supporting stats */}
        <div className="grid grid-cols-1 gap-4">
          <StatCard
            label="Config changes"
            value="84"
            tone="amber"
            caption="Drift detected on 3 firewall rules"
          />
          <StatCard
            label="Destructive actions"
            value="7"
            tone="red"
            caption="3 keys revoked · 2 envs deleted · 2 KV namespaces"
          />
        </div>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  caption,
  tone,
}: {
  label: string;
  value: string;
  caption: string;
  tone: "amber" | "red" | "neutral";
}) {
  const toneCls =
    tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6">
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
        {label}
      </span>
      <div className="mt-6">
        <span className={`mono-num text-[36px] font-semibold leading-none tracking-tight ${toneCls}`}>
          {value}
        </span>
        <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">{caption}</p>
      </div>
    </div>
  );
}

function Spark() {
  return (
    <svg className="mt-6 h-16 w-full" viewBox="0 0 400 64" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sparkFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--color-fg)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--color-fg)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0,52 L40,48 L80,42 L120,46 L160,34 L200,30 L240,26 L280,22 L320,18 L360,14 L400,10"
        fill="none"
        stroke="var(--color-fg)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0,52 L40,48 L80,42 L120,46 L160,34 L200,30 L240,26 L280,22 L320,18 L360,14 L400,10 L400,64 L0,64 Z"
        fill="url(#sparkFill)"
      />
    </svg>
  );
}

/* =========================================================================
   ACTIVITY — query, filters summary, table
   ========================================================================= */

function ActivitySection() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <Eyebrow>Activity</Eyebrow>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight text-fg">Recent events</h2>
        </div>
        <div className="text-[13px] text-fg-muted">
          Showing <span className="mono-num text-fg">18</span> of{" "}
          <span className="mono-num text-fg">1,418</span>
        </div>
      </div>

      <QueryBar />

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        <Filters />
        <Results />
      </div>
    </section>
  );
}

function QueryBar() {
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center gap-3">
        <code className="flex-1 font-mono text-[13px] text-fg">
          <span className="text-cyan">category</span>
          <span className="text-fg-muted">:</span>
          <span className="text-green">key</span>
          <span className="px-2 text-fg-muted">AND</span>
          <span className="text-cyan">action</span>
          <span className="text-fg-muted">~=</span>
          <span className="text-green">"revoke|delete|rotate"</span>
        </code>
        <span className="rounded-full border border-line-strong bg-surface-2 px-3 py-1 font-mono text-[11px] text-fg-muted">
          218 matches
        </span>
        <button className="rounded-md border border-line-strong bg-surface-2 px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
          Save
        </button>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
          Saved
        </span>
        {[
          { name: "destructive · 7d", color: "red" },
          { name: "config drift", color: "amber" },
          { name: "member changes", color: "muted" },
          { name: "billing events", color: "muted" },
          { name: "leaked keys", color: "red" },
          { name: "deploys", color: "muted" },
        ].map((s) => (
          <a
            key={s.name}
            href="#"
            className={`rounded-full border px-3 py-1 font-mono text-[11px] hover:bg-surface-2 ${
              s.color === "red"
                ? "border-red/30 bg-red/[0.04] text-red"
                : s.color === "amber"
                ? "border-amber/30 bg-amber/[0.04] text-amber"
                : "border-line-strong bg-surface text-fg-muted"
            }`}
          >
            {s.name}
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   FILTERS
   ========================================================================= */

function Filters() {
  return (
    <aside className="space-y-8 lg:sticky lg:top-6 lg:self-start">
      <FacetGroup label="Time range">
        <div className="grid grid-cols-3 gap-1.5">
          {["1h", "24h", "7d", "30d", "90d", "Custom"].map((r, i) => (
            <button
              key={r}
              className={`rounded-md border px-2 py-1.5 font-mono text-[11px] ${
                i === 1
                  ? "border-fg bg-fg text-canvas"
                  : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Actor">
        <div className="space-y-1.5">
          {[
            { name: "chronark", count: 412, on: true, av: "https://avatars.githubusercontent.com/u/18246773?v=4" },
            { name: "perkinsjr", count: 218, on: true, av: "https://avatars.githubusercontent.com/u/45409975?v=4" },
            { name: "ogzhanolguncu", count: 142, on: false, av: "https://avatars.githubusercontent.com/u/21091016?v=4" },
            { name: "Flo4604", count: 87, on: false, av: "https://avatars.githubusercontent.com/u/53355483?v=4" },
            { name: "system", count: 318, on: true },
            { name: "github-actions", count: 41, on: false },
          ].map((a) => (
            <ActorFacet key={a.name} {...a} />
          ))}
          <a href="#" className="block pt-1 text-[12px] text-fg-muted hover:text-fg">
            + 5 more
          </a>
        </div>
      </FacetGroup>

      <FacetGroup label="Category">
        <div className="space-y-1.5">
          {[
            ["key", 412, true, "green"],
            ["identity", 218, false, "muted"],
            ["ratelimit", 184, true, "muted"],
            ["gateway", 127, false, "muted"],
            ["settings", 84, true, "amber"],
            ["deploy", 64, false, "muted"],
          ].map(([n, c, on, tone]) => (
            <FacetItem
              key={n as string}
              label={n as string}
              count={c as number}
              on={on as boolean}
              tone={tone as "muted" | "green" | "amber" | "red"}
            />
          ))}
          <a href="#" className="block pt-1 text-[12px] text-fg-muted hover:text-fg">
            + 4 more
          </a>
        </div>
      </FacetGroup>

      <FacetGroup label="Status">
        <div className="space-y-1.5">
          {[
            ["success", 1284, true, "green"],
            ["denied", 87, true, "amber"],
            ["error", 32, true, "red"],
            ["pending", 15, false, "muted"],
          ].map(([n, c, on, tone]) => (
            <FacetItem
              key={n as string}
              label={n as string}
              count={c as number}
              on={on as boolean}
              tone={tone as "muted" | "green" | "amber" | "red"}
            />
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Source">
        <input
          type="text"
          placeholder="ip · region · key id"
          className="w-full rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[12px] text-fg placeholder:text-fg-dim focus:border-fg-muted focus:outline-none"
        />
      </FacetGroup>

      <button className="text-[12px] text-fg-muted hover:text-fg">Clear all filters</button>
    </aside>
  );
}

function FacetGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Eyebrow>{label}</Eyebrow>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function FacetItem({
  label,
  count,
  on,
  tone = "muted",
}: {
  label: string;
  count: number;
  on: boolean;
  tone?: "muted" | "green" | "amber" | "red";
}) {
  const dot =
    tone === "green"
      ? "bg-green"
      : tone === "amber"
      ? "bg-amber"
      : tone === "red"
      ? "bg-red"
      : "bg-fg-dim";
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1 text-[13px]">
      <input type="checkbox" defaultChecked={on} className="size-3.5 rounded border-line-strong" />
      <span className={`size-1.5 rounded-full ${dot}`} />
      <span className="flex-1 truncate text-fg">{label}</span>
      <span className="mono-num text-[11px] text-fg-dim">{count.toLocaleString()}</span>
    </label>
  );
}

function ActorFacet({
  name,
  count,
  on,
  av,
}: {
  name: string;
  count: number;
  on: boolean;
  av?: string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1 text-[13px]">
      <input type="checkbox" defaultChecked={on} className="size-3.5 rounded border-line-strong" />
      {av ? (
        <img src={av} alt={name} className="!size-4 rounded-full" />
      ) : (
        <span className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[8px] text-fg-dim">
          {name === "system" ? "S" : "G"}
        </span>
      )}
      <span className="flex-1 truncate text-fg">{name}</span>
      <span className="mono-num text-[11px] text-fg-dim">{count.toLocaleString()}</span>
    </label>
  );
}

/* =========================================================================
   EVENTS DATA
   ========================================================================= */

type Tone = "green" | "red" | "amber" | "muted";
type Category =
  | "key"
  | "identity"
  | "ratelimit"
  | "gateway"
  | "billing"
  | "member"
  | "integration"
  | "webhook"
  | "deploy"
  | "settings";

type Event = {
  ts: string;
  date: string;
  actor: string;
  avatar?: string;
  cat: Category;
  icon: string;
  tone: Tone;
  action: string;
  target: string;
  targetTo?: "/v2" | "/v2/api" | "/v2/key" | "/v2/identity" | "/v2/logs";
  ip: string;
  region: string;
  status: "success" | "denied" | "error";
  reqId: string;
  selected?: boolean;
};

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

const EVENTS: Event[] = [
  {
    ts: "10:42:18",
    date: "today",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "key",
    icon: "plus",
    tone: "green",
    action: "created key",
    target: "k_3xQv9Lp…",
    targetTo: "/v2/key",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4kf",
  },
  {
    ts: "10:38:14",
    date: "today",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "deploy",
    icon: "promote",
    tone: "muted",
    action: "promoted deployment",
    target: "v2.0.132 → production",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4kg",
    selected: true,
  },
  {
    ts: "10:31:47",
    date: "today",
    actor: "perkinsjr",
    avatar: AV.perkinsjr,
    cat: "key",
    icon: "revoke",
    tone: "red",
    action: "revoked key",
    target: "k_old_test_xx_42a",
    targetTo: "/v2/key",
    ip: "188.42.18.91",
    region: "lhr1",
    status: "success",
    reqId: "req_01HSJ4kh",
  },
  {
    ts: "10:21:06",
    date: "today",
    actor: "system",
    cat: "key",
    icon: "shield",
    tone: "amber",
    action: "detected leaked key in github gist",
    target: "k_7zJmRb…",
    targetTo: "/v2/key",
    ip: "—",
    region: "—",
    status: "success",
    reqId: "req_01HSJ4ki",
  },
  {
    ts: "09:58:22",
    date: "today",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "billing",
    icon: "billing",
    tone: "amber",
    action: "changed plan",
    target: "fireworks-ai · starter → enterprise",
    targetTo: "/v2/identity",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4kj",
  },
  {
    ts: "09:47:02",
    date: "today",
    actor: "system",
    cat: "settings",
    icon: "shield",
    tone: "red",
    action: "engaged auto-mitigation",
    target: "wf_03kx · burst on /v1/keys.*",
    ip: "—",
    region: "all",
    status: "success",
    reqId: "req_01HSJ4kk",
  },
  {
    ts: "09:41:18",
    date: "today",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "settings",
    icon: "edit",
    tone: "amber",
    action: "updated firewall rule",
    target: "wf_03kx · warn → block",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4kl",
  },
  {
    ts: "09:18:42",
    date: "today",
    actor: "perkinsjr",
    avatar: AV.perkinsjr,
    cat: "member",
    icon: "userplus",
    tone: "muted",
    action: "added member",
    target: "ogzhanolguncu (admin)",
    ip: "188.42.18.91",
    region: "lhr1",
    status: "success",
    reqId: "req_01HSJ4km",
  },
  {
    ts: "08:42:14",
    date: "today",
    actor: "system",
    cat: "settings",
    icon: "cert",
    tone: "muted",
    action: "auto-rotated certificate",
    target: "*.unkey.app · Let's Encrypt R3",
    ip: "—",
    region: "—",
    status: "success",
    reqId: "req_01HSJ4kn",
  },
  {
    ts: "08:21:06",
    date: "today",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "ratelimit",
    icon: "edit",
    tone: "muted",
    action: "raised ratelimit",
    target: "fireworks-ai · 1k → 5k/min",
    targetTo: "/v2/identity",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4ko",
  },
  {
    ts: "07:58:11",
    date: "today",
    actor: "perkinsjr",
    avatar: AV.perkinsjr,
    cat: "integration",
    icon: "plus",
    tone: "green",
    action: "created log drain",
    target: "s3://unkey-logs-prod",
    ip: "188.42.18.91",
    region: "lhr1",
    status: "success",
    reqId: "req_01HSJ4kp",
  },
  {
    ts: "07:14:42",
    date: "today",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "key",
    icon: "revoke",
    tone: "red",
    action: "deleted KV namespace",
    target: "test-cache (3,148 keys)",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4kq",
  },
  {
    ts: "06:42:18",
    date: "today",
    actor: "Flo4604",
    avatar: AV.flo,
    cat: "gateway",
    icon: "edit",
    tone: "muted",
    action: "updated gateway route",
    target: "/v1/keys.* · added cdg1",
    ip: "82.18.42.91",
    region: "cdg1",
    status: "success",
    reqId: "req_01HSJ4kr",
  },
  {
    ts: "06:14:08",
    date: "yesterday",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "key",
    icon: "edit",
    tone: "muted",
    action: "rotated secret",
    target: "k_dashboard_int (v3 → v4)",
    targetTo: "/v2/key",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4ks",
  },
  {
    ts: "05:42:18",
    date: "yesterday",
    actor: "ogzhanolguncu",
    avatar: AV.ogzhan,
    cat: "webhook",
    icon: "plus",
    tone: "muted",
    action: "added webhook",
    target: "key.revoked → slack#alerts",
    ip: "94.18.42.71",
    region: "fra1",
    status: "success",
    reqId: "req_01HSJ4kt",
  },
  {
    ts: "04:18:42",
    date: "yesterday",
    actor: "github-actions",
    cat: "deploy",
    icon: "promote",
    tone: "muted",
    action: "deployed v2.0.131",
    target: "preview · pr#1284",
    ip: "—",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4ku",
  },
  {
    ts: "yesterday",
    date: "yesterday",
    actor: "perkinsjr",
    avatar: AV.perkinsjr,
    cat: "settings",
    icon: "edit",
    tone: "muted",
    action: "enabled SSO",
    target: "okta · enforce on workspace",
    ip: "188.42.18.91",
    region: "lhr1",
    status: "success",
    reqId: "req_01HSJ4kv",
  },
  {
    ts: "yesterday",
    date: "yesterday",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "member",
    icon: "edit",
    tone: "amber",
    action: "changed role",
    target: "ogzhanolguncu · admin → owner",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4kw",
  },
];

/* =========================================================================
   RESULTS — slim table
   ========================================================================= */

function Results() {
  return (
    <div>
      <div className="grid grid-cols-[110px_180px_1fr_90px] gap-4 border-b border-line px-4 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
        <span>Time</span>
        <span>Actor</span>
        <span>Action</span>
        <span className="text-right">Region</span>
      </div>
      <div>
        {EVENTS.map((e, i) => (
          <Row key={i} e={e} />
        ))}
      </div>
      <div className="flex items-center justify-between pt-5 text-[13px] text-fg-muted">
        <span>
          Showing <span className="mono-num text-fg">18</span> events from the last 24h
        </span>
        <button className="text-fg-muted hover:text-fg">Load more</button>
      </div>
    </div>
  );
}

function Row({ e }: { e: Event }) {
  const targetEl = e.targetTo ? (
    <Link to={e.targetTo} className="font-mono text-[13px] text-fg hover:text-cyan">
      {e.target}
    </Link>
  ) : (
    <span className="font-mono text-[13px] text-fg">{e.target}</span>
  );
  const rowCls = e.selected
    ? "bg-surface-2"
    : "hover:bg-surface-2";
  const dot =
    e.tone === "green"
      ? "bg-green"
      : e.tone === "red"
      ? "bg-red"
      : e.tone === "amber"
      ? "bg-amber"
      : "bg-fg-dim";
  return (
    <div
      className={`grid grid-cols-[110px_180px_1fr_90px] items-center gap-4 border-b border-line px-4 py-4 text-[13px] ${rowCls}`}
    >
      <div className="flex flex-col">
        <span className="mono-num text-[13px] text-fg">{e.ts}</span>
        <span className="text-[11px] text-fg-dim">{e.date}</span>
      </div>
      <span className="flex items-center gap-2 truncate">
        {e.avatar ? (
          <img src={e.avatar} alt={e.actor} className="!size-5 rounded-full" />
        ) : (
          <span className="grid size-5 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[9px] text-fg-dim">
            {e.actor === "system" ? "S" : "G"}
          </span>
        )}
        <span className="truncate text-fg">{e.actor}</span>
      </span>
      <span className="flex min-w-0 items-center gap-2.5">
        <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
        <span className="min-w-0 truncate">
          <span className="text-fg-muted">{e.action}</span>{" "}
          {targetEl}
        </span>
      </span>
      <span className="text-right font-mono text-[12px] text-fg-dim">{e.region}</span>
    </div>
  );
}

/* =========================================================================
   DETAIL — selected event
   ========================================================================= */

function DetailSection() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <Eyebrow>Selected event</Eyebrow>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight text-fg">
            deploy.promoted
            <span className="ml-3 font-mono text-[14px] font-normal text-fg-dim">10:38:14.018</span>
          </h2>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:text-fg">
            Replay JSON
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:text-fg">
            Download
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-8">
        <div className="flex items-start gap-4 border-b border-line pb-6">
          <img src={AV.chronark} alt="chronark" className="!size-10 rounded-full" />
          <div className="min-w-0">
            <p className="text-[18px] leading-snug text-fg">
              <span className="font-medium">chronark</span>{" "}
              <span className="text-fg-muted">promoted deployment</span>{" "}
              <span className="font-mono text-[16px]">v2.0.132</span>{" "}
              <span className="text-fg-muted">to</span>{" "}
              <span className="font-mono text-[16px]">production</span>
            </p>
            <p className="mt-2 font-mono text-[12px] text-fg-dim">
              event_01HSJ4kg5q · ws_unkey_inc · req_01HSJ4kg
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 pt-8 lg:grid-cols-2">
          {/* DIFF */}
          <div>
            <Eyebrow>Diff</Eyebrow>
            <div className="mt-3 overflow-hidden rounded-lg border border-line bg-surface-2 font-mono text-[12px] leading-relaxed">
              <div className="grid grid-cols-2 border-b border-line bg-surface px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">
                <span>Before</span>
                <span>After</span>
              </div>
              <div className="grid grid-cols-2">
                <pre className="border-r border-line p-3 text-fg-muted">
{`{
  "version": "v2.0.131",
  "regions": [
    "iad1", "lhr1",
    "bom1", "gru1"
  ],
  "ratelimit": {
    "default": "1000/min"
  },
  "feature_flags": {
    "new_verifier": false
  }
}`}
                </pre>
                <pre className="p-3 text-fg">
{`{
  "version": `}<span className="bg-green/10 text-green">"v2.0.132"</span>{`,
  "regions": [
    "iad1", "lhr1",
    "bom1", "gru1",
    `}<span className="bg-green/10 text-green">"cdg1"</span>{`
  ],
  "ratelimit": {
    "default": `}<span className="bg-green/10 text-green">"5000/min"</span>{`
  },
  "feature_flags": {
    "new_verifier": `}<span className="bg-green/10 text-green">true</span>{`
  }
}`}
                </pre>
              </div>
            </div>
          </div>

          {/* CONTEXT + TRACE */}
          <div className="space-y-8">
            <div>
              <Eyebrow>Source</Eyebrow>
              <div className="mt-3 space-y-0">
                <KV k="IP" v="73.42.18.221" mono />
                <KV k="Region" v="San Francisco · AS7922 Comcast" />
                <KV k="User agent" v="Unkey-Dashboard/2.0.132" />
                <KV k="Auth" v="Okta SSO · MFA · webauthn" />
                <KV k="Session" v="sess_01HSJ4kf · 4h 12m" mono />
              </div>
            </div>

            <div>
              <Eyebrow>Trace</Eyebrow>
              <div className="mt-3 space-y-0">
                <KV k="Event ID" v="event_01HSJ4kg5q" mono />
                <KV k="Request ID" v="req_01HSJ4kg" mono link />
                <KV k="Trace ID" v="1-67318b22-aa12cd34" mono />
                <KV k="Dispatcher" v="iad1 · pod p2" mono />
                <KV k="Webhook fanout" v="3 destinations · 0 failed" />
              </div>
            </div>
          </div>
        </div>

        {/* RELATED */}
        <div className="mt-10 border-t border-line pt-8">
          <Eyebrow>Related events · same session</Eyebrow>
          <div className="mt-3">
            {[
              { ts: "10:42:18", txt: "created key k_3xQv9Lp…", tone: "green" as Tone },
              { ts: "10:21:06", txt: "raised ratelimit fireworks-ai · 1k → 5k", tone: "muted" as Tone },
              { ts: "09:58:22", txt: "changed plan starter → enterprise", tone: "amber" as Tone },
              { ts: "09:41:18", txt: "updated firewall rule wf_03kx", tone: "amber" as Tone },
              { ts: "07:14:42", txt: "deleted KV namespace test-cache", tone: "red" as Tone },
            ].map((r, i) => {
              const dot =
                r.tone === "green"
                  ? "bg-green"
                  : r.tone === "red"
                  ? "bg-red"
                  : r.tone === "amber"
                  ? "bg-amber"
                  : "bg-fg-dim";
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 border-b border-line py-3 text-[13px] last:border-b-0"
                >
                  <span className={`size-1.5 rounded-full ${dot}`} />
                  <span className="mono-num w-20 text-[12px] text-fg-dim">{r.ts}</span>
                  <span className="truncate text-fg-muted">{r.txt}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function KV({
  k,
  v,
  mono,
  link,
}: {
  k: string;
  v: string;
  mono?: boolean;
  link?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 text-[13px] last:border-b-0">
      <span className="text-fg-muted">{k}</span>
      {link ? (
        <Link to="/v2/logs" className={`hover:text-cyan ${mono ? "font-mono text-fg" : "text-fg"}`}>
          {v}
        </Link>
      ) : (
        <span className={mono ? "font-mono text-fg" : "text-fg"}>{v}</span>
      )}
    </div>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
      {children}
    </span>
  );
}
