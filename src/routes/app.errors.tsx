import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/errors")({
  component: ErrorsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
};

function ErrorsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <ErrorsTable />
      <ExpandedError />
      <IssueTrends />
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
          <span className="text-fg">Errors</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Errors</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="size-2 rounded-full bg-red" />
          <span className="font-mono">
            <strong className="text-fg mono-num">412</strong>
            <span className="text-fg-dim"> unique errors </span>
            <span className="text-fg-dim">·</span>
            <span className="ml-3 text-cyan mono-num">4</span>
            <span className="text-fg-dim"> spiking</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-fg mono-num">47k</span>
            <span className="text-fg-dim"> events 24h</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <a
          href="#"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          ↗ Open in Sentry
        </a>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          ⌘K Search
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
    { lbl: "Unique issues", v: "412", delta: "↑ 6 vs prev 24h", up: true, spark: "M0,18 L20,17 L40,15 L60,14 L80,12" },
    { lbl: "Events · 24h", v: "47.2k", delta: "118k 7d total", spark: "M0,18 L10,17 L20,15 L30,16 L40,12 L50,11 L60,9 L70,8 L80,5" },
    { lbl: "New today", v: "4", color: "amber" as const, delta: "first-seen < 24h", spark: "M0,18 L20,17 L40,17 L60,12 L80,8" },
    { lbl: "Resolved · 24h", v: "8", color: "green" as const, delta: "MTTR 4h 12m", spark: "M0,16 L20,15 L40,14 L60,12 L80,10" },
    { lbl: "Affected users", v: "184", delta: "0.4% of MAU", spark: "M0,16 L20,15 L40,15 L60,14 L80,13" },
    { lbl: "Spike index", v: "3.2", color: "cyan" as const, delta: "× baseline", spark: "M0,18 L20,16 L40,14 L60,9 L80,3" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
              x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : x.color === "cyan" ? "text-cyan" : "text-fg"
            }`}
          >
            {x.v}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-amber" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "amber"
                  ? "var(--color-amber)"
                  : x.color === "green"
                  ? "var(--color-green)"
                  : x.color === "cyan"
                  ? "var(--color-cyan)"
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
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px] font-mono text-[10px]">
        {[
          ["unresolved", "412", true],
          ["resolved", "1,284"],
          ["ignored", "47"],
          ["regression", "3", false, "amber"],
        ].map(([l, n, on, tone], i) => (
          <button
            key={l as string}
            className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 ${
              on ? "bg-surface text-fg" : tone === "amber" ? "text-amber hover:text-amber" : "text-fg-muted hover:text-fg"
            }`}
          >
            {l as string}
            <span className="text-fg-dim">{n as string}</span>
          </button>
        ))}
      </div>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">service</span>
      <button className="rounded-md border border-line-strong bg-surface-2 px-2 py-0.5 text-[11px] text-fg-muted hover:text-fg">all 8 ▾</button>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">env</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px]">
        {[
          ["production", true],
          ["staging", true],
          ["preview", false],
        ].map(([l, on]) => (
          <button
            key={l as string}
            className={`rounded px-2 py-0.5 text-[11px] ${on ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"}`}
          >
            {l as string}
          </button>
        ))}
      </div>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">range</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px]">
        {["1h", "24h", "7d", "30d"].map((r, i) => (
          <button
            key={r}
            className={`rounded px-2 py-0.5 text-[11px] font-mono ${i === 1 ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"}`}
          >
            {r}
          </button>
        ))}
      </div>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">assigned</span>
      <button className="rounded-md border border-line-strong bg-surface-2 px-2 py-0.5 text-[11px] text-fg-muted hover:text-fg">any ▾</button>

      <div className="flex max-w-[220px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input placeholder="search exception, file, msg…" className="flex-1 bg-transparent placeholder-fg-dim outline-none" />
      </div>
    </div>
  );
}

/* =========================================================================
   ERRORS TABLE
   ========================================================================= */

type Lang = "ts" | "py" | "go" | "rust";
type Lvl = "fatal" | "error" | "warn";
type Marker = "new" | "regression" | "spike" | undefined;

