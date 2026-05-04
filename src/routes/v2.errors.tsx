import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/errors")({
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
    <div className="space-y-12 pb-16">
      <Header />
      <Hero />
      <Stats />
      <FilterBar />
      <ErrorsTable />
      <ExpandedError />
      <IssueTrends />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 text-[11px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Errors</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="max-w-3xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">Errors</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            One new exception is spiking in <span className="text-fg">auth-api</span> after the v2.0.132 deploy. Stable elsewhere.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <a
            href="#"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
          >
            Open in Sentry
          </a>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Search
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO  — single most important insight
   ========================================================================= */

function Hero() {
  const bars = [0, 0, 0, 0, 1, 2, 4, 6, 12, 18, 47, 88, 142, 184, 218, 142, 88];
  const max = Math.max(...bars);
  return (
    <section className="rounded-2xl border border-line bg-surface p-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-red/40 bg-red/[0.06] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-red">
            <span className="size-1.5 rounded-full bg-red" />
            new — spiking
          </div>
          <h2 className="text-[28px] font-semibold leading-[1.1] tracking-tight">
            <span className="text-red">TypeError</span>: Cannot read 'verify' of undefined
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            First seen 12h ago in <span className="font-mono text-fg">auth-api</span>. Affecting{" "}
            <span className="text-fg">12 customers</span> across four regions. Correlates with the v2.0.132 release.
          </p>
          <div className="mt-6 flex flex-wrap items-baseline gap-x-10 gap-y-4">
            <Stat label="Events 24h" value="412" tone="red" />
            <Stat label="Users" value="12" />
            <Stat label="First seen" value="12h" subtle />
          </div>
        </div>
        <div className="lg:w-80">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Frequency · 24h</div>
          <div className="flex h-24 items-end gap-[3px]">
            {bars.map((b, i) => (
              <span
                key={i}
                className="flex-1 rounded-sm bg-red"
                style={{ height: `${Math.max(3, (b / max) * 100)}%`, opacity: 0.8 }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
            <span>16h ago</span>
            <span>now</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, tone, subtle }: { label: string; value: string; tone?: "red" | "amber" | "green" | "cyan"; subtle?: boolean }) {
  const color =
    tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : tone === "cyan" ? "text-cyan" : subtle ? "text-fg-muted" : "text-fg";
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className={`mono-num mt-1 text-[32px] font-semibold leading-none tracking-tighter ${color}`}>{value}</div>
    </div>
  );
}

/* =========================================================================
   STATS  — three workspace-level numbers
   ========================================================================= */

function Stats() {
  return (
    <section>
      <Eyebrow>Workspace · last 24 hours</Eyebrow>
      <div className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        <StatCard label="Unique issues" value="412" hint="6 new vs prev 24h" />
        <StatCard label="Events" value="47.2k" hint="118k over 7 days" />
        <StatCard label="Affected users" value="184" hint="0.4% of MAU" />
      </div>
    </section>
  );
}

function StatCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="bg-surface px-7 py-7">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter">{value}</div>
      <div className="mono-num mt-3 text-[12px] text-fg-muted">{hint}</div>
    </div>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  return (
    <section>
      <Eyebrow>Filters</Eyebrow>
      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px] font-mono text-[11px]">
          {[
            ["unresolved", "412", true],
            ["resolved", "1,284"],
            ["ignored", "47"],
            ["regression", "3", false, "amber"],
          ].map(([l, n, on, tone]) => (
            <button
              key={l as string}
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 ${
                on ? "bg-surface text-fg" : tone === "amber" ? "text-amber hover:text-amber" : "text-fg-muted hover:text-fg"
              }`}
            >
              {l as string}
              <span className="text-fg-dim">{n as string}</span>
            </button>
          ))}
        </div>

        <span className="ml-2 h-5 w-px bg-line" />

        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">env</span>
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px]">
            {[
              ["production", true],
              ["staging", true],
              ["preview", false],
            ].map(([l, on]) => (
              <button
                key={l as string}
                className={`rounded px-2 py-1 text-[11px] ${on ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"}`}
              >
                {l as string}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">range</span>
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px]">
            {["1h", "24h", "7d", "30d"].map((r, i) => (
              <button
                key={r}
                className={`rounded px-2 py-1 text-[11px] font-mono ${i === 1 ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
          all 8 services
        </button>
        <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
          any assignee
        </button>

        <div className="ml-auto flex min-w-[240px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-3 py-1.5 text-[12px] text-fg-muted sm:max-w-[280px] sm:flex-none">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input placeholder="search exception, file, msg…" className="flex-1 bg-transparent placeholder-fg-dim outline-none" />
        </div>
      </div>
    </section>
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
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Issues</Eyebrow>
          <h3 className="mt-2 text-[18px] font-medium leading-tight">Unresolved exceptions</h3>
          <p className="mt-1 text-[13px] text-fg-muted">16 of 412 · sorted by last-seen</p>
        </div>
        <span className="font-mono text-[11px] text-fg-dim">↑↓ navigate · ↵ open</span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_90px_120px_60px] gap-6 border-b border-line bg-surface px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Issue</span>
          <span className="text-right">Events</span>
          <span>Trend · 24h</span>
          <span className="text-right">Assigned</span>
        </div>
        {ERRS.map((e) => (
          <ErrorRow key={e.id} e={e} />
        ))}
      </div>
    </section>
  );
}

function ErrorRow({ e }: { e: (typeof ERRS)[number] }) {
  const cls = e.selected ? "bg-surface-2" : "hover:bg-surface-2";
  const max = Math.max(...e.bars);
  const countColor =
    e.marker === "new" ? "text-red" : e.marker === "spike" ? "text-cyan" : e.marker === "regression" ? "text-amber" : e.count24h >= 1000 ? "text-fg" : "text-fg-muted";
  const barColor =
    e.marker === "new" || e.marker === "spike" ? "bg-red" : e.marker === "regression" ? "bg-amber" : "bg-fg-dim";
  return (
    <div className={`grid grid-cols-[1fr_90px_120px_60px] items-center gap-6 border-t border-line px-6 py-4 ${cls}`}>
      <div className="flex min-w-0 items-start gap-3">
        <LangIcon lang={e.lang} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="truncate text-[14px] text-fg">{e.title}</span>
            {e.marker === "new" && <Tag tone="red">new</Tag>}
            {e.marker === "regression" && <Tag tone="amber">regression</Tag>}
            {e.marker === "spike" && <Tag tone="cyan">spiking</Tag>}
            <LevelTag level={e.level} />
          </div>
          <div className="mt-1.5 truncate font-mono text-[11px] text-fg-muted">
            {e.service} · <span className="text-fg-dim">{e.id}</span> · last {e.lastSeen} · {e.users} users · first {e.firstSeen}
          </div>
        </div>
      </div>
      <span className={`mono-num text-right text-[15px] font-medium ${countColor}`}>{e.countDisplay}</span>
      <div className="flex h-7 items-end gap-[2px]">
        {e.bars.map((b, i) => (
          <span
            key={i}
            className={`flex-1 rounded-sm ${barColor}`}
            style={{ height: `${(b / max) * 100}%`, opacity: 0.7 }}
          />
        ))}
      </div>
      <span className="flex justify-end">
        {e.assignee ? (
          <img src={AV[e.assignee]} alt={e.assignee} className="size-6 rounded-full border border-line" />
        ) : (
          <span className="grid size-6 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[10px] text-fg-dim">—</span>
        )}
      </span>
    </div>
  );
}

function Tag({ tone, children }: { tone: "red" | "amber" | "cyan" | "green"; children: React.ReactNode }) {
  const map = {
    red: "border-red/40 bg-red/[0.06] text-red",
    amber: "border-amber/40 bg-amber/[0.06] text-amber",
    cyan: "border-cyan/40 bg-cyan/[0.06] text-cyan",
    green: "border-green/40 bg-green/[0.06] text-green",
  } as const;
  return (
    <span className={`rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${map[tone]}`}>
      {children}
    </span>
  );
}

function LevelTag({ level }: { level: Lvl }) {
  const color = level === "fatal" ? "text-red" : level === "error" ? "text-amber" : "text-fg-dim";
  return (
    <span className={`font-mono text-[10px] uppercase tracking-wider ${color}`}>{level}</span>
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
    <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border ${x.bg}`}>
      <span className={`font-mono text-[9px] font-bold ${x.fg}`}>{x.lbl}</span>
    </span>
  );
}

/* =========================================================================
   EXPANDED ERROR
   ========================================================================= */

function ExpandedError() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Selected issue</Eyebrow>
          <h3 className="mt-2 text-[18px] font-medium leading-tight">Investigation</h3>
          <p className="mt-1 text-[13px] text-fg-muted">
            <span className="font-mono">iss_a01</span> · auth-api · v2.0.132
          </p>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          <button className="rounded-md border border-green/30 bg-green/[0.06] px-3 py-1.5 text-[12px] font-medium text-green hover:bg-green/15">Resolve</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Ignore</button>
          <button className="rounded-md border border-amber/30 bg-amber/[0.06] px-3 py-1.5 text-[12px] text-amber hover:bg-amber/15">Mark regression</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Assign</button>
          <Link to="/v2/incidents" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Link incident</Link>
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">Open in IDE</button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="border-b border-line px-8 py-7">
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="red">new</Tag>
            <span className="font-mono text-[11px] text-fg-muted">production · iad1 · lhr1 · bom1 · gru1</span>
          </div>
          <h3 className="mt-4 text-[24px] font-semibold leading-tight tracking-tight">
            <span className="text-red">TypeError</span>: Cannot read 'verify' of undefined
          </h3>
          <p className="mt-3 font-mono text-[12px] text-fg-muted">
            in <span className="text-fg">handleVerifyKey</span> at{" "}
            <span className="text-cyan">apps/auth/src/handlers/keys/verify.ts:142:18</span>
          </p>
        </div>

        <div className="grid gap-px bg-line lg:grid-cols-[1.5fr_1fr]">
          {/* LEFT: STACK + BREADCRUMBS */}
          <div className="space-y-10 bg-surface px-8 py-8">
            <div>
              <Eyebrow>Stack trace · 8 frames</Eyebrow>
              <pre className="mt-3 overflow-x-auto rounded-md border border-line bg-surface-2 px-4 py-3 font-mono text-[12px] leading-relaxed">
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
  at `}<span className="text-fg-dim">[scheduler tick]</span>
              </pre>
            </div>

            <div>
              <Eyebrow>Frequency · 7 days</Eyebrow>
              <div className="mt-3 flex h-20 items-end gap-[2px] rounded-md border border-line bg-surface-2 p-3">
                {[0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 4, 6, 12, 18, 47, 88, 142, 184, 218, 142, 88, 47, 18, 12].map((b, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-sm bg-red"
                    style={{ height: `${Math.max(2, (b / 218) * 100)}%`, opacity: 0.7 }}
                  />
                ))}
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
                <span>7d ago</span>
                <span>2d ago · v2.0.132 deploy</span>
                <span>now</span>
              </div>
            </div>

            <div>
              <Eyebrow>Breadcrumbs · last 12 events</Eyebrow>
              <div className="mt-3 overflow-hidden rounded-md border border-line bg-surface-2 font-mono text-[11px]">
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
                  <div
                    key={i}
                    className={`grid grid-cols-[64px_72px_1fr] gap-3 border-t border-line px-3 py-2 first:border-t-0 ${
                      b.kind === "exception" ? "bg-red/[0.06]" : ""
                    }`}
                  >
                    <span
                      className={`text-[10px] uppercase tracking-wider ${
                        b.kind === "exception" ? "text-red" : b.kind === "http" ? "text-cyan" : b.kind === "ui" ? "text-amber" : "text-fg-muted"
                      }`}
                    >
                      {b.kind}
                    </span>
                    <span className="text-fg-dim">{b.ts}</span>
                    <span className={b.kind === "exception" ? "text-red" : "text-fg-muted"}>{b.txt}</span>
                  </div>
                ))}
              </div>
              <a href="#" className="mt-3 block text-[12px] text-cyan hover:underline">
                Open sample event for full context →
              </a>
            </div>
          </div>

          {/* RIGHT: AI + META */}
          <div className="space-y-10 bg-surface px-8 py-8">
            <div className="rounded-xl border border-purple/30 bg-purple/[0.04] p-5">
              <div className="mb-3 flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded bg-purple/[0.15] font-mono text-[10px] font-bold text-purple">AI</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-purple">Suggested fix</span>
                <span className="ml-auto font-mono text-[10px] text-fg-dim">claude · 92% conf</span>
              </div>
              <p className="text-[13px] leading-relaxed text-fg">
                Likely caused by an unguarded access on the response from{" "}
                <code className="font-mono text-[12px] text-cyan">POST /v1/keys.verify</code> when the API returns a{" "}
                <code className="font-mono text-[12px] text-amber">429</code>. Check that the body exists before destructuring.
              </p>
              <pre className="mt-4 overflow-x-auto rounded-md border border-line bg-surface px-3 py-3 font-mono text-[11px] leading-relaxed">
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
              <div className="mt-4 flex items-center gap-3">
                <button className="rounded-md border border-purple/40 bg-purple/[0.08] px-3 py-1.5 text-[11px] font-medium text-purple hover:bg-purple/15">
                  Open PR draft
                </button>
                <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Why this fix? →</a>
              </div>
            </div>

            <div>
              <Eyebrow>Releases &amp; environments</Eyebrow>
              <dl className="mt-3 space-y-3 text-[13px]">
                <KV k="First seen on" v="v2.0.131 · 12h ago" mono />
                <KV k="Latest in" v="v2.0.132" mono />
                <KV k="Environments" v="production · staging" />
                <KV k="Regions" v="iad1 · lhr1 · bom1 · gru1" />
                <KV k="Runtime" v="cloudflare-workerd · v18 compat" />
              </dl>
            </div>

            <div>
              <Eyebrow>Affected users · 8 of 12</Eyebrow>
              <div className="mt-3 space-y-2">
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
                    to="/v2/identity"
                    key={i}
                    className="flex items-center justify-between gap-3 rounded-md border border-line px-3 py-2 hover:border-line-strong hover:bg-surface-2"
                  >
                    <span className="truncate font-mono text-[12px] text-fg">{u.id}</span>
                    <span className="flex shrink-0 items-baseline gap-2 font-mono text-[11px] text-fg-muted">
                      <span className="mono-num text-fg">{u.events}</span>
                      <span className="text-fg-dim">·</span>
                      <span>{u.last}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <Eyebrow>Trace</Eyebrow>
              <dl className="mt-3 space-y-3 text-[13px]">
                <KV k="Event id" v="evt_01HSL01H4f" mono />
                <KV k="Trace id" v="1-67318b22-aa12cd34" mono />
                <KV k="Span id" v="span_3xQv9Lp" mono />
                <KV k="Release" v="2.0.132+a2e3" mono />
                <KV k="Git commit" v="3xQv9Lp" mono />
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
      {children}
    </div>
  );
}

function KV({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3 last:border-b-0 last:pb-0">
      <dt className="text-[12px] text-fg-muted">{k}</dt>
      <dd className={mono ? "font-mono text-[12px] text-fg" : "text-[13px] text-fg"}>{v}</dd>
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
  const chartH = 220;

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
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Trends</Eyebrow>
          <h3 className="mt-2 text-[18px] font-medium leading-tight">Issues by service · 7 days</h3>
          <p className="mt-1 text-[13px] text-fg-muted">Deploy markers overlaid for correlation.</p>
        </div>
        <Link to="/v2/timeline" className="text-[12px] text-fg-muted hover:text-fg">
          Timeline →
        </Link>
      </div>

      <div className="rounded-2xl border border-line bg-surface px-8 py-8">
        <svg viewBox={`0 0 ${chartW} ${chartH + 36}`} className="w-full">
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
          {deploys.map((d, i) => (
            <g key={i}>
              <line x1={d.x} x2={d.x} y1={0} y2={chartH} stroke="var(--color-cyan)" strokeWidth={1} strokeDasharray="3 3" opacity={0.5} />
              <rect x={d.x - 38} y={-2} width={76} height={14} rx={3} fill="var(--color-surface)" stroke="var(--color-cyan)" opacity={0.6} />
              <text x={d.x} y={9} textAnchor="middle" fontSize="9" fill="var(--color-cyan)" className="font-mono">
                {d.label}
              </text>
            </g>
          ))}
          {services.map((s) => (
            <path
              key={s.name}
              d={buildPath(s.points)}
              fill="none"
              stroke={s.color}
              strokeWidth={s.width === 5 ? 2.2 : s.width === 4 ? 1.6 : s.width === 3 ? 1.4 : 1.1}
              strokeLinejoin="round"
              opacity={0.85}
            />
          ))}
          <g>
            {["7d ago", "5d", "3d", "today"].map((l, i) => (
              <text key={l} x={(i / 3) * chartW} y={chartH + 26} fontSize="10" fill="var(--color-fg-dim)" className="font-mono">
                {l}
              </text>
            ))}
          </g>
        </svg>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-fg-muted">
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
