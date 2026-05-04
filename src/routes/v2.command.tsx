import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/command")({
  component: CommandPage,
});

function CommandPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-2 py-2">
      <Header />
      <Hero />
      <Suggestions />
      <CommandLibrary />
      <QuickJumps />
      <Recent />
      <AiMode />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-16">
      <div className="mb-3 flex items-center gap-2 text-[11px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Command palette</span>
      </div>
      <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
        Command palette
      </h1>
      <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-fg-muted">
        One keystroke to anything in the workspace. Sixty-plus commands, search, and AI in a single surface.
      </p>
    </section>
  );
}

/* =========================================================================
   HERO — the one primary insight: the input itself, with cmd+K weight
   ========================================================================= */

function Hero() {
  return (
    <section className="mb-20">
      <div className="mb-4 flex items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">try it</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <div className="rounded-2xl border border-line bg-surface p-2">
        <div className="flex items-center gap-4 rounded-xl border border-line bg-canvas px-6 py-6">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-fg-dim">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search, jump, or ask anything"
            className="flex-1 bg-transparent text-[18px] text-fg placeholder:text-fg-dim focus:outline-none"
          />
          <div className="flex items-center gap-1.5">
            <kbd className="rounded-md border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[11px] text-fg">⌘</kbd>
            <kbd className="rounded-md border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[11px] text-fg">K</kbd>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-10">
        <Stat label="Commands" value="71" sub="across 10 categories" />
        <Stat label="Actions today" value="38" sub="by chronark" tone="cyan" />
        <Stat label="Shortcuts" value="14" sub="bound to ⌘ chords" />
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "cyan" | "green" | "amber";
}) {
  const valueTone =
    tone === "cyan" ? "text-cyan" : tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className={`mono-num mt-3 text-[32px] font-semibold leading-none tracking-tight ${valueTone}`}>{value}</div>
      <div className="mt-3 text-[13px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   SUGGESTIONS — fewer columns, more breathing room
   ========================================================================= */

function Suggestions() {
  const cards: Array<{
    title: string;
    sub: string;
    kind: string;
    tone: "fg" | "cyan" | "amber" | "red" | "purple";
    href?: string;
  }> = [
    { title: "Tail logs for fireworks-ai", sub: "Filtered live tail · last 1h", kind: "open", tone: "cyan", href: "/v2/logs" },
    { title: "Acknowledge active alert", sub: "alert_p99_threshold · auth-api", kind: "action", tone: "amber", href: "/v2/alert" },
    { title: "Promote staging-rc to production", sub: "auth-api · v2.0.132 · pending review", kind: "action", tone: "cyan", href: "/v2/deploy" },
    { title: "Page on-call", sub: "Trigger paging · current rotation chronark", kind: "action", tone: "red" },
    { title: "Generate firewall rule from prompt", sub: "Describe traffic, get a draft rule", kind: "ai", tone: "purple", href: "/v2/assistant" },
    { title: "Open this week's incident review", sub: "12 incidents · review doc auto-generated", kind: "open", tone: "fg", href: "/v2/incidents" },
  ];
  return (
    <section className="mb-20">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">suggested for you</span>
        <span className="font-mono text-[11px] text-fg-dim">personalized · 6 picks</span>
      </div>
      <h2 className="mb-6 text-[22px] font-semibold tracking-tight text-fg">Pick up where you left off</h2>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {cards.map((c) => (
          <SuggestionCard key={c.title} c={c} />
        ))}
      </div>
    </section>
  );
}

function SuggestionCard({
  c,
}: {
  c: { title: string; sub: string; kind: string; tone: "fg" | "cyan" | "amber" | "red" | "purple"; href?: string };
}) {
  const dot =
    c.tone === "cyan"
      ? "bg-cyan"
      : c.tone === "amber"
      ? "bg-amber"
      : c.tone === "red"
      ? "bg-red"
      : c.tone === "purple"
      ? "bg-purple"
      : "bg-fg-muted";
  const kindText =
    c.tone === "cyan" ? "text-cyan" : c.tone === "amber" ? "text-amber" : c.tone === "red" ? "text-red" : c.tone === "purple" ? "text-purple" : "text-fg-muted";

  const Inner = (
    <>
      <div className="flex items-center gap-2">
        <span className={`size-1.5 rounded-full ${dot}`} />
        <span className={`font-mono text-[11px] uppercase tracking-wider ${kindText}`}>{c.kind}</span>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">↵</span>
      </div>
      <div className="mt-4 text-[16px] font-medium leading-snug text-fg">{c.title}</div>
      <div className="mt-2 text-[13px] text-fg-muted">{c.sub}</div>
    </>
  );

  return c.href ? (
    <Link to={c.href} className="block rounded-xl border border-line bg-surface px-5 py-5 hover:border-line-strong">
      {Inner}
    </Link>
  ) : (
    <button className="rounded-xl border border-line bg-surface px-5 py-5 text-left hover:border-line-strong">
      {Inner}
    </button>
  );
}

/* =========================================================================
   COMMAND LIBRARY
   ========================================================================= */

type Cmd = { name: string; sub: string; sk?: string };
type Group = { cat: string; commands: Cmd[] };

const GROUPS: Group[] = [
  {
    cat: "Workspace",
    commands: [
      { name: "Switch workspace", sub: "chronark · inferable · tinybird", sk: "⌘W" },
      { name: "Invite member", sub: "send email invite · default role: developer", sk: "⌘I" },
      { name: "Open team SSO settings", sub: "saml/oidc/scim", sk: "" },
      { name: "Refresh metrics cache", sub: "force refresh · 14h since last", sk: "" },
      { name: "Workspace settings", sub: "jump to /app/settings", sk: "⌘," },
    ],
  },
  {
    cat: "Keys",
    commands: [
      { name: "Create root key", sub: "scoped to current workspace", sk: "⌘⇧K" },
      { name: "Rotate key", sub: "select key · gracefully overlap", sk: "" },
      { name: "Revoke key", sub: "irreversible · 1 confirm", sk: "" },
      { name: "Find key by prefix", sub: "k_… → identity + usage", sk: "⌘F" },
      { name: "Find leaked keys", sub: "github + public scan · 14d", sk: "" },
      { name: "Bulk import keys (CSV)", sub: "≤ 10k rows", sk: "" },
      { name: "Tail key verifications", sub: "live verify stream", sk: "⌘⇧L" },
    ],
  },
  {
    cat: "Identities",
    commands: [
      { name: "Create identity", sub: "external_id required", sk: "" },
      { name: "Search identity", sub: "by external_id or name", sk: "" },
      { name: "Merge two identities", sub: "rollup history · audit logged", sk: "" },
      { name: "Open identity", sub: "current · fireworks-ai", sk: "⌘O" },
    ],
  },
  {
    cat: "Gateway",
    commands: [
      { name: "New firewall rule", sub: "expression v2", sk: "" },
      { name: "Replay rule against history", sub: "test before promoting", sk: "" },
      { name: "Pause gateway", sub: "all rules off · careful", sk: "" },
      { name: "Open active rule", sub: "wf_03kx", sk: "" },
      { name: "Open rate limits", sub: "namespace ratelimits", sk: "" },
      { name: "Tail blocked traffic", sub: "live · all regions", sk: "⌘⇧B" },
    ],
  },
  {
    cat: "Deploys",
    commands: [
      { name: "Promote latest staging", sub: "auth-api · v2.0.132", sk: "⌘P" },
      { name: "Roll back current", sub: "v2.0.119 → v2.0.118", sk: "⌘⇧R" },
      { name: "View deploy history", sub: "/v2/deploys", sk: "" },
      { name: "Trigger fresh build", sub: "main · workflow ci.yml", sk: "" },
      { name: "Open canary metrics", sub: "current canary 5%", sk: "" },
      { name: "Schedule deploy window", sub: "next safe window: tomorrow 14:00", sk: "" },
    ],
  },
  {
    cat: "Storage",
    commands: [
      { name: "Open KV namespace", sub: "session-cache", sk: "" },
      { name: "Open database", sub: "postgres · auth-api", sk: "" },
      { name: "Run SQL query", sub: "scratchpad", sk: "⌘⇧S" },
      { name: "Take snapshot", sub: "point-in-time · 5min retention", sk: "" },
    ],
  },
  {
    cat: "Observability",
    commands: [
      { name: "Tail logs", sub: "all services or filtered", sk: "⌘L" },
      { name: "Open SLOs", sub: "8 SLOs · 1 burning", sk: "" },
      { name: "Open dashboards", sub: "12 saved", sk: "⌘D" },
      { name: "Add log drain", sub: "datadog · betterstack · custom", sk: "" },
      { name: "Snapshot dashboard PNG", sub: "current view", sk: "" },
      { name: "Time warp", sub: "view dashboard from 2d ago", sk: "" },
    ],
  },
  {
    cat: "Settings",
    commands: [
      { name: "Manage env vars", sub: "production / preview / dev", sk: "" },
      { name: "Manage domains", sub: "14 custom domains", sk: "" },
      { name: "Manage budgets", sub: "alert at 80% · cap at 100%", sk: "" },
      { name: "Manage SSO", sub: "saml · oidc · scim", sk: "" },
      { name: "Open billing", sub: "Pro · invoice 2026-04 sent", sk: "" },
      { name: "Manage notifications", sub: "Slack · email · pagerduty", sk: "" },
    ],
  },
  {
    cat: "AI",
    commands: [
      { name: "Ask anything", sub: "natural-lang to /app/assistant", sk: "⌘J" },
      { name: "Generate firewall rule from prompt", sub: "describe traffic, get rule", sk: "" },
      { name: "Explain this incident", sub: "auto-summary of inc_8nR2", sk: "" },
      { name: "What changed yesterday?", sub: "diff prod state day-over-day", sk: "" },
    ],
  },
  {
    cat: "Devtools",
    commands: [
      { name: "Open playground", sub: "test API requests", sk: "⌘⇧P" },
      { name: "Copy curl for current key", sub: "with masked token", sk: "" },
      { name: "Generate code snippet", sub: "node · go · python · curl", sk: "" },
      { name: "Open API reference", sub: "docs.unkey.com", sk: "" },
    ],
  },
];

function CommandLibrary() {
  const total = GROUPS.reduce((a, g) => a + g.commands.length, 0);
  return (
    <section className="mb-20">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">library</span>
        <span className="mono-num font-mono text-[11px] text-fg-dim">{total} commands · 10 categories</span>
      </div>
      <h2 className="mb-6 text-[22px] font-semibold tracking-tight text-fg">All commands</h2>

      <div className="rounded-xl border border-line bg-surface">
        {GROUPS.map((g, gi) => (
          <div key={g.cat} className={gi > 0 ? "border-t border-line" : ""}>
            <div className="flex items-baseline justify-between px-6 pt-5 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{g.cat}</span>
              <span className="mono-num font-mono text-[11px] text-fg-dim">{g.commands.length}</span>
            </div>
            <div className="px-2 pb-3">
              {g.commands.map((c) => (
                <div
                  key={c.name}
                  className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-lg px-4 py-3 hover:bg-surface-2"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[14px] text-fg">{c.name}</div>
                    <div className="mt-0.5 truncate text-[13px] text-fg-muted">{c.sub}</div>
                  </div>
                  {c.sk ? (
                    <span className="rounded-md border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[11px] text-fg-muted">
                      {c.sk}
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-fg-dim">—</span>
                  )}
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
   QUICK JUMPS
   ========================================================================= */

function QuickJumps() {
  const jumps: Array<{ type: string; label: string; sub: string; tone?: "red" | "amber" | "green" | "cyan" | "purple" }> = [
    { type: "key", label: "k_2pLwSm9aQ4nM", sub: "fireworks-ai" },
    { type: "identity", label: "fireworks-ai", sub: "412k ver/24h" },
    { type: "incident", label: "inc_8nR2", sub: "SEV2 · auth-api", tone: "red" },
    { type: "deploy", label: "v2.0.132", sub: "auth-api · staging", tone: "cyan" },
    { type: "rule", label: "wf_03kx", sub: "burst /v1/keys.*" },
    { type: "log", label: "tail · fireworks", sub: "live", tone: "cyan" },
    { type: "dashboard", label: "weekly review", sub: "12 widgets" },
    { type: "key", label: "k_7zJmRb1xYqWp", sub: "midday · rotated" },
    { type: "identity", label: "papermark", sub: "84k ver/24h" },
    { type: "alert", label: "alert_p99", sub: "ack 12m ago", tone: "amber" },
    { type: "deploy", label: "v2.0.119", sub: "production", tone: "green" },
    { type: "domain", label: "api.unkey.com", sub: "auto-renew · 58d" },
  ];

  return (
    <section className="mb-20">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">today</span>
        <span className="mono-num font-mono text-[11px] text-fg-dim">12 resources</span>
      </div>
      <h2 className="mb-6 text-[22px] font-semibold tracking-tight text-fg">Quick jumps</h2>

      <div className="rounded-xl border border-line bg-surface">
        {jumps.map((j, i) => {
          const toneText =
            j.tone === "red"
              ? "text-red"
              : j.tone === "amber"
              ? "text-amber"
              : j.tone === "green"
              ? "text-green"
              : j.tone === "cyan"
              ? "text-cyan"
              : "text-fg-muted";
          return (
            <button
              key={i}
              className={`grid w-full grid-cols-[100px_1fr_auto] items-center gap-6 px-6 py-4 text-left hover:bg-surface-2 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span className={`font-mono text-[11px] uppercase tracking-wider ${toneText}`}>{j.type}</span>
              <div className="min-w-0">
                <div className="truncate font-mono text-[14px] text-fg">{j.label}</div>
                <div className="mt-0.5 truncate text-[13px] text-fg-muted">{j.sub}</div>
              </div>
              <span className="font-mono text-[11px] text-fg-dim">↵</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   RECENT
   ========================================================================= */

function Recent() {
  const recents = [
    { who: "chronark", at: "1m", cmd: "Tail logs for fireworks-ai" },
    { who: "chronark", at: "4m", cmd: "Open identity · fireworks-ai" },
    { who: "chronark", at: "8m", cmd: "Find key by prefix · k_2pLwSm" },
    { who: "chronark", at: "12m", cmd: "Generate firewall rule from prompt" },
    { who: "chronark", at: "22m", cmd: "Acknowledge alert · alert_p99" },
    { who: "chronark", at: "1h", cmd: "Promote staging-rc to production" },
    { who: "chronark", at: "1h", cmd: "Open dashboards" },
    { who: "chronark", at: "2h", cmd: "Roll back current · v2.0.118" },
    { who: "chronark", at: "3h", cmd: "Workspace settings" },
    { who: "chronark", at: "yesterday", cmd: "Tail blocked traffic" },
    { who: "chronark", at: "yesterday", cmd: "Manage env vars · production" },
    { who: "chronark", at: "2d ago", cmd: "Run SQL query" },
  ];
  return (
    <section className="mb-20">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">recent</span>
        <Link to="/v2/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">
          full audit log →
        </Link>
      </div>
      <h2 className="mb-6 text-[22px] font-semibold tracking-tight text-fg">Last 12 commands</h2>

      <div className="rounded-xl border border-line bg-surface">
        {recents.map((r, i) => (
          <div
            key={i}
            className={`grid grid-cols-[1fr_auto] items-center gap-6 px-6 py-3.5 ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <div className="text-[14px] text-fg">{r.cmd}</div>
            <span className="mono-num font-mono text-[12px] text-fg-dim">{r.at}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   AI MODE
   ========================================================================= */

function AiMode() {
  const tries = [
    "what changed yesterday?",
    "show me failing webhooks",
    "explain the spike on tuesday",
    "which keys leaked in last 14d?",
    "summarize the last incident",
    "why is bom1 slow today?",
  ];
  return (
    <section className="mb-12">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-purple">ai mode</span>
        <Link to="/v2/assistant" className="font-mono text-[11px] text-fg-muted hover:text-fg">
          open assistant →
        </Link>
      </div>
      <h2 className="mb-2 text-[22px] font-semibold tracking-tight text-fg">Ask anything</h2>
      <p className="mb-6 max-w-[640px] text-[14px] text-fg-muted">
        Natural-language queries route to the assistant for execution. Workspace-scoped permissions, fully audited.
      </p>

      <div className="rounded-xl border border-purple/30 bg-surface p-2">
        <div className="flex items-center gap-4 rounded-lg border border-line bg-canvas px-5 py-5">
          <span className="grid size-7 shrink-0 place-items-center rounded-md border border-purple/40 bg-purple/[0.08] font-mono text-[13px] text-purple">
            ✦
          </span>
          <input
            type="text"
            placeholder="why did p99 spike at 14:32 yesterday?"
            className="flex-1 bg-transparent text-[15px] text-fg placeholder:text-fg-dim focus:outline-none"
          />
          <kbd className="rounded-md border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[11px] text-fg-muted">
            ⌘↵
          </kbd>
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">try</div>
        <div className="flex flex-wrap gap-2">
          {tries.map((q) => (
            <button
              key={q}
              className="rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] text-fg-muted hover:border-purple/40 hover:text-purple"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 font-mono text-[11px] text-fg-dim">
        powered by inferable · model claude-opus-4-7
      </div>
    </section>
  );
}