const ERRS: Array<{
  id: string;
  title: string;
  service: string;
  lang: Lang;
  lastSeen: string;
  count24h: number;
  countDisplay: string;
  bars: number[];
  users: number;
  firstSeen: string;
  level: Lvl;
  assignee?: keyof typeof AV;
  status: "unresolved" | "resolved" | "ignored";
  marker?: Marker;
  selected?: boolean;
}> = [
  { id: "iss_a01", title: "TypeError: Cannot read 'verify' of undefined", service: "auth-api", lang: "ts", lastSeen: "4m", count24h: 412, countDisplay: "412", bars: [0, 0, 2, 4, 8, 18, 47, 88, 142, 218], users: 12, firstSeen: "12h ago", level: "error", assignee: "chronark", status: "unresolved", marker: "new", selected: true },
  { id: "iss_a02", title: "ConnectionResetError: postgres pool exhausted", service: "billing-worker", lang: "py", lastSeen: "8m", count24h: 47, countDisplay: "47", bars: [2, 3, 4, 4, 5, 6, 5, 6, 6, 6], users: 1, firstSeen: "47d ago", level: "error", assignee: "perkinsjr", status: "unresolved" },
  { id: "iss_a03", title: "RateLimitedError: stripe API quota exceeded", service: "billing-worker", lang: "py", lastSeen: "32m", count24h: 184, countDisplay: "184", bars: [4, 4, 5, 6, 8, 12, 18, 24, 32, 28], users: 1, firstSeen: "regression · 14d ago", level: "warn", assignee: "perkinsjr", status: "unresolved", marker: "regression" },
  { id: "iss_a04", title: "JWTExpiredError: token expired", service: "auth-api", lang: "ts", lastSeen: "1m", count24h: 8421, countDisplay: "8.4k", bars: [800, 820, 840, 850, 860, 870, 880, 890, 900, 920], users: 2814, firstSeen: "180d ago", level: "warn", status: "unresolved" },
  { id: "iss_a05", title: "DNSResolveError: stripe.com unreachable", service: "webhook-dispatcher", lang: "go", lastSeen: "12m", count24h: 38, countDisplay: "38", bars: [0, 0, 0, 0, 0, 1, 2, 4, 12, 19], users: 1, firstSeen: "47m ago", level: "error", assignee: "imeyer", status: "unresolved", marker: "spike" },
  { id: "iss_a06", title: "fetch failed: ECONNREFUSED redis://...", service: "session-cleanup-worker", lang: "ts", lastSeen: "44m", count24h: 14, countDisplay: "14", bars: [1, 1, 2, 1, 2, 2, 2, 1, 2, 0], users: 0, firstSeen: "9d ago", level: "error", assignee: "flo", status: "unresolved" },
  { id: "iss_a07", title: "TimeoutError: ai gateway provider timeout", service: "ai-inference-worker", lang: "rust", lastSeen: "2m", count24h: 84, countDisplay: "84", bars: [4, 5, 6, 8, 9, 8, 9, 12, 11, 12], users: 18, firstSeen: "21d ago", level: "warn", assignee: "ogzhan", status: "unresolved" },
  { id: "iss_a08", title: "ValidationError: zod schema mismatch on identityRef", service: "auth-api", lang: "ts", lastSeen: "8m", count24h: 412, countDisplay: "412", bars: [40, 41, 42, 41, 42, 41, 41, 41, 41, 40], users: 47, firstSeen: "31d ago", level: "warn", assignee: "chronark", status: "unresolved" },
  { id: "iss_a09", title: "PermissionDenied: no write on key.create", service: "auth-api", lang: "ts", lastSeen: "11m", count24h: 218, countDisplay: "218", bars: [20, 22, 21, 22, 22, 21, 22, 22, 22, 21], users: 18, firstSeen: "84d ago", level: "warn", status: "unresolved" },
  { id: "iss_a10", title: "OutOfMemoryError: Java heap (deploy-builder)", service: "deploy-builder", lang: "go", lastSeen: "1h", count24h: 4, countDisplay: "4", bars: [0, 0, 1, 0, 0, 1, 1, 0, 1, 0], users: 0, firstSeen: "47d ago", level: "fatal", assignee: "imeyer", status: "unresolved" },
  { id: "iss_a11", title: "CertificateExpiredError: *.staging.fireworks-ai.com", service: "gateway", lang: "go", lastSeen: "3h", count24h: 12, countDisplay: "12", bars: [0, 0, 0, 0, 0, 0, 1, 2, 4, 5], users: 1, firstSeen: "8h ago", level: "error", assignee: "perkinsjr", status: "unresolved" },
  { id: "iss_a12", title: "AssertionError: invariant — keyId mismatch on rotation", service: "auth-api", lang: "ts", lastSeen: "47m", count24h: 18, countDisplay: "18", bars: [1, 2, 1, 2, 2, 2, 2, 2, 2, 2], users: 4, firstSeen: "12d ago", level: "fatal", assignee: "chronark", status: "unresolved" },
  { id: "iss_a13", title: "TypeError: undefined is not a function (audit emitter)", service: "audit-bus", lang: "ts", lastSeen: "5h", count24h: 8, countDisplay: "8", bars: [0, 1, 1, 0, 1, 1, 1, 1, 1, 2], users: 0, firstSeen: "44h ago", level: "error", assignee: "ogzhan", status: "unresolved" },
  { id: "iss_a14", title: "PostgresError: 23505 duplicate key on identities_external_id_idx", service: "auth-api", lang: "ts", lastSeen: "12m", count24h: 41, countDisplay: "41", bars: [3, 4, 4, 5, 4, 4, 4, 4, 4, 5], users: 8, firstSeen: "61d ago", level: "warn", assignee: "chronark", status: "unresolved" },
  { id: "iss_a15", title: "WebhookSigningError: invalid signature", service: "webhook-dispatcher", lang: "go", lastSeen: "9m", count24h: 22, countDisplay: "22", bars: [1, 2, 2, 3, 2, 2, 2, 2, 3, 3], users: 4, firstSeen: "6d ago", level: "error", assignee: "imeyer", status: "unresolved" },
  { id: "iss_a16", title: "ZodError: invalid uuid in body.id", service: "ratelimit-svc", lang: "ts", lastSeen: "22m", count24h: 84, countDisplay: "84", bars: [8, 9, 8, 9, 8, 9, 9, 8, 8, 9], users: 12, firstSeen: "44d ago", level: "warn", status: "unresolved" },
];

function ErrorsTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Issues</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">16 of 412 · sorted by last-seen desc</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">↑↓ to navigate · ↵ to open</span>
      </div>
      <div className="grid grid-cols-[24px_24px_1fr_140px_70px_80px_80px_70px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span />
        <span />
        <span>title · service</span>
        <span>last seen</span>
        <span className="text-right">events</span>
        <span>spark · 24h</span>
        <span className="text-right">users</span>
        <span className="text-right">level</span>
        <span className="text-right">assigned</span>
      </div>
      {ERRS.map((e) => (
        <ErrorRow key={e.id} e={e} />
      ))}
    </section>
  );
}

function ErrorRow({ e }: { e: (typeof ERRS)[number] }) {
  const cls = e.selected ? "bg-surface-2 ring-1 ring-fg/20" : e.marker === "spike" ? "ring-1 ring-cyan/20" : "hover:bg-surface-2";
  const max = Math.max(...e.bars);
  return (
    <div className={`grid grid-cols-[24px_24px_1fr_140px_70px_80px_80px_70px_70px] items-center gap-3 border-t border-line px-4 py-2.5 text-[11.5px] ${cls}`}>
      <span>
        <input type="checkbox" className="size-3 rounded border-line-strong" />
      </span>
      <LangIcon lang={e.lang} />
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="truncate text-fg">{e.title}</span>
          {e.marker === "new" && <span className="rounded-full border border-red/40 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red"><span className="mr-1">●</span>new</span>}
          {e.marker === "regression" && <span className="rounded-full border border-amber/40 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">regression</span>}
          {e.marker === "spike" && <span className="rounded-full border border-cyan/40 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">spiking</span>}
        </div>
        <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">
          {e.service} · {e.id} · first seen {e.firstSeen}
        </div>
      </div>
      <span className="font-mono text-[10.5px] text-fg-muted">{e.lastSeen}</span>
      <span
        className={`mono-num text-right text-[12px] font-medium ${
          e.count24h >= 1000 ? "text-fg" : e.marker === "spike" ? "text-cyan" : e.marker === "new" ? "text-red" : "text-fg-muted"
        }`}
      >
        {e.countDisplay}
      </span>
      <div className="flex h-5 items-end gap-[1px]">
        {e.bars.map((b, i) => (
          <span
            key={i}
            className={`flex-1 rounded-sm ${e.marker === "new" || e.marker === "spike" ? "bg-red" : e.marker === "regression" ? "bg-amber" : "bg-fg-dim"}`}
            style={{ height: `${(b / max) * 100}%`, opacity: 0.65 }}
          />
        ))}
      </div>
      <span className="mono-num text-right text-[10.5px] text-fg-muted">{e.users}</span>
      <span
        className={`text-right font-mono text-[10px] uppercase tracking-wider ${
          e.level === "fatal" ? "text-red" : e.level === "error" ? "text-amber" : "text-fg-muted"
        }`}
      >
        {e.level}
      </span>
      <span className="flex justify-end">
        {e.assignee ? (
          <img src={AV[e.assignee]} alt={e.assignee} />
        ) : (
          <span className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[8px] text-fg-dim">—</span>
        )}
      </span>
    </div>
  );
}

