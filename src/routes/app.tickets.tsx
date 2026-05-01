import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/tickets")({
  component: TicketsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
};

function TicketsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <MyTickets />
      <FilterBar />
      <Queue />
      <ExpandedTicket />
      <AiTriage />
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
          <span className="text-fg">Support tickets</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Support tickets</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="font-mono">
            <strong className="text-fg mono-num">47</strong>
            <span className="text-fg-dim"> open</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-amber mono-num">12</span>
            <span className="text-fg-dim"> unassigned</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-fg mono-num">4h 22m</span>
            <span className="text-fg-dim"> MTTR</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-green mono-num">94%</span>
            <span className="text-fg-dim"> CSAT</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          ⚙ Templates
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + New ticket
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Open", v: "47", delta: "↑ 4 vs yesterday", up: true, spark: "M0,18 L20,17 L40,15 L60,13 L80,11" },
    { lbl: "Unassigned", v: "12", color: "amber" as const, delta: "≥ 2h queue", spark: "M0,18 L20,16 L40,15 L60,13 L80,9" },
    { lbl: "Median first-response", v: "47", unit: "m", delta: "target ≤ 60m", spark: "M0,16 L20,15 L40,15 L60,14 L80,12" },
    { lbl: "MTTR", v: "4h 22m", delta: "↓ 38m vs prev 30d", up: true, spark: "M0,18 L20,17 L40,16 L60,14 L80,12" },
    { lbl: "CSAT · 30d", v: "94", unit: "%", color: "green" as const, delta: "189 ratings · 12 5★", spark: "M0,8 L20,7 L40,8 L60,7 L80,6" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
              x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "amber" ? "var(--color-amber)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"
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
   MY TICKETS STRIP
   ========================================================================= */

function MyTickets() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-3 border-b border-line px-5 py-3">
        <img src={AV.chronark} alt="chronark" className="!size-5" />
        <span className="text-[13px] font-medium">My tickets</span>
        <span className="text-[11px] text-fg-muted">7 assigned to chronark</span>
        <a href="#" className="ml-auto text-[11px] text-fg-muted hover:text-fg">View all →</a>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {[
          { lbl: "Urgent", v: "1", color: "red" },
          { lbl: "Waiting customer", v: "2", color: "amber" },
          { lbl: "New replies", v: "3", color: "cyan" },
          { lbl: "In progress", v: "4", color: "fg" },
        ].map((x) => (
          <div key={x.lbl} className="bg-surface px-4 py-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{x.lbl}</div>
            <div
              className="mono-num mt-1 text-[20px] font-semibold tracking-tighter"
              style={{
                color:
                  x.color === "red" ? "var(--color-red)" : x.color === "amber" ? "var(--color-amber)" : x.color === "cyan" ? "var(--color-cyan)" : undefined,
              }}
            >
              {x.v}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">status</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px]">
        {[
          ["open", "47", true],
          ["in-progress", "18"],
          ["waiting", "12"],
          ["resolved", "412"],
        ].map(([l, n, on]) => (
          <button
            key={l as string}
            className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-medium ${
              on ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {l as string}
            <span className="font-mono text-[10px] text-fg-dim">{n as string}</span>
          </button>
        ))}
      </div>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">priority</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px]">
        {[
          ["urgent", "red"],
          ["high", "amber"],
          ["normal", "muted"],
          ["low", "muted"],
        ].map(([l, t]) => (
          <button
            key={l as string}
            className={`rounded px-2 py-0.5 text-[11px] font-mono ${
              t === "red" ? "text-red" : t === "amber" ? "text-amber" : "text-fg-muted hover:text-fg"
            }`}
          >
            {l as string}
          </button>
        ))}
      </div>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">tag</span>
      <button className="rounded-md border border-line-strong bg-surface-2 px-2 py-0.5 text-[11px] text-fg-muted hover:text-fg">all 8 ▾</button>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">assigned</span>
      <button className="rounded-md border border-line-strong bg-surface-2 px-2 py-0.5 text-[11px] text-fg-muted hover:text-fg">any ▾</button>

      <div className="flex max-w-[260px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input placeholder="search ticket id, customer, content…" className="flex-1 bg-transparent placeholder-fg-dim outline-none" />
      </div>
    </div>
  );
}

/* =========================================================================
   QUEUE
   ========================================================================= */

type Priority = "urgent" | "high" | "normal" | "low";
type Status = "open" | "in-progress" | "waiting" | "resolved";
type Source = "email" | "dashboard" | "widget" | "intercom";
type Tag = "bug" | "billing" | "integration" | "onboarding" | "security" | "feature";

const TICKETS: Array<{
  id: string;
  title: string;
  customer: string;
  priority: Priority;
  status: Status;
  assignee?: keyof typeof AV;
  lastReply: string;
  age: string;
  source: Source;
  tag: Tag;
  unread?: boolean;
  selected?: boolean;
}> = [
  { id: "TICK-2147", title: "Cannot verify keys after upgrading to v2.0.131", customer: "fireworks-ai", priority: "urgent", status: "in-progress", assignee: "chronark", lastReply: "8m ago · customer", age: "47m", source: "intercom", tag: "bug", unread: true, selected: true },
  { id: "TICK-2146", title: "Question about ratelimit strategies (sliding vs fixed)", customer: "midday", priority: "normal", status: "open", lastReply: "12m ago · customer", age: "12m", source: "dashboard", tag: "integration", unread: true },
  { id: "TICK-2145", title: "Stripe webhook signature mismatch on key.created", customer: "papermark", priority: "high", status: "in-progress", assignee: "perkinsjr", lastReply: "32m ago · perkinsjr", age: "1h 14m", source: "email", tag: "integration" },
  { id: "TICK-2144", title: "Bug: OpenAPI viewer crashes on circular ref", customer: "internal", priority: "normal", status: "in-progress", assignee: "ogzhan", lastReply: "44m ago · ogzhan", age: "2h", source: "dashboard", tag: "bug" },
  { id: "TICK-2143", title: "Feature request: bulk identity import via CSV", customer: "cal.com", priority: "low", status: "open", lastReply: "1h ago · customer", age: "2h 12m", source: "intercom", tag: "feature" },
  { id: "TICK-2142", title: "Cert renewal failed for staging.fireworks-ai.com", customer: "fireworks-ai", priority: "high", status: "in-progress", assignee: "imeyer", lastReply: "1h ago · imeyer", age: "3h", source: "email", tag: "security" },
  { id: "TICK-2141", title: "Billing question: how is overage rate calculated?", customer: "dub", priority: "normal", status: "waiting", assignee: "flo", lastReply: "4h ago · flo (waiting)", age: "4h 18m", source: "email", tag: "billing" },
  { id: "TICK-2140", title: "Onboarding: cannot connect production database", customer: "formbricks", priority: "high", status: "open", lastReply: "5h ago · customer", age: "5h", source: "widget", tag: "onboarding", unread: true },
  { id: "TICK-2139", title: "Where do I download invoices for Q1?", customer: "mintlify", priority: "low", status: "in-progress", assignee: "flo", lastReply: "5h ago · flo", age: "6h", source: "intercom", tag: "billing" },
  { id: "TICK-2138", title: "Integration: Auth0 → unkey identity sync", customer: "papermark", priority: "normal", status: "open", lastReply: "8h ago · customer", age: "8h", source: "email", tag: "integration" },
  { id: "TICK-2137", title: "Feature: regex match on key prefix in ratelimit", customer: "fireworks-ai", priority: "low", status: "open", lastReply: "12h ago · customer", age: "12h", source: "dashboard", tag: "feature" },
  { id: "TICK-2136", title: "Security: how do you store secret hashes?", customer: "midday", priority: "normal", status: "in-progress", assignee: "perkinsjr", lastReply: "yesterday · perkinsjr", age: "1d 2h", source: "email", tag: "security" },
  { id: "TICK-2135", title: "Bug: dashboard /api/list pagination broken at 1k items", customer: "cal.com", priority: "high", status: "open", lastReply: "yesterday · customer", age: "1d 4h", source: "intercom", tag: "bug", unread: true },
  { id: "TICK-2134", title: "Onboarding: best practices for prefix conventions", customer: "dub", priority: "normal", status: "waiting", assignee: "ogzhan", lastReply: "2d ago · customer", age: "2d 1h", source: "widget", tag: "onboarding" },
  { id: "TICK-2133", title: "Billing: dispute on overage line item", customer: "papermark", priority: "high", status: "in-progress", assignee: "flo", lastReply: "2d ago · flo", age: "2d 8h", source: "email", tag: "billing" },
  { id: "TICK-2132", title: "Integration with Vercel marketplace · provisioning", customer: "internal", priority: "normal", status: "open", lastReply: "3d ago · customer", age: "3d", source: "dashboard", tag: "integration" },
];

function Queue() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Ticket queue</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">16 of 47 · sorted by priority + age</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">↑↓ to navigate · ↵ to open</span>
      </div>
      <div className="grid grid-cols-[24px_90px_1fr_120px_70px_100px_70px_90px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span />
        <span>id</span>
        <span>title · customer</span>
        <span>priority</span>
        <span>status</span>
        <span>assigned</span>
        <span className="text-right">age</span>
        <span>last reply</span>
        <span className="text-right">src</span>
      </div>
      <div className="max-h-[640px] overflow-y-auto">
        {TICKETS.map((t) => (
          <TicketRow key={t.id} t={t} />
        ))}
      </div>
    </section>
  );
}

function TicketRow({ t }: { t: (typeof TICKETS)[number] }) {
  const cls = t.selected ? "bg-surface-2 ring-1 ring-fg/20" : t.priority === "urgent" ? "bg-red/[0.02] hover:bg-surface-2" : "hover:bg-surface-2";
  const prCls: Record<Priority, string> = {
    urgent: "border-red/40 bg-red/[0.06] text-red",
    high: "border-amber/40 bg-amber/[0.06] text-amber",
    normal: "border-line-strong bg-surface text-fg-muted",
    low: "border-line-strong bg-surface text-fg-dim",
  };
  const stCls: Record<Status, string> = {
    open: "text-cyan",
    "in-progress": "text-fg",
    waiting: "text-amber",
    resolved: "text-green",
  };
  return (
    <div className={`grid grid-cols-[24px_90px_1fr_120px_70px_100px_70px_90px_60px] items-center gap-3 border-t border-line px-4 py-2 text-[11.5px] ${cls}`}>
      <input type="checkbox" className="size-3 rounded border-line-strong" />
      <span className="font-mono text-[10.5px] text-fg-dim">{t.id}</span>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {t.unread && <span className="size-1.5 shrink-0 rounded-full bg-cyan" />}
          <span className={`truncate ${t.unread ? "font-medium text-fg" : "text-fg"}`}>{t.title}</span>
        </div>
        <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">
          <Link to="/app/customer" className="hover:text-fg">{t.customer}</Link>
          <span className="mx-1.5 text-fg-dim">·</span>
          <span className="text-fg-muted">{t.tag}</span>
        </div>
      </div>
      <span className={`inline-flex w-fit items-center gap-1 rounded-full border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${prCls[t.priority]}`}>
        {t.priority}
      </span>
      <span className={`font-mono text-[10.5px] uppercase tracking-wider ${stCls[t.status]}`}>{t.status}</span>
      <span className="flex items-center gap-1.5 truncate">
        {t.assignee ? (
          <>
            <img src={AV[t.assignee]} alt={t.assignee} />
            <span className="truncate text-fg-muted">{t.assignee}</span>
          </>
        ) : (
          <span className="font-mono text-[10px] text-amber">unassigned</span>
        )}
      </span>
      <span className="text-right font-mono text-[10px] text-fg-dim">{t.age}</span>
      <span className="truncate font-mono text-[9.5px] text-fg-muted">{t.lastReply}</span>
      <span className="text-right font-mono text-[9px] uppercase tracking-wider text-fg-dim">{t.source}</span>
    </div>
  );
}

/* =========================================================================
   EXPANDED TICKET
   ========================================================================= */

function ExpandedTicket() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-fg-dim">TICK-2147</span>
            <span className="rounded-full border border-red/40 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">urgent</span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">in-progress</span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">bug</span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">via intercom</span>
          </div>
          <h3 className="mt-1.5 truncate text-[16px] font-medium">Cannot verify keys after upgrading to v2.0.131</h3>
          <div className="mt-1 font-mono text-[10.5px] text-fg-muted">
            opened 47m ago by{" "}
            <Link to="/app/customer" className="text-cyan hover:underline">
              fireworks-ai
            </Link>{" "}
            · last reply 8m ago
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ Linear</button>
          <Link to="/app/incidents" className="rounded-md border border-amber/30 bg-amber/[0.06] px-2.5 py-1 text-[11px] text-amber hover:bg-amber/15">
            Escalate to incident
          </Link>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Mark resolved</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_320px]">
        {/* LEFT: thread */}
        <div className="bg-surface px-5 py-4">
          <Thread />

          {/* tabs */}
          <div className="mb-3 mt-5 flex items-center gap-1 border-b border-line text-[11px]">
            {["Reply", "Internal note", "Forward"].map((t, i) => (
              <a
                key={t}
                href="#"
                className={`-mb-px border-b-2 px-3 py-2 ${
                  i === 0 ? "border-fg text-fg" : "border-transparent text-fg-muted hover:text-fg"
                }`}
              >
                {t}
              </a>
            ))}
            <span className="ml-auto font-mono text-[10px] text-fg-dim">⌘↵ to send</span>
          </div>

          <Composer />
        </div>

        {/* RIGHT: sidebar */}
        <Sidebar />
      </div>
    </section>
  );
}

