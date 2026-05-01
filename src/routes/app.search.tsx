import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/search")({
  component: SearchPage,
});

function SearchPage() {
  return (
    <>
      <SearchBar />
      <Summary />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_1fr_360px]">
        <Filters />
        <Results />
        <DetailPane />
      </div>
      <QuickActionFooter />
    </>
  );
}

/* =========================================================================
   SEARCH BAR
   ========================================================================= */

function SearchBar() {
  return (
    <section className="mb-4">
      <div className="rounded-xl border border-line bg-surface px-4 py-3">
        <div className="flex items-center gap-3">
          <svg
            width="14"
            height="14"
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
          <span className="font-mono text-[11px] text-fg-muted">
            <span className="mono-num text-fg">87</span> results
          </span>
          <span className="font-mono text-[10px] text-fg-dim">·</span>
          <span className="font-mono text-[11px] text-fg-muted">42 ms</span>
          <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
            ⌘S Save
          </button>
        </div>
        <div className="mt-2 flex items-center gap-2 border-t border-line pt-2.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            in
          </span>
          {[
            ["All", 87, true],
            ["Identities", 1, false],
            ["Keys", 6, false],
            ["Logs", 38, false],
            ["Audit", 14, false],
            ["Deploys", 4, false],
            ["Domains", 2, false],
            ["Settings", 22, false],
          ].map(([n, c, on]) => (
            <button
              key={n as string}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-px font-mono text-[10px] ${
                on
                  ? "border-fg bg-fg text-canvas"
                  : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
              }`}
            >
              {n as string}
              <span
                className={`mono-num text-[9px] ${
                  on ? "text-canvas/70" : "text-fg-dim"
                }`}
              >
                {c as number}
              </span>
            </button>
          ))}
          <span className="ml-auto flex items-center gap-2 font-mono text-[10px] text-fg-muted">
            <span className="text-fg-dim">sort</span>
            <button className="rounded border border-line-strong bg-surface-2 px-2 py-px text-fg hover:bg-surface">
              relevance ▾
            </button>
          </span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SUMMARY KPI
   ========================================================================= */

function Summary() {
  const k = [
    { lbl: "Total results", v: "87", delta: "in 42 ms" },
    { lbl: "Distinct types", v: "8", delta: "id, key, log, audit, deploy, domain, webhook, settings" },
    { lbl: "Latest match", v: "now", delta: "verification log · iad1" },
    { lbl: "Top entity", v: "fireworks-ai", delta: "id_2x8Nm9pQ · 78% of matches", small: true },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x) => (
        <div key={x.lbl} className="bg-surface px-4 py-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            {x.lbl}
          </div>
          <div
            className={`mono-num mt-1 ${
              x.small ? "text-[15px]" : "text-[22px]"
            } font-semibold tracking-tighter`}
          >
            {x.v}
          </div>
          <div className="mono-num mt-0.5 text-[10px] text-fg-muted">{x.delta}</div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FILTERS
   ========================================================================= */

function Filters() {
  return (
    <aside className="rounded-xl border border-line bg-surface px-4 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
          Filters
        </h4>
        <button className="text-[10px] text-fg-muted hover:text-fg">clear</button>
      </div>

      <FacetGroup label="Result type">
        {[
          ["identity", 1, true, "purple"],
          ["key", 6, true, "green"],
          ["log", 38, true, "muted"],
          ["audit", 14, true, "amber"],
          ["deploy", 4, true, "muted"],
          ["domain", 2, false, "muted"],
          ["webhook", 1, true, "muted"],
          ["settings", 22, false, "muted"],
        ].map(([n, c, on, t]) => (
          <FacetItem
            key={n as string}
            label={n as string}
            count={c as number}
            on={on as boolean}
            tone={t as "muted" | "purple" | "green" | "amber" | "red"}
          />
        ))}
      </FacetGroup>

      <FacetGroup label="Time range">
        <div className="grid grid-cols-3 gap-1">
          {["1h", "24h", "7d", "30d", "90d", "All"].map((r, i) => (
            <button
              key={r}
              className={`rounded border px-2 py-1 font-mono text-[10px] ${
                i === 5
                  ? "border-fg bg-fg text-canvas"
                  : "border-line-strong bg-surface-2 text-fg-muted hover:bg-surface"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Source">
        {[
          ["workspace", 78, true],
          ["external · GitHub", 6, false],
          ["external · Stripe", 3, false],
        ].map(([n, c, on]) => (
          <FacetItem
            key={n as string}
            label={n as string}
            count={c as number}
            on={on as boolean}
          />
        ))}
      </FacetGroup>

      <FacetGroup label="Tags">
        <div className="flex flex-wrap gap-1">
          {[
            { name: "ai-inference", on: true },
            { name: "enterprise", on: true },
            { name: "fireworks-rev", on: false },
            { name: "high-volume", on: false },
            { name: "us-east", on: false },
          ].map((t) => (
            <button
              key={t.name}
              className={`rounded-full border px-2 py-px font-mono text-[10px] ${
                t.on
                  ? "border-cyan/40 bg-cyan/10 text-cyan"
                  : "border-line-strong bg-surface-2 text-fg-muted hover:bg-surface"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Region">
        <div className="grid grid-cols-2 gap-1">
          {[
            ["iad1", 41, true],
            ["lhr1", 28, true],
            ["bom1", 14, true],
            ["gru1", 4, false],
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

      <FacetGroup label="Did you mean?">
        <div className="space-y-1 text-[11px]">
          {["fireworksai", "firework", '"fireworks ai"'].map((q) => (
            <a
              key={q}
              href="#"
              className="block rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-fg"
            >
              {q}
            </a>
          ))}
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
  tone?: "muted" | "green" | "amber" | "red" | "purple";
}) {
  const dot =
    tone === "green"
      ? "bg-green"
      : tone === "amber"
      ? "bg-amber"
      : tone === "red"
      ? "bg-red"
      : tone === "purple"
      ? "bg-purple"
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

/* =========================================================================
   RESULTS
   ========================================================================= */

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
  details?: string;
  to?: "/app" | "/app/api" | "/app/key" | "/app/identity" | "/app/logs" | "/app/audit" | "/app/deploy" | "/app/webhook";
  selected?: boolean;
};

const HL = ({ children = "fireworks" }: { children?: React.ReactNode }) => (
  <mark className="rounded-[2px] bg-cyan/20 px-0.5 text-cyan">{children}</mark>
);

const RESULTS: Result[] = [
  {
    id: "id_2x8Nm9pQrSt4Vw",
    type: "identity",
    title: (
      <>
        <HL>fireworks</HL>-ai
      </>
    ),
    snippet: (
      <>
        Customer · enterprise · 142 keys · 2.13M req / 24h. Tagged{" "}
        <code className="text-fg">ai-inference</code>{" "}
        <code className="text-fg">enterprise</code>.
      </>
    ),
    context: "Workspace › Identities › fireworks-ai",
    ts: "now",
    details: "id_2x8Nm9pQrSt4Vw",
    to: "/app/identity",
    selected: true,
  },
  {
    id: "k_3xQv9Lp",
    type: "key",
    title: (
      <>
        k_3xQv9Lp7nRk2mFsBd
      </>
    ),
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-32 · iad1</code> · 412k req / 24h.
      </>
    ),
    context: "Workspace › APIs › production-api › Keys",
    ts: "now",
    details: "machine: node-32",
    to: "/app/key",
  },
  {
    id: "k_8nR2Tq",
    type: "key",
    title: <>k_8nR2TqLpJsK9MvBd</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-12 · iad1</code> · 284k req / 24h.
      </>
    ),
    context: "Workspace › APIs › production-api › Keys",
    ts: "1m",
    to: "/app/key",
  },
  {
    id: "k_9wQrKn",
    type: "key",
    title: <>k_9wQrKnLm4NbDsXz</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-09 · lhr1</code> · 184k req / 24h.
      </>
    ),
    context: "Workspace › APIs › production-api › Keys",
    ts: "2m",
    to: "/app/key",
  },
  {
    id: "k_4mKfJa",
    type: "key",
    title: <>k_4mKfJa2pLnV3Nm</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-14 · iad1</code> · 98k req / 24h.
      </>
    ),
    context: "Workspace › APIs › production-api › Keys",
    ts: "5m",
    to: "/app/key",
  },
  {
    id: "k_7zJmRb",
    type: "key",
    title: <>k_7zJmRb6kLmDsB2</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-22 · bom1</code> · 68k req / 24h.
      </>
    ),
    context: "Workspace › APIs › production-api › Keys",
    ts: "12m",
    to: "/app/key",
  },
  {
    id: "k_5xVnPl",
    type: "key",
    title: <>k_5xVnPl9FsLm2Bd</>,
    snippet: (
      <>
        Identity <HL>fireworks</HL>-ai · machine{" "}
        <code className="text-fg">node-17 · lhr1</code> · 42k req / 24h.
      </>
    ),
    context: "Workspace › APIs › production-api › Keys",
    ts: "1h",
    to: "/app/key",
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
    context: "Logs › production-api › last 1m",
    ts: "now",
    to: "/app/logs",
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
    context: "Logs › production-api › last 5m",
    ts: "5m",
    to: "/app/logs",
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
    context: "Audit log › today › 10:42:18",
    ts: "today",
    to: "/app/audit",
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
    context: "Audit log › today › 09:58:22",
    ts: "today",
    to: "/app/audit",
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
    context: "Audit log › today › 08:21:06",
    ts: "today",
    to: "/app/audit",
  },
  {
    id: "wh_1",
    type: "webhook",
    title: <>Webhook subscriptions</>,
    snippet: (
      <>
        3 events subscribed for <HL>fireworks</HL>-ai → slack#alerts: key.created,
        key.revoked, ratelimit.exceeded
      </>
    ),
    context: "Webhooks › fireworks-ai",
    ts: "yest.",
    to: "/app/webhook",
  },
  {
    id: "deploy_1",
    type: "deploy",
    title: (
      <>
        v2.0.131 · prod
      </>
    ),
    snippet: (
      <>
        Env diff includes <code className="text-fg"><HL>FIREWORKS</HL>_API_KEY</code>{" "}
        rotated · 3 vars updated · cdg1 added
      </>
    ),
    context: "Deploys › production › v2.0.131",
    ts: "1d",
    to: "/app/deploy",
  },
  {
    id: "audit_4",
    type: "audit",
    title: <>perkinsjr added tag</>,
    snippet: (
      <>
        Tag <code className="text-fg"><HL>fireworks</HL>-rev</code> → deployment v2.0.131
      </>
    ),
    context: "Audit log › yesterday",
    ts: "1d",
    to: "/app/audit",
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
    context: "Logs › production-api › last 1h",
    ts: "1h",
    to: "/app/logs",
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
    to: "/app/audit",
  },
];

function Results() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>17 of 87 results</span>
        <span>scroll for more</span>
      </div>
      <ul>
        {RESULTS.map((r) => (
          <ResultRow key={r.id} r={r} />
        ))}
      </ul>
    </div>
  );
}

function ResultRow({ r }: { r: Result }) {
  const cls = r.selected ? "bg-surface-2 ring-1 ring-fg/20" : "hover:bg-surface-2";
  return (
    <li className={`border-t border-line first:border-t-0 ${cls}`}>
      <Link
        to={r.to ?? "/app"}
        className="grid grid-cols-[28px_1fr_120px_60px] items-start gap-3 px-4 py-3"
      >
        <span className="pt-0.5">
          <TypeIcon type={r.type} />
        </span>
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <span className={`text-[13px] font-medium ${r.type === "key" ? "font-mono" : ""}`}>
              {r.title}
            </span>
            <TypePill type={r.type} />
          </div>
          <div className="mt-0.5 text-[11px] leading-snug text-fg-muted">{r.snippet}</div>
          <div className="mt-1 truncate font-mono text-[10px] text-fg-dim">
            {r.context}
          </div>
        </div>
        <div className="hidden text-right font-mono text-[10px] text-fg-dim md:block">
          {r.details}
        </div>
        <span className="text-right font-mono text-[10px] text-fg-muted">{r.ts}</span>
      </Link>
    </li>
  );
}

function TypePill({ type }: { type: ResultType }) {
  const map: Record<ResultType, { label: string; cls: string }> = {
    identity: { label: "identity", cls: "border-purple/30 bg-purple/[0.08] text-purple" },
    key: { label: "key", cls: "border-green/30 bg-green/[0.08] text-green" },
    log: { label: "log", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    audit: { label: "audit", cls: "border-amber/30 bg-amber/[0.08] text-amber" },
    deploy: { label: "deploy", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    domain: { label: "domain", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    webhook: { label: "webhook", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    settings: { label: "settings", cls: "border-line-strong bg-surface-2 text-fg-muted" },
  };
  const m = map[type];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${m.cls}`}
    >
      {m.label}
    </span>
  );
}

function TypeIcon({ type }: { type: ResultType }) {
  const tone =
    type === "identity"
      ? "border-purple/30 bg-purple/[0.08] text-purple"
      : type === "key"
      ? "border-green/30 bg-green/[0.08] text-green"
      : type === "audit"
      ? "border-amber/30 bg-amber/[0.08] text-amber"
      : "border-line-strong bg-surface-2 text-fg-muted";
  const c = { width: "11", height: "11", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  let path: React.ReactNode;
  switch (type) {
    case "identity":
      path = (
        <path d="M5.5 8.5A4.5 4.5 0 1 0 5.5 0a4.5 4.5 0 0 0 0 8.5Zm0 .5A5.5 5.5 0 0 1 11 14.5V16H0v-1.5A5.5 5.5 0 0 1 5.5 9Z" />
      );
      break;
    case "key":
      path = (
        <path d="M10.5 0a5.5 5.5 0 0 0-5.39 6.598l-4.844 4.844A1.75 1.75 0 0 0 0 12.336V14.5C0 14.776.224 15 .5 15H4a.75.75 0 0 0 .75-.75V13h1.25a.75.75 0 0 0 .75-.75V11h1.25c.483 0 .926-.196 1.245-.515l1.44-1.44A5.5 5.5 0 1 0 10.5 0Z" />
      );
      break;
    case "log":
      path = <path d="M3 1v14h10V1H3Zm1 1h8v12H4V2Zm1 2h6v1H5V4Zm0 2h6v1H5V6Zm0 2h4v1H5V8Z" />;
      break;
    case "audit":
      path = (
        <path d="M7.467.133a1.748 1.748 0 0 1 1.066 0l5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667Z" />
      );
      break;
    case "deploy":
      path = (
        <path d="M5 .75a.75.75 0 0 1 .75.75v6.69l3.22-3.22a.75.75 0 0 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.22 3.22V1.5A.75.75 0 0 1 5 .75ZM2 12a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 2 12Z" />
      );
      break;
    case "domain":
      path = (
        <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm6.5 8a6.5 6.5 0 0 0-1.42-4.05A12.6 12.6 0 0 1 11 7H1.55a6.5 6.5 0 0 0 12.95 1Z" />
      );
      break;
    case "webhook":
      path = (
        <path d="M8.5 9.5a3 3 0 1 1-3-3v1.5a1.5 1.5 0 1 0 1.5 1.5h1.5Zm5 0a3 3 0 1 1-3-3v1.5a1.5 1.5 0 1 0 1.5 1.5h1.5Z" />
      );
      break;
    case "settings":
      path = (
        <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492ZM5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0Z" />
      );
      break;
  }
  return (
    <span className={`grid size-7 place-items-center rounded-md border ${tone}`}>
      <svg {...c}>{path}</svg>
    </span>
  );
}

/* =========================================================================
   DETAIL PANE
   ========================================================================= */

function DetailPane() {
  return (
    <aside className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="size-1.5 rounded-full bg-purple" />
          <span className="text-fg">identity</span>
          <span className="text-fg-dim">· top match</span>
        </div>
        <button className="text-fg-muted hover:text-fg">×</button>
      </div>

      <div className="px-4 py-4">
        <div className="flex items-start gap-3">
          <span className="size-12 shrink-0 rounded-md bg-gradient-to-br from-amber to-red" />
          <div className="min-w-0">
            <h3 className="text-[16px] font-semibold leading-tight tracking-tight">
              <HL>fireworks</HL>-ai
            </h3>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">
              id_2x8Nm9pQrSt4Vw
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              <span className="rounded-full border border-amber/30 bg-amber/[0.06] px-2 py-px font-mono text-[10px] text-amber">
                enterprise
              </span>
              <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted">
                ai-inference
              </span>
              <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted">
                high-volume
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line">
          {[
            ["keys", "142"],
            ["req · 24h", "2.13M"],
            ["spend · 30d", "$483"],
          ].map(([l, v]) => (
            <div key={l} className="bg-surface px-3 py-2.5">
              <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">{l}</div>
              <div className="mono-num mt-0.5 text-[15px] font-semibold tracking-tight">{v}</div>
            </div>
          ))}
        </div>

        <SectionTitle className="mt-4">Why this matched</SectionTitle>
        <ul className="space-y-1 text-[11px]">
          {[
            { what: "name", on: true, snippet: <><HL>fireworks</HL>-ai</> },
            { what: "id (alias)", on: false, snippet: <>id_2x8Nm9pQrSt4Vw</> },
            { what: "tag", on: true, snippet: <><HL>fireworks</HL>-rev</> },
            { what: "linked keys (6)", on: true, snippet: <>… owns 142, 6 named</> },
            { what: "metadata.org", on: false, snippet: <>Fireworks.ai Inc.</> },
          ].map((m, i) => (
            <li
              key={i}
              className="flex items-center gap-2 rounded border border-line bg-surface-2 px-2 py-1 text-[11px]"
            >
              <span
                className={`grid size-3 place-items-center rounded-sm ${
                  m.on ? "bg-cyan/20 text-cyan" : "bg-surface text-fg-dim"
                }`}
              >
                {m.on ? "✓" : "·"}
              </span>
              <span className="text-fg-muted">{m.what}</span>
              <span className="ml-auto truncate font-mono text-[10px] text-fg">
                {m.snippet}
              </span>
            </li>
          ))}
        </ul>

        <SectionTitle className="mt-4">Profile preview</SectionTitle>
        <ul className="space-y-1 text-[11px]">
          <KV k="customer" v="Fireworks.ai Inc." />
          <KV k="plan" v="Enterprise · 3M req/mo" />
          <KV k="joined" v="Jan 14, 2026" />
          <KV k="primary contact" v="ops@fireworks.ai" />
          <KV k="MTD spend" v="$483.21" mono />
          <KV k="quota used" v="78% · 2.34M / 3M" />
        </ul>

        <SectionTitle className="mt-4">Linked items in this search</SectionTitle>
        <ul className="space-y-px overflow-hidden rounded border border-line bg-surface-2">
          {[
            { kind: "key", txt: "k_3xQv9Lp7nRk2mFsBd", ts: "now" },
            { kind: "key", txt: "k_8nR2TqLpJsK9MvBd", ts: "1m" },
            { kind: "log", txt: "verifyKey 200 · iad1", ts: "now" },
            { kind: "audit", txt: "chronark created key", ts: "today" },
            { kind: "audit", txt: "perkinsjr changed plan", ts: "today" },
          ].map((x, i) => (
            <div
              key={i}
              className="flex items-center gap-2 border-b border-line px-2.5 py-1.5 text-[11px] last:border-b-0"
            >
              <span
                className={`size-1 rounded-full ${
                  x.kind === "audit"
                    ? "bg-amber"
                    : x.kind === "key"
                    ? "bg-green"
                    : "bg-fg-muted"
                }`}
              />
              <span className="font-mono text-[10px] text-fg-dim w-12">{x.kind}</span>
              <span className="truncate text-fg">{x.txt}</span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">{x.ts}</span>
            </div>
          ))}
        </ul>

        <div className="mt-4 flex gap-2 border-t border-line pt-3">
          <Link
            to="/app/identity"
            className="flex-1 rounded-md border border-fg bg-fg px-2.5 py-1.5 text-center text-[11px] font-semibold text-canvas hover:bg-fg/90"
          >
            Open identity
          </Link>
          <button className="flex-1 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] text-fg-muted hover:text-fg">
            Issue key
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
    <div className={`mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted ${className}`}>
      {children}
    </div>
  );
}

function KV({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <li className="flex items-baseline justify-between border-b border-line py-1.5 last:border-b-0">
      <span className="text-fg-muted">{k}</span>
      <span className={mono ? "font-mono text-fg" : "text-fg"}>{v}</span>
    </li>
  );
}

/* =========================================================================
   QUICK ACTION FOOTER
   ========================================================================= */

function QuickActionFooter() {
  return (
    <section className="mt-4 rounded-xl border border-line bg-surface px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          quick actions
        </span>
        <Link
          to="/app/identity"
          className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90"
        >
          Open identity →
        </Link>
        <Link
          to="/app/key"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2"
        >
          + Issue new key for fireworks-ai
        </Link>
        <Link
          to="/app/webhook"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2"
        >
          Notify on changes →
        </Link>
        <Link
          to="/app/audit"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2"
        >
          See full audit
        </Link>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">
          ⌘ + click to open in new tab
        </span>
      </div>
    </section>
  );
}
