import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/audit")({
  component: AuditLogPage,
});

function AuditLogPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <QueryBar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_1fr_380px]">
        <Filters />
        <Results />
        <DetailPane />
      </div>
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Audit log</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span className="mono-num text-fg">47,212</span>
          <span>events</span>
          <span className="text-fg-dim">·</span>
          <span>last 30 days</span>
          <span className="text-fg-dim">·</span>
          <span>retained for <span className="text-fg">1 year</span> (Pro) or <span className="text-fg">forever</span> (Enterprise)</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          ⌘K Search
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          ⤓ Export to CSV
        </button>
        <Link
          to="/app/logs"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          ↗ Open in Logs
        </Link>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP — 4 tiles
   ========================================================================= */

function KpiStrip() {
  const k = [
    {
      lbl: "Events · 24h",
      v: "1,418",
      delta: "↑ 6% vs prev",
      up: true,
      spark: "M0,18 L10,17 L20,15 L30,16 L40,12 L50,11 L60,9 L70,8 L80,7",
    },
    {
      lbl: "Distinct actors",
      v: "11",
      delta: "5 humans · 2 systems · 4 integrations",
      spark: "M0,16 L20,16 L40,15 L60,14 L80,13",
    },
    {
      lbl: "Config changes",
      v: "84",
      delta: "/24h · drift detected",
      color: "amber" as const,
      spark: "M0,18 L10,17 L20,18 L30,15 L40,16 L50,13 L60,14 L70,10 L80,8",
    },
    {
      lbl: "Destructive actions",
      v: "7",
      delta: "/24h · 3 keys · 2 envs · 2 KV",
      color: "red" as const,
      spark: "M0,18 L10,18 L20,17 L30,17 L40,16 L50,16 L60,12 L70,10 L80,6",
    },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x) => (
        <div
          key={x.lbl}
          className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2"
        >
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
            {x.lbl}
          </span>
          <span
            className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
              x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : "text-fg"
            }`}
          >
            {x.v}
          </span>
          <span
            className={`mono-num text-[11px] ${
              x.color === "red"
                ? "text-red"
                : x.color === "amber"
                ? "text-amber"
                : x.up
                ? "text-green"
                : "text-fg-muted"
            }`}
          >
            {x.delta}
          </span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "red"
                  ? "var(--color-red)"
                  : x.color === "amber"
                  ? "var(--color-amber)"
                  : "var(--color-fg-dim)"
              }
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   QUERY BAR — saved searches
   ========================================================================= */

function QueryBar() {
  return (
    <div className="mb-4 rounded-xl border border-line bg-surface px-3 py-2.5">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[11px] text-fg-dim">⚡</span>
        <code className="flex-1 font-mono text-[12px] text-fg">
          <span className="text-cyan">category</span>
          <span className="text-fg-muted">:</span>
          <span className="text-green">key</span>
          {" "}AND{" "}
          <span className="text-cyan">action</span>
          <span className="text-fg-muted">~=</span>
          <span className="text-green">"revoke|delete|rotate"</span>
          {" | "}
          <span className="text-fg-muted">order by</span> <span className="text-cyan">ts desc</span>
        </code>
        <span className="rounded-full border border-fg-muted/30 bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted">
          218 matches
        </span>
        <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
          ⌘S Save
        </button>
      </div>
      <div className="mt-2 flex items-center gap-2 border-t border-line pt-2 text-[10px] text-fg-muted">
        <span className="font-mono uppercase tracking-wider">saved</span>
        {[
          { name: "destructive · last 7d", color: "red" },
          { name: "config drift", color: "amber" },
          { name: "member changes", color: "muted" },
          { name: "billing events", color: "muted" },
          { name: "leaked keys", color: "red" },
          { name: "deploys", color: "muted" },
        ].map((s) => (
          <a
            key={s.name}
            href="#"
            className={`rounded-full border px-2 py-px font-mono text-[10px] hover:bg-surface-2 ${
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
        <span className="ml-auto font-mono text-fg-dim">retained · 365d</span>
      </div>
    </div>
  );
}

