import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/tickets")({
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
    <div className="space-y-16 pb-24">
      <Header />
      <Headline />
      <Triage />
      <Queue />
      <ExpandedTicket />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Support tickets</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">
            Support tickets
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            47 open conversations across the team — sorted by priority and age, with AI triage
            queued for the unassigned dozen.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Templates
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New ticket
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HEADLINE STATS — lead with the 3 numbers that matter
   ========================================================================= */

function Headline() {
  return (
    <section>
      <Eyebrow>This week</Eyebrow>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        <Stat
          value="47"
          label="Open tickets"
          sub={<><span className="text-amber mono-num">12</span> unassigned · awaiting triage</>}
        />
        <Stat
          value="4h 22m"
          label="Median resolution time"
          sub={<><span className="text-green mono-num">38m</span> faster than the prior 30 days</>}
        />
        <Stat
          value="94%"
          label="CSAT, last 30 days"
          tone="green"
          sub={<>189 ratings · 12 five-star this week</>}
        />
      </div>
    </section>
  );
}

function Stat({
  value,
  label,
  sub,
  tone,
}: {
  value: string;
  label: string;
  sub: React.ReactNode;
  tone?: "green" | "amber";
}) {
  const v =
    tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div>
      <div className={`mono-num text-[36px] font-semibold leading-none tracking-tighter ${v}`}>
        {value}
      </div>
      <div className="mt-3 text-[14px] font-medium text-fg">{label}</div>
      <div className="mt-1 text-[13px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   AI TRIAGE — moved up, this is the most actionable insight
   ========================================================================= */

function Triage() {
  const triages = [
    {
      id: "TICK-2148",
      title: "Webhook fails after rotating signing secret",
      customer: "midday",
      route: "perkinsjr",
      reason: "Webhooks · signing · perkinsjr is on-call rotation",
      conf: 94,
    },
    {
      id: "TICK-2149",
      title: "Refund for an extra seat added by mistake",
      customer: "papermark",
      route: "flo",
      reason: "Billing · refund · matches Flo's queue history",
      conf: 88,
    },
    {
      id: "TICK-2150",
      title: "Setting up SSO with custom IdP",
      customer: "cal.com",
      route: "ogzhan",
      reason: "Onboarding · SSO · ogzhan owns auth",
      conf: 82,
    },
    {
      id: "TICK-2151",
      title: "Do you store keys encrypted at rest?",
      customer: "dub",
      route: "imeyer",
      reason: "Security · pre-sales · imeyer handles questionnaires",
      conf: 76,
    },
  ];
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <Eyebrow>AI triage</Eyebrow>
          <h2 className="text-[22px] font-semibold tracking-tight">
            4 unassigned, ready to route
          </h2>
          <p className="mt-1 text-[14px] text-fg-muted">
            Each suggestion is classified and routed by content, owner history, and on-call.
          </p>
        </div>
        <button className="shrink-0 rounded-md border border-cyan/40 bg-cyan/[0.08] px-3 py-2 text-[13px] font-medium text-cyan hover:bg-cyan/15">
          Approve all
        </button>
      </div>

      <div className="rounded-xl border border-line">
        {triages.map((t, i) => (
          <div
            key={t.id}
            className={`grid grid-cols-[88px_1fr_140px_64px_120px] items-center gap-6 px-6 py-5 ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <span className="font-mono text-[12px] text-fg-dim">{t.id}</span>
            <div className="min-w-0">
              <div className="truncate text-[14px] text-fg">{t.title}</div>
              <div className="mt-1 truncate font-mono text-[11px] text-fg-muted">
                <Link to="/v2/customer" className="hover:text-fg">
                  {t.customer}
                </Link>
                <span className="mx-2 text-fg-dim">·</span>
                <span>{t.reason}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-fg-dim">route to</span>
              <span className="font-mono text-[13px] text-cyan">{t.route}</span>
            </div>
            <span
              className={`mono-num text-right text-[14px] font-medium ${
                t.conf >= 90 ? "text-green" : t.conf >= 80 ? "text-fg" : "text-amber"
              }`}
            >
              {t.conf}%
            </span>
            <div className="flex justify-end gap-2">
              <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[12px] text-fg-muted hover:text-fg">
                edit
              </button>
              <button className="rounded border border-cyan/40 bg-cyan/[0.06] px-3 py-1 text-[12px] font-medium text-cyan hover:bg-cyan/15">
                Approve
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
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
    <section>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <Eyebrow>Queue</Eyebrow>
          <h2 className="text-[22px] font-semibold tracking-tight">
            16 of 47, sorted by priority and age
          </h2>
          <p className="mt-1 text-[14px] text-fg-muted">
            7 assigned to <span className="text-fg">chronark</span> · 1 urgent · 3 with new replies
          </p>
        </div>
        <span className="hidden font-mono text-[11px] text-fg-dim md:inline">
          ↑↓ navigate · ↵ open
        </span>
      </div>

      <FilterBar />

      <div className="mt-4 overflow-hidden rounded-xl border border-line">
        <div className="grid grid-cols-[90px_1fr_88px_84px_120px_64px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>id</span>
          <span>title · customer</span>
          <span>priority</span>
          <span>status</span>
          <span>assignee</span>
          <span className="text-right">age</span>
        </div>
        {TICKETS.map((t, i) => (
          <TicketRow key={t.id} t={t} first={i === 0} />
        ))}
      </div>
    </section>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-3 text-[12px]">
      <div className="flex gap-1 rounded-md border border-line p-1">
        {[
          ["open", "47", true],
          ["in-progress", "18"],
          ["waiting", "12"],
          ["resolved", "412"],
        ].map(([l, n, on]) => (
          <button
            key={l as string}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-medium ${
              on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {l as string}
            <span className="font-mono text-[10px] text-fg-dim">{n as string}</span>
          </button>
        ))}
      </div>

      <div className="flex gap-1 rounded-md border border-line p-1">
        {[
          ["urgent", "red"],
          ["high", "amber"],
          ["normal", "muted"],
          ["low", "muted"],
        ].map(([l, t]) => (
          <button
            key={l as string}
            className={`rounded px-2.5 py-1 font-mono text-[11px] ${
              t === "red" ? "text-red" : t === "amber" ? "text-amber" : "text-fg-muted hover:text-fg"
            }`}
          >
            {l as string}
          </button>
        ))}
      </div>

      <button className="rounded-md border border-line px-2.5 py-1.5 text-[12px] text-fg-muted hover:text-fg">
        all tags
      </button>
      <button className="rounded-md border border-line px-2.5 py-1.5 text-[12px] text-fg-muted hover:text-fg">
        any assignee
      </button>

      <div className="flex max-w-[280px] flex-1 items-center gap-2 rounded-md border border-line px-3 py-1.5 text-[12px] text-fg-muted">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          placeholder="search ticket id, customer, content…"
          className="flex-1 bg-transparent placeholder-fg-dim outline-none"
        />
      </div>
    </div>
  );
}

function TicketRow({ t, first }: { t: (typeof TICKETS)[number]; first: boolean }) {
  const cls = t.selected ? "bg-surface-2" : "hover:bg-surface-2";
  const prCls: Record<Priority, string> = {
    urgent: "text-red",
    high: "text-amber",
    normal: "text-fg-muted",
    low: "text-fg-dim",
  };
  const stCls: Record<Status, string> = {
    open: "text-cyan",
    "in-progress": "text-fg",
    waiting: "text-amber",
    resolved: "text-green",
  };
  return (
    <div
      className={`grid grid-cols-[90px_1fr_88px_84px_120px_64px] items-center gap-6 px-6 py-4 text-[13px] ${
        first ? "" : "border-t border-line"
      } ${cls}`}
    >
      <span className="font-mono text-[12px] text-fg-dim">{t.id}</span>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {t.unread && <span className="size-1.5 shrink-0 rounded-full bg-cyan" />}
          <span className={`truncate ${t.unread ? "font-medium text-fg" : "text-fg"}`}>
            {t.title}
          </span>
        </div>
        <div className="mt-1 truncate font-mono text-[11px] text-fg-muted">
          <Link to="/v2/customer" className="hover:text-fg">
            {t.customer}
          </Link>
          <span className="mx-2 text-fg-dim">·</span>
          <span>{t.tag}</span>
          <span className="mx-2 text-fg-dim">·</span>
          <span>{t.lastReply}</span>
          <span className="mx-2 text-fg-dim">·</span>
          <span className="uppercase tracking-wider text-fg-dim">{t.source}</span>
        </div>
      </div>
      <span
        className={`font-mono text-[11px] uppercase tracking-wider ${prCls[t.priority]}`}
      >
        {t.priority}
      </span>
      <span className={`font-mono text-[11px] uppercase tracking-wider ${stCls[t.status]}`}>
        {t.status}
      </span>
      <span className="flex items-center gap-2 truncate">
        {t.assignee ? (
          <>
            <img src={AV[t.assignee]} alt={t.assignee} className="!size-5" />
            <span className="truncate text-[12px] text-fg-muted">{t.assignee}</span>
          </>
        ) : (
          <span className="font-mono text-[11px] text-amber">unassigned</span>
        )}
      </span>
      <span className="text-right font-mono text-[11px] text-fg-dim">{t.age}</span>
    </div>
  );
}

/* =========================================================================
   EXPANDED TICKET
   ========================================================================= */

function ExpandedTicket() {
  return (
    <section>
      <div className="mb-6">
        <Eyebrow>Now viewing · TICK-2147</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[24px] font-semibold leading-tight tracking-tight">
              Cannot verify keys after upgrading to v2.0.131
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-fg-muted">
              <span>
                Opened 47m ago by{" "}
                <Link to="/v2/customer" className="text-cyan hover:underline">
                  fireworks-ai
                </Link>
              </span>
              <span className="text-fg-dim">·</span>
              <span>last reply 8m ago</span>
              <span className="text-fg-dim">·</span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-red">
                urgent
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                · in-progress · bug · via intercom
              </span>
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">
              Open in Linear
            </button>
            <Link
              to="/v2/incidents"
              className="rounded-md border border-amber/30 bg-amber/[0.06] px-3 py-2 text-[13px] text-amber hover:bg-amber/15"
            >
              Escalate to incident
            </Link>
            <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas">
              Mark resolved
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_300px]">
        {/* LEFT: thread */}
        <div>
          <Thread />

          <div className="mt-10">
            <Eyebrow>Reply</Eyebrow>
            <div className="mb-3 flex items-center gap-1 text-[13px]">
              {["Reply", "Internal note", "Forward"].map((t, i) => (
                <a
                  key={t}
                  href="#"
                  className={`rounded px-3 py-1.5 ${
                    i === 0
                      ? "bg-surface-2 text-fg"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {t}
                </a>
              ))}
              <span className="ml-auto font-mono text-[11px] text-fg-dim">⌘↵ to send</span>
            </div>
            <Composer />
          </div>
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
    <div className="space-y-8">
      {messages.map((m, i) => (
        <div key={i} className="flex gap-4">
          <img src={m.avatar} alt={m.author} className="!size-8 mt-0.5 shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className={`text-[13px] font-medium ${
                  m.isCustomer ? "text-fg" : "text-cyan"
                }`}
              >
                {m.author}
              </span>
              {!m.isCustomer && (
                <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">
                  support
                </span>
              )}
              <span className="font-mono text-[11px] text-fg-dim">{m.ts}</span>
            </div>
            <div className="mt-2 text-[14px] leading-relaxed text-fg-muted">{m.body}</div>
            {m.attachments && (
              <div className="mt-3 flex flex-wrap gap-2">
                {m.attachments.map((a) => (
                  <span
                    key={a}
                    className="inline-flex items-center gap-1.5 rounded border border-line px-2 py-1 font-mono text-[11px] text-fg-muted"
                  >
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
    <div className="overflow-hidden rounded-md border border-line">
      <div className="flex items-center gap-2 border-b border-line bg-surface px-3 py-2 font-mono text-[11px]">
        <button className="rounded border border-line-strong bg-surface-2 px-2 py-1 text-fg-muted hover:text-fg">
          Template
        </button>
        <button className="rounded border border-line-strong bg-surface-2 px-2 py-1 text-fg-muted hover:text-fg">
          tone: formal
        </button>
        <button className="inline-flex items-center gap-1.5 rounded border border-cyan/30 bg-cyan/[0.04] px-2 py-1 text-cyan hover:bg-cyan/10">
          <span className="grid size-3.5 place-items-center rounded-sm bg-cyan/20 text-[8px] font-bold">
            AI
          </span>
          Suggest reply
        </button>
        <span className="ml-auto text-fg-dim">8 templates · markdown</span>
      </div>
      <textarea
        rows={6}
        className="block w-full resize-none bg-surface px-4 py-3 font-mono text-[13px] text-fg placeholder:text-fg-dim focus:outline-none"
        placeholder="Write a reply… markdown supported. Mention `@chronark` to loop someone in."
        defaultValue={`Glad to hear it, Jordan. Closing this out as resolved once your production roll completes — please reopen if anything regresses.

We're also adding a regression test that pushes a 429 into the verify path so this can't reach production again.`}
      />
      <div className="flex items-center gap-3 border-t border-line bg-surface px-3 py-2 text-[11px]">
        <button className="font-mono text-fg-muted hover:text-fg">attach</button>
        <button className="font-mono text-fg-muted hover:text-fg">link key</button>
        <button className="font-mono text-fg-muted hover:text-fg">link incident</button>
        <span className="ml-auto flex items-center gap-2">
          <span className="font-mono text-fg-muted">send as</span>
          <button className="rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-fg-muted hover:text-fg">
            chronark
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
            Save draft
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-[12px] font-semibold text-canvas">
            Reply ⌘↵
          </button>
        </span>
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="space-y-10">
      <div>
        <Eyebrow>Customer</Eyebrow>
        <div className="flex items-center gap-3">
          <img
            src="https://avatars.githubusercontent.com/u/132394283?v=4"
            alt="fireworks-ai"
            className="!size-9"
          />
          <div className="min-w-0">
            <Link
              to="/v2/customer"
              className="text-[15px] font-medium text-fg hover:text-cyan"
            >
              fireworks-ai
            </Link>
            <div className="font-mono text-[11px] text-fg-muted">
              jordan@fireworks.ai · CTO
            </div>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-4">
          <SbStat lbl="MRR" v="$24k" />
          <SbStat lbl="Since" v="Aug '24" />
          <SbStat lbl="Health" v="A+" tone="green" />
        </div>
        <div className="mt-3 font-mono text-[11px] uppercase tracking-wider text-purple">
          enterprise
        </div>
      </div>

      <div>
        <Eyebrow>Linked context</Eyebrow>
        <div className="space-y-3 text-[13px]">
          <SbLink to="/v2/logs" label="Recent logs" meta="last 4h" />
          <SbLink to="/v2/audit" label="Audit events" meta="last 24h" />
          <SbLink to="/v2/api" label="3 active APIs" meta="47 keys" />
          <SbField label="Affected version" value="2.0.131" tone="amber" />
          <SbField label="Resolved in" value="2.0.132+a2e3" tone="green" />
        </div>
      </div>

      <div>
        <Eyebrow>Actions</Eyebrow>
        <div className="space-y-2 text-[13px]">
          <SidebarBtn>Assign to…</SidebarBtn>
          <SidebarBtn>Change priority — urgent</SidebarBtn>
          <SidebarBtn>Change status — in-progress</SidebarBtn>
          <SidebarBtn>Add tag</SidebarBtn>
          <SidebarBtn>Link Linear ticket</SidebarBtn>
          <SidebarBtn warn>Escalate to engineering</SidebarBtn>
        </div>
      </div>

      <div>
        <Eyebrow>Activity</Eyebrow>
        <div className="space-y-3 text-[12px]">
          {[
            { ts: "47m", txt: "ticket opened via intercom widget" },
            { ts: "44m", txt: "AI triage: routed to chronark · 92% conf" },
            { ts: "32m", txt: "chronark replied" },
            { ts: "21m", txt: "tag added: bug" },
            { ts: "12m", txt: "linked iss_a01 in /app/errors" },
          ].map((a, i) => (
            <div key={i} className="flex items-baseline gap-3">
              <span className="mono-num w-10 shrink-0 text-[11px] text-fg-dim">{a.ts}</span>
              <span className="text-fg-muted">{a.txt}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function SbStat({ lbl, v, tone }: { lbl: string; v: string; tone?: "green" }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div
        className={`mono-num mt-1 text-[15px] font-medium ${
          tone === "green" ? "text-green" : "text-fg"
        }`}
      >
        {v}
      </div>
    </div>
  );
}

function SbLink({ to, label, meta }: { to: string; label: string; meta: string }) {
  return (
    <Link
      to={to}
      className="flex items-center justify-between border-b border-line py-2 hover:text-fg"
    >
      <span className="text-fg-muted hover:text-fg">{label}</span>
      <span className="font-mono text-[11px] text-fg-dim">{meta}</span>
    </Link>
  );
}

function SbField({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "amber" | "green";
}) {
  return (
    <div className="flex items-center justify-between border-b border-line py-2">
      <span className="text-fg-muted">{label}</span>
      <span
        className={`font-mono text-[12px] ${
          tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : "text-fg"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function SidebarBtn({
  children,
  warn,
}: {
  children: React.ReactNode;
  warn?: boolean;
}) {
  return (
    <button
      className={`flex w-full items-center justify-between border-b border-line py-2 text-left ${
        warn ? "text-amber hover:text-amber" : "text-fg-muted hover:text-fg"
      }`}
    >
      {children}
      <span className="font-mono text-[11px] text-fg-dim">›</span>
    </button>
  );
}

/* =========================================================================
   SHARED
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </div>
  );
}
