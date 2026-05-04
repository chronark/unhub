import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/search")({
  component: SearchPage,
});

function SearchPage() {
  return (
    <div className="mx-auto max-w-[1200px] space-y-12 px-2 py-6">
      <Header />
      <Hero />
      <Sections />
    </div>
  );
}

/* =========================================================================
   HEADER  — large, confident
   ========================================================================= */

function Header() {
  return (
    <header className="space-y-3">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
        <span>Workspace search</span>
      </div>
      <h1 className="text-[32px] font-semibold leading-tight tracking-tight text-fg">
        Results for <span className="text-cyan">“fireworks”</span>
      </h1>
      <p className="max-w-2xl text-[16px] leading-relaxed text-fg-muted">
        87 matches across identities, keys, logs, audit events, deploys and webhooks — returned
        in 42 ms.
      </p>

      <div className="mt-6 flex items-center gap-3 rounded-lg border border-line bg-surface px-4 py-3">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="shrink-0 text-fg-dim"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          defaultValue="fireworks"
          className="flex-1 bg-transparent font-mono text-[14px] text-fg placeholder:text-fg-dim focus:outline-none"
        />
        <kbd className="rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[11px] text-fg-muted">
          ⌘ S
        </kbd>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO  — single most important insight: top match
   ========================================================================= */

function Hero() {
  return (
    <section className="space-y-4">
      <Eyebrow>Top match</Eyebrow>

      <div className="rounded-2xl border border-line bg-surface p-8">
        <div className="flex flex-wrap items-start gap-8">
          <span className="size-16 shrink-0 rounded-xl bg-gradient-to-br from-amber to-red" />

          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-purple/30 bg-purple/[0.08] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-purple">
                identity
              </span>
              <span className="rounded-full border border-amber/30 bg-amber/[0.08] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
                enterprise
              </span>
              <span className="font-mono text-[11px] text-fg-dim">id_2x8Nm9pQrSt4Vw</span>
            </div>

            <h2 className="text-[36px] font-semibold leading-none tracking-tight text-fg">
              <span className="rounded-[3px] bg-cyan/20 px-1 text-cyan">fireworks</span>
              <span className="text-fg">-ai</span>
            </h2>

            <p className="max-w-xl text-[14px] leading-relaxed text-fg-muted">
              Fireworks.ai Inc. — enterprise customer responsible for{" "}
              <span className="text-fg">78%</span> of all matches in this search.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/v2/identity"
              className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90"
            >
              Open identity
            </Link>
            <Link
              to="/v2/key"
              className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium text-fg hover:bg-surface-2"
            >
              Issue key
            </Link>
          </div>
        </div>

        {/* Big stats — only 3 */}
        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          {[
            { lbl: "Linked keys", v: "142", sub: "6 named in results" },
            { lbl: "Requests · 24h", v: "2.13M", sub: "across 4 regions" },
            { lbl: "Quota used", v: "78%", sub: "2.34M / 3M" },
          ].map((x) => (
            <div key={x.lbl} className="bg-surface px-6 py-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                {x.lbl}
              </div>
              <div className="mono-num mt-2 text-[32px] font-semibold leading-none tracking-tight text-fg">
                {x.v}
              </div>
              <div className="mono-num mt-2 text-[12px] text-fg-dim">{x.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SECTIONS — Breakdown, Results, Refinements
   ========================================================================= */

function Sections() {
  return (
    <>
      <Breakdown />
      <ResultsSection />
      <Refinements />
      <QuickActions />
    </>
  );
}

/* ---------- Breakdown by type (replaces 8-pill strip) ---------- */

function Breakdown() {
  const types: Array<{
    name: string;
    count: number;
    tone: "purple" | "green" | "muted" | "amber";
  }> = [
    { name: "Logs", count: 38, tone: "muted" },
    { name: "Settings", count: 22, tone: "muted" },
    { name: "Audit events", count: 14, tone: "amber" },
    { name: "Keys", count: 6, tone: "green" },
    { name: "Deploys", count: 4, tone: "muted" },
    { name: "Domains", count: 2, tone: "muted" },
    { name: "Identities", count: 1, tone: "purple" },
    { name: "Webhooks", count: 1, tone: "muted" },
  ];
  const total = 87;
  return (
    <section className="space-y-4">
      <Eyebrow>Match breakdown</Eyebrow>

      <div className="rounded-2xl border border-line bg-surface px-6 py-6">
        <div className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
          {types.map((t) => {
            const pct = (t.count / total) * 100;
            const bar =
              t.tone === "purple"
                ? "bg-purple"
                : t.tone === "green"
                ? "bg-green"
                : t.tone === "amber"
                ? "bg-amber"
                : "bg-fg-dim";
            return (
              <div key={t.name} className="space-y-1.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-[14px] text-fg">{t.name}</span>
                  <span className="mono-num text-[14px] text-fg-muted">
                    {t.count.toLocaleString()}
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-surface-2">
                  <div className={`h-full ${bar}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Results table ---------- */

type ResultType =
  | "identity"
  | "key"
  | "log"
  | "audit"
  | "deploy"
  | "domain"
  | "webhook"
  | "settings";

type Result = {
  id: string;
  type: ResultType;
  title: React.ReactNode;
  snippet: React.ReactNode;
  context: string;
  ts: string;
  to?:
    | "/v2"
    | "/v2/api"
    | "/v2/key"
    | "/v2/identity"
    | "/v2/logs"
    | "/v2/audit"
    | "/v2/deploy"
    | "/v2/webhook";
};

const HL = ({ children = "fireworks" }: { children?: React.ReactNode }) => (
  <mark className="rounded-[2px] bg-cyan/20 px-0.5 text-cyan">{children}</mark>
);

const RESULTS: Result[] = [
  {
    id: "k_3xQv9Lp",
    type: "key",
    title: <>k_3xQv9Lp7nRk2mFsBd</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-32 · iad1</code> · 412k req / 24h
      </>
    ),
    context: "production-api › Keys",
    ts: "now",
    to: "/v2/key",
  },
  {
    id: "k_8nR2Tq",
    type: "key",
    title: <>k_8nR2TqLpJsK9MvBd</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-12 · iad1</code> · 284k req / 24h
      </>
    ),
    context: "production-api › Keys",
    ts: "1m",
    to: "/v2/key",
  },
  {
    id: "k_9wQrKn",
    type: "key",
    title: <>k_9wQrKnLm4NbDsXz</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-09 · lhr1</code> · 184k req / 24h
      </>
    ),
    context: "production-api › Keys",
    ts: "2m",
    to: "/v2/key",
  },
  {
    id: "k_4mKfJa",
    type: "key",
    title: <>k_4mKfJa2pLnV3Nm</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-14 · iad1</code> · 98k req / 24h
      </>
    ),
    context: "production-api › Keys",
    ts: "5m",
    to: "/v2/key",
  },
  {
    id: "k_7zJmRb",
    type: "key",
    title: <>k_7zJmRb6kLmDsB2</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-22 · bom1</code> · 68k req / 24h
      </>
    ),
    context: "production-api › Keys",
    ts: "12m",
    to: "/v2/key",
  },
  {
    id: "k_5xVnPl",
    type: "key",
    title: <>k_5xVnPl9FsLm2Bd</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-17 · lhr1</code> · 42k req / 24h
      </>
    ),
    context: "production-api › Keys",
    ts: "1h",
    to: "/v2/key",
  },
  {
    id: "log_1",
    type: "log",
    title: (
      <>
        verifyKey <span className="text-green">200</span>
      </>
    ),
    snippet: (
      <>
        identity=<HL>fireworks</HL>-ai · key=k_3xQv9Lp · 8ms · iad1 · valid
      </>
    ),
    context: "Logs › production-api · last 1m",
    ts: "now",
    to: "/v2/logs",
  },
  {
    id: "log_2",
    type: "log",
    title: (
      <>
        verifyKey <span className="text-amber">429</span>
      </>
    ),
    snippet: (
      <>
        identity=<HL>fireworks</HL>-ai · key=k_4mKfJa · 7ms · iad1 · ratelimited
      </>
    ),
    context: "Logs › production-api · last 5m",
    ts: "5m",
    to: "/v2/logs",
  },
  {
    id: "audit_1",
    type: "audit",
    title: <>chronark created key</>,
    snippet: (
      <>
        For identity <HL>fireworks</HL>-ai · k_3xQv9Lp7nRk2mFsBd · ratelimit 5k/min
      </>
    ),
    context: "Audit log › today · 10:42:18",
    ts: "today",
    to: "/v2/audit",
  },
  {
    id: "audit_2",
    type: "audit",
    title: <>perkinsjr changed plan</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · <span className="text-fg">starter</span> →{" "}
        <span className="text-fg">enterprise</span> · quota 100k → 3M
      </>
    ),
    context: "Audit log › today · 09:58:22",
    ts: "today",
    to: "/v2/audit",
  },
  {
    id: "audit_3",
    type: "audit",
    title: <>chronark raised ratelimit</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · 1k/min → 5k/min
      </>
    ),
    context: "Audit log › today · 08:21:06",
    ts: "today",
    to: "/v2/audit",
  },
  {
    id: "wh_1",
    type: "webhook",
    title: <>Webhook subscriptions</>,
    snippet: (
      <>
        3 events for <HL>fireworks</HL>-ai → slack#alerts: key.created, key.revoked,
        ratelimit.exceeded
      </>
    ),
    context: "Webhooks › fireworks-ai",
    ts: "yest.",
    to: "/v2/webhook",
  },
  {
    id: "deploy_1",
    type: "deploy",
    title: <>v2.0.131 · prod</>,
    snippet: (
      <>
        Env diff includes{" "}
        <code className="text-fg">
          <HL>FIREWORKS</HL>_API_KEY
        </code>{" "}
        rotated · 3 vars updated · cdg1 added
      </>
    ),
    context: "Deploys › production › v2.0.131",
    ts: "1d",
    to: "/v2/deploy",
  },
  {
    id: "audit_4",
    type: "audit",
    title: <>perkinsjr added tag</>,
    snippet: (
      <>
        Tag{" "}
        <code className="text-fg">
          <HL>fireworks</HL>-rev
        </code>{" "}
        → deployment v2.0.131
      </>
    ),
    context: "Audit log › yesterday",
    ts: "1d",
    to: "/v2/audit",
  },
  {
    id: "log_3",
    type: "log",
    title: (
      <>
        verifyKey <span className="text-green">200</span>
      </>
    ),
    snippet: (
      <>
        identity=<HL>fireworks</HL>-ai · key=k_5xVnPl · 11ms · lhr1 · valid
      </>
    ),
    context: "Logs › production-api · last 1h",
    ts: "1h",
    to: "/v2/logs",
  },
  {
    id: "audit_5",
    type: "audit",
    title: <>system detected leak</>,
    snippet: (
      <>
        Possible leak of key referencing <HL>fireworks</HL>-ai in github gist
      </>
    ),
    context: "Audit log · 9 days ago",
    ts: "9d",
    to: "/v2/audit",
  },
];

function ResultsSection() {
  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between">
        <Eyebrow>Other matches</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">
          showing 16 of <span className="mono-num text-fg">86</span>
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <ul>
          {RESULTS.map((r) => (
            <ResultRow key={r.id} r={r} />
          ))}
        </ul>
        <div className="border-t border-line bg-surface px-6 py-4 text-center">
          <button className="font-mono text-[12px] text-fg-muted hover:text-fg">
            Load more results →
          </button>
        </div>
      </div>
    </section>
  );
}

function ResultRow({ r }: { r: Result }) {
  return (
    <li className="border-b border-line last:border-b-0 hover:bg-surface-2">
      <Link
        to={r.to ?? "/v2"}
        className="grid grid-cols-[auto_1fr_auto] items-start gap-5 px-6 py-5"
      >
        <TypePill type={r.type} />
        <div className="min-w-0 space-y-1">
          <div
            className={`text-[15px] leading-snug text-fg ${
              r.type === "key" ? "font-mono" : "font-medium"
            }`}
          >
            {r.title}
          </div>
          <div className="text-[13px] leading-relaxed text-fg-muted">{r.snippet}</div>
          <div className="font-mono text-[11px] text-fg-dim">{r.context}</div>
        </div>
        <span className="shrink-0 pt-0.5 font-mono text-[11px] text-fg-dim">{r.ts}</span>
      </Link>
    </li>
  );
}

function TypePill({ type }: { type: ResultType }) {
  const map: Record<ResultType, string> = {
    identity: "border-purple/30 bg-purple/[0.08] text-purple",
    key: "border-green/30 bg-green/[0.08] text-green",
    log: "border-line-strong bg-surface-2 text-fg-muted",
    audit: "border-amber/30 bg-amber/[0.08] text-amber",
    deploy: "border-line-strong bg-surface-2 text-fg-muted",
    domain: "border-line-strong bg-surface-2 text-fg-muted",
    webhook: "border-line-strong bg-surface-2 text-fg-muted",
    settings: "border-line-strong bg-surface-2 text-fg-muted",
  };
  return (
    <span
      className={`inline-flex w-[68px] justify-center rounded-full border px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${map[type]}`}
    >
      {type}
    </span>
  );
}

/* ---------- Refinements (filters + suggestions) ---------- */

function Refinements() {
  return (
    <section className="space-y-4">
      <Eyebrow>Refine</Eyebrow>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        <RefineBlock title="Time">
          <div className="flex flex-wrap gap-1.5">
            {["1h", "24h", "7d", "30d", "90d", "All"].map((r, i) => (
              <button
                key={r}
                className={`rounded-md border px-3 py-1.5 font-mono text-[12px] ${
                  i === 5
                    ? "border-fg bg-fg text-canvas"
                    : "border-line-strong bg-surface-2 text-fg-muted hover:bg-surface"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </RefineBlock>

        <RefineBlock title="Region">
          <ul className="space-y-2.5">
            {[
              ["iad1", 41],
              ["lhr1", 28],
              ["bom1", 14],
              ["gru1", 4],
            ].map(([r, c]) => (
              <li key={r as string} className="flex items-baseline justify-between">
                <span className="font-mono text-[13px] text-fg">{r as string}</span>
                <span className="mono-num text-[13px] text-fg-muted">{c as number}</span>
              </li>
            ))}
          </ul>
        </RefineBlock>

        <RefineBlock title="Did you mean?">
          <div className="flex flex-wrap gap-1.5">
            {["fireworksai", "firework", '"fireworks ai"'].map((q) => (
              <a
                key={q}
                href="#"
                className="rounded-md border border-line-strong bg-surface-2 px-3 py-1.5 font-mono text-[12px] text-fg-muted hover:bg-surface hover:text-fg"
              >
                {q}
              </a>
            ))}
          </div>
        </RefineBlock>

        <RefineBlock title="Tags">
          <div className="flex flex-wrap gap-1.5">
            {[
              { name: "ai-inference", on: true },
              { name: "enterprise", on: true },
              { name: "fireworks-rev", on: false },
              { name: "high-volume", on: false },
              { name: "us-east", on: false },
            ].map((t) => (
              <button
                key={t.name}
                className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${
                  t.on
                    ? "border-cyan/40 bg-cyan/10 text-cyan"
                    : "border-line-strong bg-surface-2 text-fg-muted hover:bg-surface"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </RefineBlock>

        <RefineBlock title="Source">
          <ul className="space-y-2.5">
            {[
              ["workspace", 78],
              ["external · GitHub", 6],
              ["external · Stripe", 3],
            ].map(([n, c]) => (
              <li key={n as string} className="flex items-baseline justify-between">
                <span className="text-[13px] text-fg">{n as string}</span>
                <span className="mono-num text-[13px] text-fg-muted">{c as number}</span>
              </li>
            ))}
          </ul>
        </RefineBlock>

        <RefineBlock title="Why this matched">
          <ul className="space-y-2 text-[12px]">
            {[
              { what: "name", on: true, snippet: "fireworks-ai" },
              { what: "tag", on: true, snippet: "fireworks-rev" },
              { what: "linked keys (6)", on: true, snippet: "owns 142, 6 named" },
              { what: "id alias", on: false, snippet: "id_2x8Nm9pQrSt4Vw" },
              { what: "metadata.org", on: false, snippet: "Fireworks.ai Inc." },
            ].map((m, i) => (
              <li key={i} className="flex items-center justify-between gap-3">
                <span
                  className={`flex items-center gap-2 ${
                    m.on ? "text-fg" : "text-fg-dim"
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full ${
                      m.on ? "bg-cyan" : "bg-fg-dim"
                    }`}
                  />
                  {m.what}
                </span>
                <span className="truncate font-mono text-[11px] text-fg-dim">
                  {m.snippet}
                </span>
              </li>
            ))}
          </ul>
        </RefineBlock>
      </div>
    </section>
  );
}

function RefineBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-surface px-6 py-5">
      <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
        {title}
      </div>
      {children}
    </div>
  );
}

/* ---------- Quick actions ---------- */

function QuickActions() {
  return (
    <section className="space-y-4">
      <Eyebrow>Next steps</Eyebrow>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface px-6 py-5">
        <Link
          to="/v2/identity"
          className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90"
        >
          Open identity
        </Link>
        <Link
          to="/v2/key"
          className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium text-fg hover:bg-surface-2"
        >
          Issue new key for fireworks-ai
        </Link>
        <Link
          to="/v2/webhook"
          className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium text-fg hover:bg-surface-2"
        >
          Notify on changes
        </Link>
        <Link
          to="/v2/audit"
          className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium text-fg hover:bg-surface-2"
        >
          See full audit
        </Link>

        <span className="ml-auto font-mono text-[11px] text-fg-dim">
          ⌘ + click to open in new tab
        </span>
      </div>
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </div>
  );
}
