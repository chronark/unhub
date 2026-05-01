import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/command")({
  component: CommandPage,
});

function CommandPage() {
  return (
    <>
      <Header />
      <BigInput />
      <Suggestions />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_300px]">
        <CommandTree />
        <RecentRail />
      </div>
      <QuickJumps />
      <AiMode />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Command palette</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Command palette</h1>
          <span className="rounded border border-fg/20 bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            ⌘K
          </span>
        </div>
        <div className="mt-2 text-xs text-fg-muted">
          All commands, jumps, and actions in one place · 60+ commands · keyboard-first
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-fg-muted">
        <kbd className="rounded border border-line-strong bg-surface px-1.5 py-px text-[10px] text-fg">⌘</kbd>
        <kbd className="rounded border border-line-strong bg-surface px-1.5 py-px text-[10px] text-fg">K</kbd>
        <span className="ml-1 text-fg-dim">opens anywhere</span>
      </div>
    </section>
  );
}

/* =========================================================================
   BIG INPUT
   ========================================================================= */

function BigInput() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/20 bg-gradient-to-b from-cyan/[0.02] to-surface">
      <div className="flex items-center gap-3 px-5 py-4">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          placeholder="Type to search · or jump · or ask anything"
          className="flex-1 bg-transparent font-mono text-[16px] text-fg placeholder:text-fg-dim focus:outline-none"
        />
        <span className="rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted">⌘K</span>
        <span className="rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted">esc</span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 border-t border-line px-5 py-2.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">filter</span>
        {[
          ["Jump", true, "12"],
          ["Run", false, "18"],
          ["Search", false, "—"],
          ["Open", false, "8"],
          ["Settings", false, "9"],
          ["Action", false, "11"],
          ["AI", false, "1"],
          ["Recent", false, "12"],
        ].map(([l, on, c]) => (
          <button
            key={l as string}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-px font-mono text-[10px] ${
              on ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
            }`}
          >
            {l as string}
            <span className={`mono-num text-[9px] ${on ? "text-canvas/70" : "text-fg-dim"}`}>{c as string}</span>
          </button>
        ))}
        <span className="ml-auto font-mono text-[10px] text-fg-dim">⌃ filter type · ↑↓ navigate · ↵ execute</span>
      </div>
    </section>
  );
}

/* =========================================================================
   SUGGESTIONS
   ========================================================================= */

function Suggestions() {
  const cards: Array<{ title: string; sub: string; kind: string; tone: "fg" | "cyan" | "amber" | "red" | "purple"; icon: string; href?: string }> = [
    { title: "Jump to a key", sub: "search 4,124 keys by id, identity, owner", kind: "jump", tone: "fg", icon: "🔑", href: "/app/api" },
    { title: "Tail logs for fireworks-ai", sub: "filtered live tail · last 1h", kind: "open", tone: "cyan", icon: "≡", href: "/app/logs" },
    { title: "Page on-call", sub: "trigger paging · current rotation chronark", kind: "action", tone: "red", icon: "⚠" },
    { title: "Acknowledge active alert", sub: "alert_p99_threshold · auth-api", kind: "action", tone: "amber", icon: "✓", href: "/app/alert" },
    { title: "Promote staging-rc to production", sub: "auth-api · v2.0.132 · pending review", kind: "action", tone: "cyan", icon: "↑", href: "/app/deploy" },
    { title: "Find leaked keys", sub: "scan github + public sources · 14d", kind: "run", tone: "amber", icon: "⌕" },
    { title: "Generate firewall rule from prompt", sub: "describe traffic, get a draft rule", kind: "ai", tone: "purple", icon: "✦", href: "/app/assistant" },
    { title: "Open this week's incident review", sub: "12 incidents · review doc auto-generated", kind: "open", tone: "fg", icon: "▤", href: "/app/incidents" },
  ];
  return (
    <section className="mb-4">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">suggestions</span>
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-[10px] text-fg-dim">8 picks · personalized</span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <CardLike key={c.title} c={c} />
        ))}
      </div>
    </section>
  );
}

function CardLike({ c }: { c: { title: string; sub: string; kind: string; tone: "fg" | "cyan" | "amber" | "red" | "purple"; icon: string; href?: string } }) {
  const cls =
    c.tone === "cyan"
      ? "border-cyan/30 hover:border-cyan/60"
      : c.tone === "amber"
      ? "border-amber/30 hover:border-amber/60"
      : c.tone === "red"
      ? "border-red/30 hover:border-red/60"
      : c.tone === "purple"
      ? "border-purple/30 hover:border-purple/60"
      : "border-line hover:border-line-strong";
  const toneText =
    c.tone === "cyan" ? "text-cyan" : c.tone === "amber" ? "text-amber" : c.tone === "red" ? "text-red" : c.tone === "purple" ? "text-purple" : "text-fg-muted";

  const Inner = (
    <>
      <div className="flex items-center gap-2">
        <span
          className={`grid size-7 place-items-center rounded-md border bg-surface-2/40 font-mono text-[14px] ${
            c.tone === "cyan"
              ? "border-cyan/30 text-cyan"
              : c.tone === "amber"
              ? "border-amber/30 text-amber"
              : c.tone === "red"
              ? "border-red/30 text-red"
              : c.tone === "purple"
              ? "border-purple/30 text-purple"
              : "border-line-strong text-fg-muted"
          }`}
        >
          {c.icon}
        </span>
        <span className={`font-mono text-[10px] uppercase tracking-wider ${toneText}`}>{c.kind}</span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">↵</span>
      </div>
      <div className="mt-2.5 text-[14px] font-medium text-fg">{c.title}</div>
      <div className="mt-1 text-[11px] text-fg-muted">{c.sub}</div>
    </>
  );

  return c.href ? (
    <Link to={c.href} className={`block rounded-xl border bg-surface px-4 py-4 ${cls}`}>
      {Inner}
    </Link>
  ) : (
    <button className={`text-left rounded-xl border bg-surface px-4 py-4 ${cls}`}>
      {Inner}
    </button>
  );
}

/* =========================================================================
   COMMAND TREE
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
      { name: "View deploy history", sub: "/app/deploys", sk: "" },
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

function CommandTree() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">All commands</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">grouped by category · 60+ total</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">{GROUPS.reduce((a, g) => a + g.commands.length, 0)} commands</span>
      </div>
      {GROUPS.map((g) => (
        <div key={g.cat} className="border-t border-line first:border-t-0">
          <div className="flex items-center gap-2 border-b border-line bg-surface-2/40 px-4 py-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{g.cat}</span>
            <span className="font-mono text-[10px] text-fg-dim">{g.commands.length}</span>
            <span className="ml-auto font-mono text-[10px] text-fg-dim">↵ to run</span>
          </div>
          {g.commands.map((c, i) => (
            <div
              key={c.name}
              className="grid grid-cols-[20px_1fr_auto_auto] items-center gap-3 border-t border-line px-4 py-2 first:border-t-0 hover:bg-surface-2"
            >
              <span className="text-fg-dim">{["⤳", "▸", "◆", "○", "▤", "✦", "↻", "≡", "⌕", "→"][i % 10]}</span>
              <div className="min-w-0">
                <div className="truncate text-[12px] text-fg">{c.name}</div>
                <div className="truncate font-mono text-[10px] text-fg-muted">{c.sub}</div>
              </div>
              <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-dim">
                {g.cat}
              </span>
              {c.sk ? (
                <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">{c.sk}</span>
              ) : (
                <span className="w-[42px] font-mono text-[10px] text-fg-dim text-right">—</span>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   RECENT RAIL
   ========================================================================= */

function RecentRail() {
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
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Recent</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">last 12 commands · chronark</div>
        </div>
        <button className="font-mono text-[10px] text-fg-muted hover:text-fg">clear</button>
      </div>
      <div className="px-4">
        {recents.map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-[1fr_50px] items-center gap-2 border-t border-line py-2 first:border-t-0 hover:bg-surface-2"
          >
            <div className="min-w-0">
              <div className="truncate text-[12px] text-fg">{r.cmd}</div>
              <div className="font-mono text-[10px] text-fg-dim">{r.who}</div>
            </div>
            <span className="text-right font-mono text-[10px] text-fg-dim">{r.at}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2/40 px-4 py-2.5 text-[11px] text-fg-muted">
        <Link to="/app/audit" className="text-fg-muted hover:text-fg">view audit log →</Link>
      </div>
    </div>
  );
}

/* =========================================================================
   QUICK JUMPS RAIL
   ========================================================================= */

function QuickJumps() {
  const jumps = [
    { type: "key", label: "k_2pLwSm9aQ4nM", sub: "fireworks-ai", icon: "🔑" },
    { type: "identity", label: "fireworks-ai", sub: "412k ver/24h", icon: "◆" },
    { type: "incident", label: "inc_8nR2", sub: "SEV2 · auth-api", icon: "⚠", tone: "red" as const },
    { type: "deploy", label: "v2.0.132", sub: "auth-api · staging", icon: "↑" },
    { type: "rule", label: "wf_03kx", sub: "burst /v1/keys.*", icon: "▣" },
    { type: "log", label: "tail · fireworks", sub: "live", icon: "≡" },
    { type: "dashboard", label: "weekly review", sub: "12 widgets", icon: "▤" },
    { type: "key", label: "k_7zJmRb1xYqWp", sub: "midday · rotated", icon: "🔑" },
    { type: "identity", label: "papermark", sub: "84k ver/24h", icon: "◆" },
    { type: "alert", label: "alert_p99", sub: "ack 12m ago", icon: "⚠", tone: "amber" as const },
    { type: "deploy", label: "v2.0.119", sub: "production", icon: "✓", tone: "green" as const },
    { type: "domain", label: "api.unkey.com", sub: "auto-renew · 58d", icon: "✦" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Quick jumps</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">top resources accessed today</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">12 items</span>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {jumps.map((j, i) => (
          <button key={i} className="flex items-center gap-2.5 bg-surface px-3 py-3 text-left hover:bg-surface-2">
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-md border bg-surface-2/40 font-mono text-[14px] ${
                j.tone === "red"
                  ? "border-red/30 text-red"
                  : j.tone === "amber"
                  ? "border-amber/30 text-amber"
                  : j.tone === "green"
                  ? "border-green/30 text-green"
                  : "border-line-strong text-fg-muted"
              }`}
            >
              {j.icon}
            </span>
            <div className="min-w-0">
              <div className="truncate font-mono text-[11px] text-fg">{j.label}</div>
              <div className="truncate font-mono text-[10px] text-fg-dim">{j.sub}</div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   AI MODE
   ========================================================================= */

function AiMode() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-b from-purple/[0.03] to-surface">
      <div className="flex items-center gap-3 border-b border-purple/20 px-5 py-3.5">
        <span className="grid size-8 place-items-center rounded-md border border-purple/40 bg-purple/[0.08]">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="text-purple">
            <path d="M8 0 9.6 5.6 16 8l-6.4 2.4L8 16l-1.6-5.6L0 8l6.4-2.4Z" />
          </svg>
        </span>
        <div>
          <h3 className="text-[13px] font-medium text-purple">AI mode</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Ask anything · routes to /app/assistant for execution</div>
        </div>
        <Link to="/app/assistant" className="ml-auto rounded-md border border-purple/40 bg-purple/[0.08] px-3 py-1.5 text-[12px] font-semibold text-purple hover:bg-purple/15">
          Open assistant →
        </Link>
      </div>

      {/* big input */}
      <div className="px-5 py-4">
        <div className="flex items-center gap-3 rounded-xl border border-line bg-surface-2/30 px-4 py-3.5">
          <span className="grid size-7 place-items-center rounded-md border border-purple/30 bg-purple/[0.06] font-mono text-[12px] text-purple">
            ✦
          </span>
          <input
            type="text"
            placeholder="ask anything · 'why did p99 spike at 14:32 yesterday?'"
            className="flex-1 bg-transparent font-mono text-[13px] text-fg placeholder:text-fg-dim focus:outline-none"
          />
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">⌘↵</span>
        </div>

        {/* suggestions */}
        <div className="mt-3">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">try</div>
          <div className="flex flex-wrap gap-1.5">
            {[
              "what changed yesterday?",
              "show me failing webhooks",
              "explain the spike on tuesday",
              "which keys leaked in last 14d?",
              "summarize the last incident",
              "why is bom1 slow today?",
              "draft a firewall rule for /v1/keys.* burst",
              "is anyone abusing the free tier?",
              "what's our headroom if traffic 10×?",
            ].map((q) => (
              <button
                key={q}
                className="inline-flex items-center gap-1.5 rounded-full border border-purple/30 bg-purple/[0.04] px-3 py-1 font-mono text-[11px] text-purple hover:bg-purple/[0.1]"
              >
                <span className="text-purple/70">↵</span>
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* footer hint */}
        <div className="mt-3 flex items-center justify-between border-t border-line pt-3 font-mono text-[10px] text-fg-dim">
          <span>queries run with workspace-scoped permissions · audited</span>
          <span>powered by inferable · model claude-opus-4-7</span>
        </div>
      </div>
    </section>
  );
}