function Thread() {
  const messages = [
    {
      author: "fireworks-ai · jordan@fireworks.ai",
      avatar: "https://avatars.githubusercontent.com/u/132394283?v=4",
      isCustomer: true,
      ts: "47m ago",
      body: "We bumped @unkey/api from 2.0.124 to 2.0.131 in production this morning and now ~12% of our verifyKey calls return 500 errors. Stack traces show `TypeError: Cannot read 'verify' of undefined`. We're rolling back, but wanted to flag this quickly.",
      attachments: ["stacktrace.txt", "package.json.diff"],
    },
    {
      author: "chronark",
      avatar: AV.chronark,
      isCustomer: false,
      ts: "32m ago",
      body: "Thanks Jordan, this is on our radar — we caught a regression in `getAdapter()` that returns undefined when a 429 was emitted upstream. We have a hotfix going out as 2.0.132+a2e3 within the hour. Pinning to 2.0.130 will also work. I'll update this thread when the hotfix is live.",
    },
    {
      author: "fireworks-ai · jordan@fireworks.ai",
      avatar: "https://avatars.githubusercontent.com/u/132394283?v=4",
      isCustomer: true,
      ts: "21m ago",
      body: "Thanks for the fast response. We've pinned to 2.0.130 for now and traffic is recovering. Will wait for the hotfix.",
    },
    {
      author: "chronark",
      avatar: AV.chronark,
      isCustomer: false,
      ts: "12m ago",
      body: "Hotfix 2.0.132+a2e3 is live across all 4 regions. The fix is to guard the response before destructuring, plus a graceful 503 when no adapter is registered. Issue iss_a01 in /app/errors will close out as 2.0.132+a2e3 propagates.",
    },
    {
      author: "fireworks-ai · jordan@fireworks.ai",
      avatar: "https://avatars.githubusercontent.com/u/132394283?v=4",
      isCustomer: true,
      ts: "8m ago",
      body: "Just upgraded to 2.0.132+a2e3 in our staging cluster — verifyKey error rate is back to baseline. Will roll to production in the next 30 min.",
    },
  ];
  return (
    <div className="space-y-4">
      {messages.map((m, i) => (
        <div key={i} className={`flex gap-3 ${m.isCustomer ? "" : "pl-6"}`}>
          <img src={m.avatar} alt={m.author} className="!size-7 mt-0.5" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className={`text-[12px] font-medium ${m.isCustomer ? "text-fg" : "text-cyan"}`}>{m.author}</span>
              {!m.isCustomer && (
                <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">support</span>
              )}
              <span className="font-mono text-[10px] text-fg-dim">{m.ts}</span>
            </div>
            <div className={`mt-1.5 rounded-md border px-3 py-2 text-[12.5px] leading-relaxed ${m.isCustomer ? "border-line bg-surface-2 text-fg-muted" : "border-cyan/20 bg-cyan/[0.04] text-fg-muted"}`}>
              {m.body}
            </div>
            {m.attachments && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {m.attachments.map((a) => (
                  <span key={a} className="inline-flex items-center gap-1 rounded border border-line-strong bg-surface px-2 py-px font-mono text-[10px] text-fg-muted">
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M3.5 1.75A.25.25 0 0 1 3.75 1.5h6.586a.25.25 0 0 1 .177.073l4.914 4.914a.25.25 0 0 1 .073.177V14.25a.25.25 0 0 1-.25.25H3.75a.25.25 0 0 1-.25-.25V1.75Z" />
                    </svg>
                    {a}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function Composer() {
  return (
    <div className="overflow-hidden rounded-md border border-line-strong bg-surface-2">
      <div className="flex items-center gap-2 border-b border-line bg-surface px-2.5 py-1.5 font-mono text-[10px]">
        <button className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 text-fg-muted hover:text-fg">📋 Template ▾</button>
        <button className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 text-fg-muted hover:text-fg">tone: formal ▾</button>
        <button className="inline-flex items-center gap-1 rounded border border-cyan/30 bg-cyan/[0.04] px-2 py-0.5 text-cyan hover:bg-cyan/10">
          <span className="grid size-3.5 place-items-center rounded-sm bg-cyan/20 text-[8px] font-bold">AI</span>
          Suggest reply
        </button>
        <span className="ml-auto text-fg-dim">8 templates available · markdown</span>
      </div>
      <textarea
        rows={5}
        className="block w-full resize-none bg-surface-2 px-3 py-2 font-mono text-[12px] text-fg placeholder:text-fg-dim focus:outline-none"
        placeholder="Write a reply… markdown supported. Mention `@chronark` to loop someone in."
        defaultValue={`Glad to hear it, Jordan. Closing this out as resolved once your production roll completes — please reopen if anything regresses.

We're also adding a regression test that pushes a 429 into the verify path so this can't reach production again.`}
      />
      <div className="flex items-center gap-2 border-t border-line bg-surface px-2.5 py-1.5">
        <button className="font-mono text-[10px] text-fg-muted hover:text-fg">📎 attach</button>
        <button className="font-mono text-[10px] text-fg-muted hover:text-fg">🔗 link key</button>
        <button className="font-mono text-[10px] text-fg-muted hover:text-fg">🔗 link incident</button>
        <span className="ml-auto flex items-center gap-2">
          <span className="font-mono text-[10px] text-fg-muted">send as</span>
          <button className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">chronark ▾</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Save draft</button>
          <button className="rounded-md border border-fg bg-fg px-3 py-1 text-[11px] font-semibold text-canvas">Reply ⌘↵</button>
        </span>
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="bg-surface px-4 py-4">
      <SectionLbl>Customer</SectionLbl>
      <div className="mb-3 rounded border border-line bg-surface-2 p-3">
        <div className="flex items-center gap-2">
          <img src="https://avatars.githubusercontent.com/u/132394283?v=4" alt="fireworks-ai" className="!size-6" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Link to="/app/customer" className="text-[12.5px] font-medium text-fg hover:text-cyan">
                fireworks-ai
              </Link>
              <span className="rounded border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-purple">enterprise</span>
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">jordan@fireworks.ai · CTO</div>
          </div>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-line pt-2.5 font-mono text-[10px]">
          <SbStat lbl="MRR" v="$24k" />
          <SbStat lbl="Since" v="Aug '24" />
          <SbStat lbl="Health" v="A+" tone="green" />
        </div>
      </div>

      <SectionLbl>Linked context</SectionLbl>
      <div className="mb-3 space-y-1 text-[11px]">
        <Link to="/app/logs" className="flex items-center justify-between rounded border border-line bg-surface-2 px-2 py-1.5 hover:border-line-strong">
          <span className="text-fg-muted">recent logs · last 4h</span>
          <span className="font-mono text-[10px] text-cyan">→</span>
        </Link>
        <Link to="/app/audit" className="flex items-center justify-between rounded border border-line bg-surface-2 px-2 py-1.5 hover:border-line-strong">
          <span className="text-fg-muted">audit events · last 24h</span>
          <span className="font-mono text-[10px] text-cyan">→</span>
        </Link>
        <Link to="/app/api" className="flex items-center justify-between rounded border border-line bg-surface-2 px-2 py-1.5 hover:border-line-strong">
          <span className="text-fg-muted">3 active APIs · 47 keys</span>
          <span className="font-mono text-[10px] text-cyan">→</span>
        </Link>
        <div className="flex items-center justify-between rounded border border-line bg-surface-2 px-2 py-1.5">
          <span className="text-fg-muted">affected version</span>
          <span className="font-mono text-[10px] text-amber">2.0.131</span>
        </div>
        <div className="flex items-center justify-between rounded border border-line bg-surface-2 px-2 py-1.5">
          <span className="text-fg-muted">resolved in</span>
          <span className="font-mono text-[10px] text-green">2.0.132+a2e3</span>
        </div>
      </div>

      <SectionLbl>Action sidebar</SectionLbl>
      <div className="space-y-1 text-[11px]">
        <SidebarBtn>Assign to…</SidebarBtn>
        <SidebarBtn>Change priority · urgent</SidebarBtn>
        <SidebarBtn>Change status · in-progress</SidebarBtn>
        <SidebarBtn>Add tag</SidebarBtn>
        <SidebarBtn>Link Linear ticket</SidebarBtn>
        <SidebarBtn warn>Escalate to engineering</SidebarBtn>
      </div>

      <SectionLbl className="mt-4">Activity</SectionLbl>
      <div className="space-y-1 text-[11px]">
        {[
          { ts: "47m", txt: "ticket opened via intercom widget" },
          { ts: "44m", txt: "AI triage: routed to chronark · 92% conf" },
          { ts: "32m", txt: "chronark replied" },
          { ts: "21m", txt: "tag added: bug" },
          { ts: "12m", txt: "linked iss_a01 in /app/errors" },
        ].map((a, i) => (
          <div key={i} className="flex items-center gap-2 border-b border-line py-1 last:border-b-0">
            <span className="size-1 rounded-full bg-fg-dim" />
            <span className="mono-num text-[10px] text-fg-dim">{a.ts}</span>
            <span className="truncate text-fg-muted">{a.txt}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}

function SbStat({ lbl, v, tone }: { lbl: string; v: string; tone?: "green" }) {
  return (
    <div>
      <div className="text-[9px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className={`mono-num text-[12px] font-medium ${tone === "green" ? "text-green" : "text-fg"}`}>{v}</div>
    </div>
  );
}

function SidebarBtn({ children, warn }: { children: React.ReactNode; warn?: boolean }) {
  return (
    <button
      className={`flex w-full items-center justify-between rounded border px-2 py-1.5 text-left text-[11px] ${
        warn ? "border-amber/30 bg-amber/[0.04] text-amber hover:bg-amber/10" : "border-line bg-surface-2 text-fg-muted hover:bg-surface"
      }`}
    >
      {children}
      <span className="font-mono text-[10px] text-fg-dim">›</span>
    </button>
  );
}

function SectionLbl({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted ${className}`}>
      {children}
    </div>
  );
}

/* =========================================================================
   AI TRIAGE
   ========================================================================= */

function AiTriage() {
  const triages = [
    {
      id: "TICK-2148",
      title: "Webhook fails after rotating signing secret",
      customer: "midday",
      route: "perkinsjr",
      reason: "Webhooks · signing · perkinsjr is on-call rotation",
      conf: 94,
      tone: "high",
    },
    {
      id: "TICK-2149",
      title: "Can I get a refund for an extra seat I added by mistake?",
      customer: "papermark",
      route: "flo",
      reason: "Billing · refund · matches Flo's queue history",
      conf: 88,
      tone: "high",
    },
    {
      id: "TICK-2150",
      title: "Setting up SSO with custom IdP",
      customer: "cal.com",
      route: "ogzhanolguncu",
      reason: "Onboarding · SSO · ogzhan owns auth",
      conf: 82,
      tone: "med",
    },
    {
      id: "TICK-2151",
      title: "Question: do you store keys encrypted at rest?",
      customer: "dub",
      route: "imeyer",
      reason: "Security · pre-sales · imeyer handles security questionnaires",
      conf: 76,
      tone: "med",
    },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.04] to-surface">
      <div className="flex items-center justify-between border-b border-cyan/30 bg-cyan/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded bg-cyan/[0.15] text-cyan font-mono text-[10px] font-bold">AI</span>
          <h3 className="text-[13px] font-medium text-cyan">Triage suggestions</h3>
          <span className="font-mono text-[10px] text-fg-muted">4 unassigned tickets · classified · routed</span>
        </div>
        <button className="rounded-md border border-cyan/40 bg-cyan/[0.08] px-2.5 py-1 text-[11px] font-medium text-cyan hover:bg-cyan/15">
          Approve all
        </button>
      </div>
      {triages.map((t, i) => (
        <div key={i} className="grid grid-cols-[90px_1fr_140px_1fr_60px_120px] items-center gap-3 border-t border-line px-5 py-2.5 text-[11.5px]">
          <span className="font-mono text-[10px] text-fg-dim">{t.id}</span>
          <div className="min-w-0">
            <div className="truncate text-fg">{t.title}</div>
            <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">
              <Link to="/app/customer" className="hover:text-fg">{t.customer}</Link>
            </div>
          </div>
          <span className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] text-fg-dim">→</span>
            <span className="font-mono text-[11px] text-cyan">{t.route}</span>
          </span>
          <span className="truncate font-mono text-[10px] text-fg-muted">{t.reason}</span>
          <span className={`mono-num text-right text-[11px] ${t.tone === "high" ? "text-green" : "text-amber"}`}>{t.conf}%</span>
          <div className="flex justify-end gap-1.5">
            <button className="rounded border border-line-strong bg-surface px-2 py-1 text-[10px] text-fg-muted hover:text-fg">edit</button>
            <button className="rounded border border-cyan/40 bg-cyan/[0.06] px-2.5 py-1 text-[10px] font-medium text-cyan hover:bg-cyan/15">Approve</button>
          </div>
        </div>
      ))}
    </section>
  );
}