/* =========================================================================
   FILTERS PANE
   ========================================================================= */

function Filters() {
  return (
    <aside className="rounded-xl border border-line bg-surface px-4 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
          Filters
        </h4>
        <button className="text-[10px] text-fg-muted hover:text-fg">clear all</button>
      </div>

      <FacetGroup label="Time range">
        <div className="grid grid-cols-3 gap-1">
          {["1h", "24h", "7d", "30d", "90d", "Custom"].map((r, i) => (
            <button
              key={r}
              className={`rounded border px-2 py-1 font-mono text-[10px] ${
                i === 1
                  ? "border-fg bg-fg text-canvas"
                  : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Actor">
        {[
          { name: "chronark", count: 412, on: true, av: "https://avatars.githubusercontent.com/u/18246773?v=4" },
          { name: "perkinsjr", count: 218, on: true, av: "https://avatars.githubusercontent.com/u/45409975?v=4" },
          { name: "ogzhanolguncu", count: 142, on: false, av: "https://avatars.githubusercontent.com/u/21091016?v=4" },
          { name: "Flo4604", count: 87, on: false, av: "https://avatars.githubusercontent.com/u/53355483?v=4" },
          { name: "system", count: 318, on: true },
          { name: "github-actions", count: 41, on: false },
          { name: "terraform-bot", count: 18, on: false },
        ].map((a) => (
          <ActorFacet key={a.name} {...a} />
        ))}
        <a href="#" className="mt-1 block text-[10px] text-fg-muted hover:text-fg">+ 4 more</a>
      </FacetGroup>

      <FacetGroup label="Action category">
        {[
          ["key", 412, true, "green"],
          ["identity", 218, false, "muted"],
          ["ratelimit", 184, true, "muted"],
          ["gateway", 127, false, "muted"],
          ["billing", 24, false, "muted"],
          ["member", 41, true, "muted"],
          ["integration", 38, false, "muted"],
          ["webhook", 28, false, "muted"],
          ["deploy", 64, false, "muted"],
          ["settings", 84, true, "amber"],
        ].map(([n, c, on, tone]) => (
          <FacetItem
            key={n as string}
            label={n as string}
            count={c as number}
            on={on as boolean}
            tone={tone as "muted" | "green" | "amber" | "red"}
          />
        ))}
      </FacetGroup>

      <FacetGroup label="Resource search">
        <input
          type="text"
          placeholder="k_… · api_… · id_…"
          className="w-full rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] text-fg placeholder:text-fg-dim focus:border-fg-muted focus:outline-none"
        />
      </FacetGroup>

      <FacetGroup label="Source IP / region">
        <input
          type="text"
          placeholder="73.42.18.221 / iad1"
          className="w-full rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] text-fg placeholder:text-fg-dim focus:border-fg-muted focus:outline-none"
        />
        <div className="mt-2 grid grid-cols-2 gap-1">
          {[
            ["iad1", 821, true],
            ["lhr1", 312, false],
            ["bom1", 84, false],
            ["gru1", 12, false],
          ].map(([r, c, on]) => (
            <label
              key={r as string}
              className="flex cursor-pointer items-center gap-1.5 py-0.5 text-[11px]"
            >
              <input
                type="checkbox"
                defaultChecked={on as boolean}
                className="size-3 rounded border-line-strong"
              />
              <span className="flex-1 font-mono text-[10px] text-fg">{r as string}</span>
              <span className="mono-num text-[9px] text-fg-dim">{c as number}</span>
            </label>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Status">
        {[
          ["success", 1284, true],
          ["denied", 87, true],
          ["error", 32, true],
          ["pending", 15, false],
        ].map(([n, c, on]) => (
          <FacetItem
            key={n as string}
            label={n as string}
            count={c as number}
            on={on as boolean}
          />
        ))}
      </FacetGroup>

      <FacetGroup label="Severity">
        <div className="font-mono text-[10px] text-fg-muted">
          critical 4 · high 18 · medium 142
        </div>
        <div className="mt-2 flex h-2 items-end gap-px">
          {[2, 4, 6, 8, 12, 18, 22, 14, 10, 6, 4, 2].map((h, i) => (
            <span key={i} className="flex-1 bg-fg-muted" style={{ height: `${h * 4}%` }} />
          ))}
        </div>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
          <span>info</span>
          <span>critical</span>
        </div>
      </FacetGroup>
    </aside>
  );
}

function FacetGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 border-t border-line pt-3 first:border-t-0 first:pt-0">
      <div className="mb-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
        {label}
      </div>
      {children}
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
    <label className="flex cursor-pointer items-center gap-2 py-0.5 text-[11px]">
      <input type="checkbox" defaultChecked={on} className="size-3 rounded border-line-strong" />
      <span className={`size-1 rounded-full ${dot}`} />
      <span className="flex-1 truncate text-fg">{label}</span>
      <span className="mono-num text-[10px] text-fg-dim">{count.toLocaleString()}</span>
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
    <label className="flex cursor-pointer items-center gap-2 py-0.5 text-[11px]">
      <input type="checkbox" defaultChecked={on} className="size-3 rounded border-line-strong" />
      {av ? (
        <img src={av} alt={name} className="!size-3.5" />
      ) : (
        <span className="grid size-3.5 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[7px] text-fg-dim">
          {name === "system" ? "S" : name === "github-actions" ? "G" : "T"}
        </span>
      )}
      <span className="flex-1 truncate text-fg">{name}</span>
      <span className="mono-num text-[10px] text-fg-dim">{count.toLocaleString()}</span>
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
  targetTo?: "/app" | "/app/api" | "/app/key" | "/app/identity" | "/app/logs";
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
    ts: "10:42:18.221",
    date: "today",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "key",
    icon: "plus",
    tone: "green",
    action: "created key",
    target: "k_3xQv9Lp…",
    targetTo: "/app/key",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4kf",
  },
  {
    ts: "10:38:14.018",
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
    ts: "10:31:47.812",
    date: "today",
    actor: "perkinsjr",
    avatar: AV.perkinsjr,
    cat: "key",
    icon: "revoke",
    tone: "red",
    action: "revoked key",
    target: "k_old_test_xx_42a",
    targetTo: "/app/key",
    ip: "188.42.18.91",
    region: "lhr1",
    status: "success",
    reqId: "req_01HSJ4kh",
  },
  {
    ts: "10:21:06.412",
    date: "today",
    actor: "system",
    cat: "key",
    icon: "shield",
    tone: "amber",
    action: "detected leaked key in github gist",
    target: "k_7zJmRb…",
    targetTo: "/app/key",
    ip: "—",
    region: "—",
    status: "success",
    reqId: "req_01HSJ4ki",
  },
  {
    ts: "09:58:22.018",
    date: "today",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "billing",
    icon: "billing",
    tone: "amber",
    action: "changed plan",
    target: "fireworks-ai · starter → enterprise",
    targetTo: "/app/identity",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4kj",
  },
  {
    ts: "09:47:02.317",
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
    ts: "09:41:18.918",
    date: "today",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "settings",
    icon: "edit",
    tone: "amber",
    action: "updated firewall rule",
    target: "wf_03kx · action: warn → block",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4kl",
  },
  {
    ts: "09:18:42.812",
    date: "today",
    actor: "perkinsjr",
    avatar: AV.perkinsjr,
    cat: "member",
    icon: "userplus",
    tone: "muted",
    action: "added member",
    target: "ogzhanolguncu (role: admin)",
    ip: "188.42.18.91",
    region: "lhr1",
    status: "success",
    reqId: "req_01HSJ4km",
  },
  {
    ts: "08:42:14.018",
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
    ts: "08:21:06.918",
    date: "today",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "ratelimit",
    icon: "edit",
    tone: "muted",
    action: "raised ratelimit",
    target: "fireworks-ai · 1k/min → 5k/min",
    targetTo: "/app/identity",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4ko",
  },
  {
    ts: "07:58:11.218",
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
    ts: "07:14:42.418",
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
    ts: "06:42:18.812",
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
    ts: "06:14:08.221",
    date: "yesterday",
    actor: "chronark",
    avatar: AV.chronark,
    cat: "key",
    icon: "edit",
    tone: "muted",
    action: "rotated secret",
    target: "k_dashboard_int (v3 → v4)",
    targetTo: "/app/key",
    ip: "73.42.18.221",
    region: "iad1",
    status: "success",
    reqId: "req_01HSJ4ks",
  },
  {
    ts: "05:42:18.918",
    date: "yesterday",
    actor: "ogzhanolguncu",
    avatar: AV.ogzhan,
    cat: "webhook",
    icon: "plus",
    tone: "muted",
    action: "added webhook subscription",
    target: "key.revoked → slack#alerts",
    ip: "94.18.42.71",
    region: "fra1",
    status: "success",
    reqId: "req_01HSJ4kt",
  },
  {
    ts: "04:18:42.218",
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
   RESULTS — table
   ========================================================================= */

function Results() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[140px_140px_22px_1fr_120px_70px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>timestamp</span>
        <span>actor</span>
        <span />
        <span>action · target</span>
        <span>source</span>
        <span className="text-right">region</span>
        <span className="text-right">status</span>
      </div>
      <div className="max-h-[760px] overflow-y-auto">
        {EVENTS.map((e, i) => (
          <Row key={i} e={e} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2.5 text-[11px] text-fg-muted">
        <span>
          showing 18 / <strong className="text-fg">1,418</strong> events · last 24h
        </span>
        <span className="font-mono text-fg-dim">scroll to load more</span>
      </div>
    </div>
  );
}

function Row({ e }: { e: Event }) {
  const statusCls =
    e.status === "denied" ? "text-red" : e.status === "error" ? "text-amber" : "text-fg-muted";
  const rowCls = e.selected ? "bg-surface-2 ring-1 ring-fg/20" : "hover:bg-surface-2";
  const targetEl = e.targetTo ? (
    <Link to={e.targetTo} className="font-mono text-[11px] text-fg hover:text-cyan">
      {e.target}
    </Link>
  ) : (
    <span className="font-mono text-[11px] text-fg">{e.target}</span>
  );
  return (
    <div
      className={`grid grid-cols-[140px_140px_22px_1fr_120px_70px_70px] items-center gap-3 border-t border-line px-4 py-1.5 text-[11px] ${rowCls}`}
    >
      <span className="mono-num text-fg-dim">{e.ts}</span>
      <span className="flex items-center gap-1.5 truncate">
        {e.avatar ? (
          <img src={e.avatar} alt={e.actor} />
        ) : (
          <span className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[8px] text-fg-dim">
            {e.actor === "system" ? "S" : e.actor === "github-actions" ? "G" : "T"}
          </span>
        )}
        <span className="truncate text-fg">{e.actor}</span>
      </span>
      <CatIcon kind={e.icon} tone={e.tone} />
      <span className="min-w-0 truncate">
        <span className="text-fg-muted">{e.action}</span> {targetEl}
      </span>
      <span className="truncate font-mono text-[10px] text-fg-dim">{e.ip}</span>
      <span className="text-right font-mono text-[10px] text-fg-dim">{e.region}</span>
      <span className={`text-right font-mono text-[10px] ${statusCls}`}>{e.status}</span>
    </div>
  );
}

function CatIcon({ kind, tone }: { kind: string; tone: Tone }) {
  const ring =
    tone === "green"
      ? "border-green/40 bg-green/10 text-green"
      : tone === "red"
      ? "border-red/40 bg-red/10 text-red"
      : tone === "amber"
      ? "border-amber/40 bg-amber/10 text-amber"
      : "border-line-strong bg-surface-2 text-fg-muted";
  const c = { width: "10", height: "10", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  let path: React.ReactNode;
  switch (kind) {
    case "plus":
      path = (
        <path d="M7.75 2a.75.75 0 0 1 .75.75V7h4.25a.75.75 0 0 1 0 1.5H8.5v4.25a.75.75 0 0 1-1.5 0V8.5H2.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z" />
      );
      break;
    case "revoke":
      path = (
        <path d="M3.75 7.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z" />
      );
      break;
    case "edit":
      path = (
        <path d="M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.756l8.61-8.61Z" />
      );
      break;
    case "shield":
      path = (
        <path d="M7.467.133a1.748 1.748 0 0 1 1.066 0l5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667Z" />
      );
      break;
    case "promote":
      path = (
        <path d="M5 .75a.75.75 0 0 1 .75.75v6.69l3.22-3.22a.75.75 0 0 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.22 3.22V1.5A.75.75 0 0 1 5 .75ZM2 12a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 2 12Z" />
      );
      break;
    case "billing":
      path = (
        <path d="M1.75 2.5a.25.25 0 0 0-.25.25v10.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V2.75a.25.25 0 0 0-.25-.25H1.75ZM3 6h10v1H3V6Zm0 3h6v1H3V9Z" />
      );
      break;
    case "userplus":
      path = (
        <path d="M5.5 8.5A4.5 4.5 0 1 0 5.5 0a4.5 4.5 0 0 0 0 8.5Zm0 .5A5.5 5.5 0 0 1 11 14.5V16H0v-1.5A5.5 5.5 0 0 1 5.5 9Zm9-3v2H16v1.5h-1.5v2H13v-2h-1.5V7H13V5h1.5Z" />
      );
      break;
    case "cert":
      path = (
        <path d="M3.75 1.5a.25.25 0 0 0-.25.25v11.5c0 .138.112.25.25.25h6.5a.75.75 0 0 1 0 1.5h-6.5A1.75 1.75 0 0 1 2 13.25V1.75C2 .784 2.784 0 3.75 0h5.586c.464 0 .909.184 1.237.513l2.914 2.914A1.75 1.75 0 0 1 14 4.664v.586a.75.75 0 0 1-1.5 0v-.586a.25.25 0 0 0-.073-.176L9.513 1.573a.25.25 0 0 0-.177-.073H3.75Z" />
      );
      break;
    default:
      path = <circle cx="8" cy="8" r="3" />;
  }
  return (
    <span className={`grid size-[18px] shrink-0 place-items-center rounded-full border ${ring}`}>
      <svg {...c}>{path}</svg>
    </span>
  );
}

/* =========================================================================
   DETAIL PANE — full diff + context + related
   ========================================================================= */

function DetailPane() {
  return (
    <aside className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="size-1.5 rounded-full bg-fg-muted" />
          <span className="text-fg">deploy.promoted</span>
          <span className="text-fg-dim">· 10:38:14.018</span>
        </div>
        <button className="text-fg-muted hover:text-fg">×</button>
      </div>

      <div className="px-4 py-4">
        {/* SUMMARY */}
        <div className="mb-3 flex items-start gap-2.5">
          <img
            src={AV.chronark}
            alt="chronark"
            className="!size-5 mt-px"
          />
          <div className="min-w-0">
            <div className="text-[12px]">
              <span className="font-medium text-fg">chronark</span>{" "}
              <span className="text-fg-muted">promoted deployment</span>{" "}
              <span className="font-mono text-[11px] text-fg">v2.0.132</span>{" "}
              <span className="text-fg-muted">to</span>{" "}
              <span className="font-mono text-[11px] text-fg">production</span>
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">
              event_01HSJ4kg5q · ws_unkey_inc
            </div>
          </div>
        </div>

        {/* DIFF */}
        <SectionTitle>Diff · before / after</SectionTitle>
        <div className="overflow-hidden rounded border border-line bg-surface-2 font-mono text-[11px] leading-relaxed">
          <div className="grid grid-cols-2 border-b border-line bg-surface px-2.5 py-1.5 text-[10px] uppercase tracking-wider text-fg-dim">
            <span>before</span>
            <span>after</span>
          </div>
          <div className="grid grid-cols-2">
            <pre className="border-r border-line p-2.5 text-fg-muted">
{`{
  "channel": "production",
  "version": "v2.0.131",
  "regions": [
    "iad1",
    "lhr1",
    "bom1",
    "gru1"
  ],
  "ratelimit": {
    "default": "1000/min"
  },
  "feature_flags": {
    "new_verifier": false
  }
}`}
            </pre>
            <pre className="p-2.5 text-fg">
{`{
  "channel": "production",
  "version": `}<span className="bg-green/10 text-green">"v2.0.132"</span>{`,
  "regions": [
    "iad1",
    "lhr1",
    "bom1",
    "gru1",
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

        {/* SOURCE CONTEXT */}
        <SectionTitle className="mt-4">Source context</SectionTitle>
        <div className="space-y-1.5 text-[11px]">
          <KV k="ip" v="73.42.18.221" mono />
          <KV k="geo" v="🇺🇸 San Francisco, CA · AS7922 Comcast" />
          <KV k="user agent" v="Unkey-Dashboard/2.0.132 (Mac OS X 14.6)" />
          <KV k="session" v="sess_01HSJ4kf · age 4h 12m" mono />
          <KV k="auth method" v="Okta SSO · MFA · webauthn" />
          <KV k="api token" v="(none — interactive)" />
        </div>

        {/* RELATED */}
        <SectionTitle className="mt-4">Related events · same session</SectionTitle>
        <div className="space-y-px overflow-hidden rounded border border-line bg-surface-2">
          {[
            { ts: "10:42:18", txt: "created key k_3xQv9Lp…", tone: "green" as Tone },
            { ts: "10:21:06", txt: "raised ratelimit fireworks-ai · 1k → 5k", tone: "muted" as Tone },
            { ts: "09:58:22", txt: "changed plan starter → enterprise", tone: "amber" as Tone },
            { ts: "09:41:18", txt: "updated firewall rule wf_03kx", tone: "amber" as Tone },
            { ts: "07:14:42", txt: "deleted KV namespace test-cache", tone: "red" as Tone },
          ].map((r, i) => (
            <div
              key={i}
              className="flex items-center gap-2 border-b border-line px-2.5 py-1.5 text-[11px] last:border-b-0"
            >
              <span
                className={`size-1 rounded-full ${
                  r.tone === "green"
                    ? "bg-green"
                    : r.tone === "red"
                    ? "bg-red"
                    : r.tone === "amber"
                    ? "bg-amber"
                    : "bg-fg-muted"
                }`}
              />
              <span className="mono-num text-[10px] text-fg-dim">{r.ts}</span>
              <span className="truncate text-fg-muted">{r.txt}</span>
            </div>
          ))}
        </div>

        {/* REQUEST IDS */}
        <SectionTitle className="mt-4">Trace</SectionTitle>
        <div className="space-y-1.5 text-[11px]">
          <KV k="event id" v="event_01HSJ4kg5q" mono />
          <KV k="request id" v="req_01HSJ4kg" mono link />
          <KV k="trace id" v="1-67318b22-aa12cd34" mono />
          <KV k="dispatcher" v="iad1 · pod p2" mono />
          <KV k="webhook fanout" v="3 destinations · 0 failed" />
        </div>

        {/* FOOTER */}
        <div className="mt-4 flex gap-2 border-t border-line pt-3">
          <button className="flex-1 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] text-fg-muted hover:text-fg">
            Replay JSON
          </button>
          <button className="flex-1 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] text-fg-muted hover:text-fg">
            ⤓ Download
          </button>
        </div>
      </div>
    </aside>
  );
}

function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted ${className}`}
    >
      {children}
    </div>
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
    <div className="flex items-baseline justify-between gap-2 border-b border-line py-1.5 last:border-b-0">
      <span className="text-fg-muted">{k}</span>
      {link ? (
        <Link to="/app/logs" className={`hover:text-cyan ${mono ? "font-mono text-fg" : "text-fg"}`}>
          {v} ↗
        </Link>
      ) : (
        <span className={mono ? "font-mono text-fg" : "text-fg"}>{v}</span>
      )}
    </div>
  );
}