function LangIcon({ lang }: { lang: Lang }) {
  const m: Record<Lang, { fg: string; bg: string; lbl: string }> = {
    ts: { fg: "text-blue", bg: "bg-blue/15 border-blue/30", lbl: "TS" },
    py: { fg: "text-amber", bg: "bg-amber/15 border-amber/30", lbl: "PY" },
    go: { fg: "text-cyan", bg: "bg-cyan/15 border-cyan/30", lbl: "GO" },
    rust: { fg: "text-red", bg: "bg-red/15 border-red/30", lbl: "RS" },
  };
  const x = m[lang];
  return (
    <span className={`grid size-5 place-items-center rounded-sm border ${x.bg}`}>
      <span className={`font-mono text-[8px] font-bold ${x.fg}`}>{x.lbl}</span>
    </span>
  );
}

/* =========================================================================
   EXPANDED ERROR
   ========================================================================= */

function ExpandedError() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-red/40 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">●  new</span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">auth-api</span>
            <span className="font-mono text-[10px] text-fg-muted">production · iad1 lhr1 bom1 gru1</span>
            <span className="font-mono text-[10px] text-fg-dim">iss_a01 · v2.0.132</span>
          </div>
          <h3 className="mt-1.5 truncate text-[16px] font-medium">
            <span className="text-red">TypeError</span>: Cannot read 'verify' of undefined
          </h3>
          <div className="mt-1 font-mono text-[10.5px] text-fg-muted">
            in <span className="text-fg">handleVerifyKey</span> at <span className="text-cyan">apps/auth/src/handlers/keys/verify.ts:142:18</span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-green/30 bg-green/[0.06] px-2.5 py-1 text-[11px] font-medium text-green hover:bg-green/15">Resolve</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Ignore</button>
          <button className="rounded-md border border-amber/30 bg-amber/[0.06] px-2.5 py-1 text-[11px] text-amber hover:bg-amber/15">Mark regression</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Assign</button>
          <Link to="/app/incidents" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Link incident</Link>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Open in IDE</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.6fr_1fr]">
        {/* LEFT: STACK + BREADCRUMBS */}
        <div className="bg-surface px-5 py-4">
          <SectionLbl>Stack trace · 8 frames</SectionLbl>
          <pre className="mb-4 overflow-x-auto rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[11px] leading-relaxed">
{`  at `}<span className="text-cyan">handleVerifyKey</span>{` (`}<span className="text-fg">apps/auth/src/handlers/keys/verify.ts:142:18</span>{`)  `}<span className="text-amber">▾ throws here</span>{`
    140 |   const { keyId, hash } = req.body;
    141 |   const adapter = getAdapter(req);
    `}<span className="bg-red/[0.10] text-red">142 |   return adapter.verify(keyId, hash).then(parseResult);</span>{`
    143 |
    144 | }

  at `}<span className="text-fg-muted">parseRequest</span>{`        (apps/auth/src/middleware/parse.ts:84:5)
  at `}<span className="text-fg-muted">handleRoute</span>{`         (apps/auth/src/router.ts:128:14)
  at `}<span className="text-fg-muted">runMiddleware</span>{`       (packages/server/src/runner.ts:42:9)
  at `}<span className="text-fg-muted">httpListener</span>{`        (packages/server/src/listener.ts:18:11)
  at `}<span className="text-fg-muted">FetchEvent.respondWith</span>{` (cloudflare-runtime:1:1)
  at `}<span className="text-fg-dim">[native code]</span>{`
  at `}<span className="text-fg-dim">[scheduler tick]</span>{`
`}
          </pre>

          <SectionLbl>Frequency · 7d</SectionLbl>
          <div className="mb-4 flex h-16 items-end gap-[2px] rounded border border-line bg-surface-2 p-2">
            {[0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 4, 6, 12, 18, 47, 88, 142, 184, 218, 142, 88, 47, 18, 12].map((b, i) => (
              <span
                key={i}
                className="flex-1 rounded-sm bg-red"
                style={{ height: `${Math.max(2, (b / 218) * 100)}%`, opacity: 0.7 }}
              />
            ))}
          </div>
          <div className="mb-4 flex justify-between font-mono text-[10px] text-fg-dim">
            <span>7d ago</span>
            <span>·</span>
            <span>2d ago · v2.0.132 deploy</span>
            <span>·</span>
            <span>now</span>
          </div>

          <SectionLbl>Breadcrumbs · last 12 events</SectionLbl>
          <div className="overflow-hidden rounded border border-line bg-surface-2 font-mono text-[10.5px]">
            {[
              { kind: "ui", ts: "T-12.4s", txt: "click · POST /v1/keys.verify · button#verify-btn" },
              { kind: "http", ts: "T-12.3s", txt: "fetch → POST /v1/keys.verify · 200" },
              { kind: "http", ts: "T-9.8s", txt: "fetch → POST /v1/keys.verify · 200" },
              { kind: "http", ts: "T-7.2s", txt: "fetch → POST /v1/keys.verify · 200" },
              { kind: "log", ts: "T-4.1s", txt: "console.warn · 'rate-limited, backing off'" },
              { kind: "http", ts: "T-3.8s", txt: "fetch → POST /v1/keys.verify · 429 · ratelimited" },
              { kind: "log", ts: "T-3.7s", txt: "console.error · 'no body returned, retrying'" },
              { kind: "http", ts: "T-2.4s", txt: "fetch → POST /v1/keys.verify · 429" },
              { kind: "log", ts: "T-1.9s", txt: "console.warn · 'about to fall back to default adapter'" },
              { kind: "ui", ts: "T-0.9s", txt: "navigation · /app/key" },
              { kind: "log", ts: "T-0.4s", txt: "trace · 'getAdapter() returned undefined for keyId k_3xQv9Lp…'" },
              { kind: "exception", ts: "T+0.0s", txt: "TypeError: Cannot read 'verify' of undefined" },
            ].map((b, i) => (
              <div key={i} className={`grid grid-cols-[60px_70px_1fr] gap-2 border-t border-line px-2.5 py-1 ${b.kind === "exception" ? "bg-red/[0.06]" : ""} first:border-t-0`}>
                <span className={`text-[9px] uppercase tracking-wider ${b.kind === "exception" ? "text-red" : b.kind === "http" ? "text-cyan" : b.kind === "ui" ? "text-amber" : "text-fg-muted"}`}>
                  {b.kind}
                </span>
                <span className="text-fg-dim">{b.ts}</span>
                <span className={b.kind === "exception" ? "text-red" : "text-fg-muted"}>{b.txt}</span>
              </div>
            ))}
          </div>
          <a href="#" className="mt-2 block text-[11px] text-cyan hover:underline">
            Open sample event for full context →
          </a>
        </div>

        {/* RIGHT: META + USERS + AI */}
        <div className="bg-surface px-5 py-4">
          <SectionLbl>Affected releases / environments</SectionLbl>
          <div className="mb-4 space-y-1.5 text-[11.5px]">
            <KV k="first seen on" v="v2.0.131 · 12h ago" mono />
            <KV k="latest in" v="v2.0.132" mono />
            <KV k="environments" v="production · staging" />
            <KV k="regions" v="iad1 · lhr1 · bom1 · gru1" />
            <KV k="runtime" v="cloudflare-workerd · v18 compat" />
          </div>

          <SectionLbl>Affected users · sample 8 of 12</SectionLbl>
          <div className="mb-4 space-y-1.5 text-[11px]">
            {[
              { id: "ident_fireworks-ai", last: "4m ago", events: 218 },
              { id: "ident_papermark", last: "12m ago", events: 84 },
              { id: "ident_dub", last: "21m ago", events: 47 },
              { id: "ident_midday", last: "32m ago", events: 28 },
              { id: "ident_cal.com", last: "44m ago", events: 14 },
              { id: "ident_formbricks", last: "1h ago", events: 12 },
              { id: "ident_mintlify", last: "2h ago", events: 6 },
              { id: "ident_anonymous", last: "3h ago", events: 3 },
            ].map((u, i) => (
              <Link
                to="/app/identity"
                key={i}
                className="flex items-center justify-between gap-2 rounded border border-line bg-surface-2 px-2 py-1 hover:border-line-strong"
              >
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="grid size-4 place-items-center rounded-sm border border-line-strong bg-surface text-[9px] text-fg-dim">id</span>
                  <span className="truncate font-mono text-[10.5px] text-fg">{u.id}</span>
                </div>
                <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] text-fg-muted">
                  <span className="mono-num">{u.events}</span>
                  <span className="text-fg-dim">·</span>
                  <span className="text-fg-dim">{u.last}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mb-3 rounded-md border border-cyan/30 bg-cyan/[0.04] p-3">
            <div className="mb-1.5 flex items-center gap-2">
              <span className="grid size-5 place-items-center rounded bg-cyan/[0.15] text-cyan font-mono text-[10px] font-bold">
                AI
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">suggested fix</span>
              <span className="ml-auto font-mono text-[9px] text-fg-dim">claude · 92% conf</span>
            </div>
            <p className="text-[12px] leading-relaxed text-fg">
              This appears to be caused by an unguarded access on the response from{" "}
              <code className="font-mono text-[11px] text-cyan">POST /v1/keys.verify</code> when the API returns a{" "}
              <code className="font-mono text-[11px] text-amber">429</code> status. Check that the response body exists before destructuring.
            </p>
            <pre className="mt-2 overflow-x-auto rounded border border-line bg-surface px-2.5 py-2 font-mono text-[10.5px]">
{`- const { keyId, hash } = req.body;
+ const body = req.body;
+ if (!body || !body.keyId) {
+   return new Response("invalid body", { status: 400 });
+ }
+ const { keyId, hash } = body;
+ const adapter = getAdapter(req);
+ if (!adapter) {
+   return new Response("no adapter", { status: 503 });
+ }`}
            </pre>
            <div className="mt-2 flex items-center gap-2">
              <button className="rounded border border-cyan/40 bg-cyan/[0.08] px-2 py-1 text-[10px] font-medium text-cyan hover:bg-cyan/15">
                Open PR draft
              </button>
              <a href="#" className="text-[10px] text-fg-muted hover:text-fg">Why this fix? →</a>
            </div>
          </div>

          <SectionLbl>Trace</SectionLbl>
          <div className="space-y-1 text-[11px]">
            <KV k="event id" v="evt_01HSL01H4f" mono />
            <KV k="trace id" v="1-67318b22-aa12cd34" mono />
            <KV k="span id" v="span_3xQv9Lp" mono />
            <KV k="release" v="2.0.132+a2e3" mono />
            <KV k="git commit" v="3xQv9Lp" mono />
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLbl({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
      {children}
    </div>
  );
}

function KV({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-line py-1 last:border-b-0">
      <span className="text-fg-muted">{k}</span>
      <span className={mono ? "font-mono text-[10.5px] text-fg" : "text-fg"}>{v}</span>
    </div>
  );
}

/* =========================================================================
   ISSUE TRENDS
   ========================================================================= */

function IssueTrends() {
  const services = [
    { name: "auth-api", color: "var(--color-blue)", points: [12, 14, 16, 18, 20, 22, 21, 22, 24, 28, 31, 47, 88, 142, 184, 218, 200, 178, 184, 220, 247, 264], width: 5 },
    { name: "billing-worker", color: "var(--color-amber)", points: [4, 4, 6, 5, 6, 8, 7, 8, 8, 9, 10, 12, 14, 15, 14, 15, 17, 18, 22, 24, 28, 32], width: 4 },
    { name: "webhook-dispatcher", color: "var(--color-purple)", points: [2, 2, 2, 1, 2, 2, 2, 1, 1, 2, 3, 4, 8, 12, 38, 32, 18, 12, 8, 6, 7, 8], width: 3 },
    { name: "ai-inference-worker", color: "var(--color-cyan)", points: [4, 5, 6, 5, 6, 4, 5, 6, 4, 5, 6, 8, 9, 12, 11, 12, 11, 12, 14, 16, 18, 20], width: 3 },
    { name: "ratelimit-svc", color: "var(--color-green)", points: [3, 4, 4, 5, 4, 4, 4, 4, 4, 5, 4, 5, 5, 4, 4, 5, 4, 5, 5, 4, 5, 5], width: 2 },
  ];
  const max = 280;
  const chartW = 1000;
  const chartH = 200;

  const buildPath = (pts: number[]) => {
    const step = chartW / (pts.length - 1);
    return pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${i * step} ${chartH - (p / max) * chartH}`)
      .join(" ");
  };

  const deploys = [
    { x: 480, label: "v2.0.131" },
    { x: 720, label: "v2.0.132" },
    { x: 880, label: "v2.0.132+a2e3" },
  ];

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Issue trends · by service · 7 days</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Deploy markers overlaid · correlate with /app/timeline</div>
        </div>
        <Link to="/app/timeline" className="text-[11px] text-fg-muted hover:text-fg">
          Timeline →
        </Link>
      </div>
      <div className="px-5 py-5">
        <svg viewBox={`0 0 ${chartW} ${chartH + 30}`} className="w-full">
          {/* gridlines */}
          {[0.25, 0.5, 0.75, 1].map((g, i) => (
            <line
              key={i}
              x1={0}
              x2={chartW}
              y1={chartH * g}
              y2={chartH * g}
              stroke="var(--color-line)"
              strokeWidth={0.5}
              strokeDasharray="2 4"
            />
          ))}
          {/* deploy markers */}
          {deploys.map((d, i) => (
            <g key={i}>
              <line x1={d.x} x2={d.x} y1={0} y2={chartH} stroke="var(--color-cyan)" strokeWidth={1} strokeDasharray="3 3" opacity={0.5} />
              <rect x={d.x - 36} y={-2} width={72} height={14} rx={3} fill="var(--color-surface)" stroke="var(--color-cyan)" opacity={0.6} />
              <text x={d.x} y={9} textAnchor="middle" fontSize="9" fill="var(--color-cyan)" className="font-mono">
                {d.label}
              </text>
            </g>
          ))}
          {/* lines */}
          {services.map((s) => (
            <path key={s.name} d={buildPath(s.points)} fill="none" stroke={s.color} strokeWidth={s.width === 5 ? 2.2 : s.width === 4 ? 1.6 : s.width === 3 ? 1.4 : 1.1} strokeLinejoin="round" opacity={0.85} />
          ))}
          {/* x labels */}
          <g>
            {["7d ago", "5d", "3d", "today"].map((l, i) => (
              <text key={l} x={(i / 3) * chartW} y={chartH + 22} fontSize="9" fill="var(--color-fg-dim)" className="font-mono">
                {l}
              </text>
            ))}
          </g>
        </svg>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] text-fg-muted">
          {services.map((s) => (
            <span key={s.name} className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-sm" style={{ background: s.color }} />
              {s.name}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5 text-fg-dim">
            <span className="size-2 rounded-sm border border-cyan" />
            deploy
          </span>
        </div>
      </div>
    </section>
  );
}
