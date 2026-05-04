import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/previews")({
  component: PreviewsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function PreviewsPage() {
  return (
    <div className="space-y-16 pb-20">
      <Header />
      <Hero />
      <FeaturedPreview />
      <ActiveSection />
      <CleanupSection />
      <CostSection />
      <DomainSection />
    </div>
  );
}

/* =========================================================================
   EYEBROW
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-2">
      <div className="mb-6 flex items-center gap-2 text-[13px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Preview deployments</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">
            Preview deployments
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Every pull request gets its own live URL. Reviewers click, comment, and ship.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium hover:bg-surface-2">
            Configure auto-pause
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Manual preview
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — primary insight
   ========================================================================= */

function Hero() {
  return (
    <section>
      <Eyebrow>At a glance</Eyebrow>
      <div className="mt-5 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <div className="flex items-baseline gap-3">
            <span className="mono-num text-[72px] font-semibold leading-none tracking-tighter text-cyan">
              47
            </span>
            <span className="text-[18px] text-fg-muted">previews live right now</span>
          </div>
          <p className="mt-5 max-w-md text-[14px] leading-relaxed text-fg-muted">
            29 are actively serving traffic, 8 are sleeping, 2 are still building, and 1 failed to
            deploy. Median lifetime is four days.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-10 gap-y-8 self-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
              Stale
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="mono-num text-[32px] font-semibold tracking-tight text-amber">
                14
              </span>
              <span className="text-[13px] text-fg-muted">auto-clean Mon</span>
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
              Cost MTD
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="mono-num text-[32px] font-semibold tracking-tight text-fg">
                $24
              </span>
              <span className="text-[13px] text-fg-muted">$0.51 / preview</span>
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
              Created · 7d
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="mono-num text-[32px] font-semibold tracking-tight text-fg">
                112
              </span>
              <span className="text-[13px] text-fg-muted">87 auto · 25 manual</span>
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
              Avg lifecycle
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="mono-num text-[32px] font-semibold tracking-tight text-fg">
                8d
              </span>
              <span className="text-[13px] text-fg-muted">max 41d</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   FEATURED PREVIEW — auth-api-pr-5804
   ========================================================================= */

function FeaturedPreview() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <Eyebrow>Featured · live now</Eyebrow>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">
            auth-api · 3DS challenge flow
          </h2>
          <p className="mt-1.5 text-[14px] text-fg-muted">
            Four reviewers viewing right now. PR #5804 by perkinsjr, opened 14 minutes ago.
          </p>
        </div>
        <div className="hidden gap-2 md:flex">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
            Open
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
            Share
          </button>
          <Link
            to="/v2/deploys"
            className="rounded-md border border-cyan/40 bg-cyan/[0.08] px-3 py-1.5 text-[12px] font-semibold text-cyan hover:bg-cyan/15"
          >
            Promote to staging
          </Link>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {/* Screenshot hero */}
        <div className="relative h-72 border-b border-line bg-gradient-to-br from-cyan/8 via-surface-2 to-purple/8">
          <div className="absolute inset-0 [background:radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:18px_18px]" />
          <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-md border border-line bg-surface/85 px-3 py-1.5 font-mono text-[11px] text-fg-muted backdrop-blur">
            <span className="size-1.5 rounded-full bg-red/60" />
            <span className="size-1.5 rounded-full bg-amber/60" />
            <span className="size-1.5 rounded-full bg-green/60" />
            <span className="ml-2 text-fg">auth-api-pr-5804-fwks.unkey.app</span>
          </div>
          <div className="absolute right-6 top-6 inline-flex items-center gap-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
              live preview
            </span>
          </div>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="font-mono text-[52px] font-semibold tracking-tighter text-fg/85">
              3DS challenge
            </div>
            <div className="mt-2 font-mono text-[12px] text-fg-muted">/auth/challenge · POST</div>
          </div>
          <div className="absolute bottom-4 left-6 font-mono text-[10px] text-fg-dim">
            screenshot · 1280×800 · captured 14m ago
          </div>
        </div>

        {/* Body grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="space-y-10 px-7 py-8 lg:border-r lg:border-line">
            {/* Reviewers */}
            <div>
              <Eyebrow>Reviewing now</Eyebrow>
              <div className="mt-4 flex items-center gap-4">
                <div className="flex -space-x-2">
                  {(["chronark", "ogzhan", "flo", "perkinsjr"] as const).map((u) => (
                    <img
                      key={u}
                      src={AV[u]}
                      alt={u}
                      className="size-9 rounded-full border-2 border-surface"
                      title={u}
                    />
                  ))}
                </div>
                <div className="text-[14px] text-fg-muted">
                  <strong className="text-fg">4 reviewers</strong> · avg session 4m 12s
                </div>
              </div>
            </div>

            {/* Comments */}
            <div>
              <Eyebrow>Comments · 5 pinned</Eyebrow>
              <div className="mt-4 space-y-4">
                {COMMENTS.map((c) => (
                  <div key={c.i} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-cyan/30 bg-cyan/[0.06] font-mono text-[10px] font-semibold text-cyan">
                      {c.i}
                    </span>
                    <img
                      src={AV[c.who]}
                      alt=""
                      className="size-6 rounded-full border border-white/10"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px]">
                        <span className="font-medium text-fg">{c.who}</span>
                        <span className="ml-2 font-mono text-[11px] text-fg-dim">{c.where}</span>
                      </div>
                      <div className="mt-1 text-[13px] leading-relaxed text-fg-muted">
                        {c.text}
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-fg-dim">{c.when}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Auto-bot PR comment */}
            <div>
              <Eyebrow>PR comment · auto-bot preview</Eyebrow>
              <div className="mt-4 flex items-start gap-3">
                <img src={AV.bot} alt="" className="size-6 rounded-full border border-white/10" />
                <div className="min-w-0 flex-1 rounded-md border border-line bg-surface-2/40 px-4 py-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[13px] font-medium text-fg">unkey-bot</span>
                    <span className="font-mono text-[11px] text-fg-dim">commented now</span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
                    <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] text-green">
                      live
                    </span>
                    <span className="font-mono text-cyan">
                      auth-api-pr-5804-fwks.unkey.app
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 font-mono text-[11px] text-fg-muted sm:grid-cols-4">
                    <span>build · 1m 02s</span>
                    <span>cold · 142ms</span>
                    <span>region · iad1</span>
                    <span>commit · 8c1f2a3</span>
                  </div>
                  <div className="mt-3 font-mono text-[10px] text-fg-dim">
                    Updated automatically when 8c1f2a3 changes ·{" "}
                    <a href="#" className="text-fg-muted hover:text-fg">
                      configure
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-10 bg-surface-2/20 px-7 py-8">
            <div>
              <Eyebrow>Lighthouse · vs main</Eyebrow>
              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-6">
                {[
                  { lbl: "performance", v: 94, delta: "+3" },
                  { lbl: "accessibility", v: 98, delta: "+0" },
                  { lbl: "SEO", v: 92, delta: "−1" },
                  { lbl: "best practices", v: 100, delta: "+2" },
                ].map((m) => {
                  const cls =
                    m.v >= 95 ? "text-green" : m.v >= 85 ? "text-cyan" : "text-amber";
                  const dCls = m.delta.startsWith("+")
                    ? "text-green"
                    : m.delta.startsWith("−")
                      ? "text-amber"
                      : "text-fg-dim";
                  return (
                    <div key={m.lbl}>
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                        {m.lbl}
                      </div>
                      <div className="mt-1.5 flex items-baseline gap-2">
                        <span className={`mono-num text-[28px] font-semibold tracking-tight ${cls}`}>
                          {m.v}
                        </span>
                        <span className={`mono-num text-[12px] ${dCls}`}>{m.delta}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <Eyebrow>Smoke tests · 8 of 8 passed</Eyebrow>
              <div className="mt-4 space-y-2.5">
                {[
                  "GET / · 200 · 142ms",
                  "POST /auth/login · 200 · 184ms",
                  "POST /auth/challenge · 200 · 312ms",
                  "GET /api/keys · 200 · 88ms",
                  "GET /api/identity · 200 · 92ms",
                  "POST /api/keys · 200 · 124ms",
                  "DELETE /api/keys/:id · 204 · 78ms",
                  "GET /healthz · 200 · 12ms",
                ].map((t) => (
                  <div key={t} className="flex items-center gap-2.5">
                    <span className="size-1.5 shrink-0 rounded-full bg-green" />
                    <span className="font-mono text-[12px] text-fg-muted">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Eyebrow>Diff vs production</Eyebrow>
              <div className="mt-4 space-y-1.5 font-mono text-[12px]">
                <div className="text-green">+ /auth/challenge · new endpoint</div>
                <div className="text-amber">~ /auth/login · adds 3ds=required field</div>
                <div className="text-red">− /auth/legacy-login · removed</div>
                <div className="text-fg-dim">~ 14 dependencies bumped</div>
              </div>
              <Link
                to="/v2/replay"
                className="mt-4 inline-flex font-mono text-[11px] uppercase tracking-[0.14em] text-cyan hover:underline"
              >
                Open replay diff
              </Link>
            </div>

            <div>
              <Eyebrow>Custom domains</Eyebrow>
              <div className="mt-4 space-y-3 font-mono text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="text-fg">auth-api-pr-5804-fwks.unkey.app</span>
                  <span className="text-fg-dim">primary</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-fg">pr-5804.fwks.unkey.app</span>
                  <span className="text-fg-dim">vanity</span>
                </div>
              </div>
            </div>

            <div>
              <Eyebrow>Auto-pause</Eyebrow>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="text-[13px] text-fg">
                    Pause if no traffic for 7 days
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-fg-dim">
                    Auto-delete after 30 days
                  </div>
                </div>
                <span className="relative inline-block h-3.5 w-7 rounded-full bg-green/60">
                  <span className="absolute left-[15px] top-[2px] size-2.5 rounded-full bg-fg" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const COMMENTS: { i: number; who: keyof typeof AV; where: string; text: string; when: string }[] = [
  { i: 1, who: "chronark", where: "/challenge · (412, 280)", text: "Clicked here at 14:02 — button opens in new tab, should stay in-context.", when: "8m ago" },
  { i: 2, who: "ogzhan", where: "/challenge · (240, 420)", text: "Spinner runs for 2.4s — can we skip animation when prefetched?", when: "11m ago" },
  { i: 3, who: "flo", where: "/success · (640, 180)", text: "h1 contrast fails AA on the success state.", when: "13m ago" },
  { i: 4, who: "perkinsjr", where: "/login · (320, 620)", text: "Tab order skips the password field on Safari.", when: "13m ago" },
  { i: 5, who: "chronark", where: "/login · (480, 80)", text: "Logo links to /app instead of /.", when: "14m ago" },
];

/* =========================================================================
   ACTIVE SECTION — table
   ========================================================================= */

type PrevStatus = "live" | "building" | "failed" | "sleeping" | "stale" | "live-long";
type Preview = {
  id: string;
  status: PrevStatus;
  url: string;
  branch: string;
  pr?: string;
  who: keyof typeof AV;
  service: string;
  sha: string;
  msg: string;
  build: string;
  age: string;
  lastAccess: string;
  visitors: string;
  noteCls?: "amber" | "red";
  note?: string;
};

const PREVIEWS: Preview[] = [
  { id: "pv1", status: "live", url: "auth-api-pr-5804-fwks.unkey.app", branch: "feature/stripe-3ds", pr: "#5804", who: "perkinsjr", service: "auth-api", sha: "8c1f2a3", msg: "feat: 3DS challenge flow", build: "1m 02s", age: "14m", lastAccess: "now", visitors: "4" },
  { id: "pv2", status: "live", url: "dashboard-pr-5817-c1qg.unkey.app", branch: "feat/keys-bulk-edit", pr: "#5817", who: "chronark", service: "dashboard", sha: "4f12cd0", msg: "feat: bulk edit keys", build: "1m 38s", age: "2h", lastAccess: "1m ago", visitors: "28" },
  { id: "pv3", status: "live", url: "gateway-pr-5810-gtw.unkey.app", branch: "feature/shadow-rules", pr: "#5810", who: "ogzhan", service: "gateway", sha: "a712fe8", msg: "feat: shadow eval mode", build: "0m 44s", age: "1d", lastAccess: "12m ago", visitors: "12" },
  { id: "pv4", status: "live", url: "docs-pr-5820-doc.unkey.app", branch: "docs/keys-rotation", pr: "#5820", who: "flo", service: "docs", sha: "ed1f2a0", msg: "docs: key rotation guide", build: "0m 21s", age: "4h", lastAccess: "6m ago", visitors: "8" },
  { id: "pv5", status: "building", url: "billing-worker-pr-5821-b3.unkey.app", branch: "fix/proration-rounding", pr: "#5821", who: "perkinsjr", service: "billing-worker", sha: "f0c4b12", msg: "fix: proration rounding edge", build: "47s elapsed", age: "47s", lastAccess: "—", visitors: "—" },
  { id: "pv6", status: "building", url: "mail-service-pr-5822-ml.unkey.app", branch: "feat/template-engine-v2", pr: "#5822", who: "ogzhan", service: "mail-service", sha: "12fe48a", msg: "feat: template engine v2", build: "1m 12s elapsed", age: "1m", lastAccess: "—", visitors: "—" },
  { id: "pv7", status: "live-long", url: "e2e-runner.unkey.app", branch: "main", who: "ga", service: "e2e-runner", sha: "main · pinned", msg: "always-live · runs every 5m", build: "0m 38s", age: "always-live", lastAccess: "now", visitors: "—" },
  { id: "pv8", status: "live", url: "auth-api-pr-5798-fwks.unkey.app", branch: "feature/passkeys", pr: "#5798", who: "chronark", service: "auth-api", sha: "8a4f2cb", msg: "feat: passkey enrollment", build: "1m 04s", age: "3d", lastAccess: "1h ago", visitors: "32" },
  { id: "pv9", status: "live", url: "dashboard-pr-5815-c1qg.unkey.app", branch: "fix/sidebar-overflow", pr: "#5815", who: "flo", service: "dashboard", sha: "21cd0a4", msg: "fix: sidebar overflow on iPad", build: "1m 32s", age: "6h", lastAccess: "21m ago", visitors: "6" },
  { id: "pv10", status: "live", url: "gateway-pr-5807-gtw.unkey.app", branch: "perf/jit-cache", pr: "#5807", who: "ogzhan", service: "gateway", sha: "44e2c1b", msg: "perf: JIT compile decision rules", build: "0m 51s", age: "2d", lastAccess: "4h ago", visitors: "9" },
  { id: "pv11", status: "live", url: "billing-worker-pr-5803-b3.unkey.app", branch: "feat/usage-export", pr: "#5803", who: "perkinsjr", service: "billing-worker", sha: "7be1aa0", msg: "feat: usage CSV export", build: "1m 11s", age: "4d", lastAccess: "yesterday", visitors: "3" },
  { id: "pv12", status: "sleeping", url: "auth-api-pr-5742-fwks.unkey.app", branch: "feat/jwt-rotation", pr: "#5742", who: "chronark", service: "auth-api", sha: "3a3e1cb", msg: "feat: JWT rotation overlap", build: "0m 58s", age: "12d", lastAccess: "8d ago", visitors: "0" },
  { id: "pv13", status: "sleeping", url: "dashboard-pr-5728-c1qg.unkey.app", branch: "experiment/heatmap", pr: "#5728", who: "flo", service: "dashboard", sha: "6b22ab4", msg: "experiment: heatmap viz", build: "1m 22s", age: "16d", lastAccess: "11d ago", visitors: "0" },
  { id: "pv14", status: "sleeping", url: "docs-pr-5701-doc.unkey.app", branch: "docs/migration-v2", pr: "#5701", who: "flo", service: "docs", sha: "0c41a02", msg: "docs: v2 migration guide", build: "0m 18s", age: "21d", lastAccess: "12d ago", visitors: "0" },
  { id: "pv15", status: "stale", url: "billing-worker-pr-5612-b3.unkey.app", branch: "spike/clickhouse-rollups", pr: "#5612", who: "perkinsjr", service: "billing-worker", sha: "ae9c4ef", msg: "spike: clickhouse rollups", build: "1m 02s", age: "37d", lastAccess: "32d ago", visitors: "0", noteCls: "amber", note: "auto-delete in 5d" },
  { id: "pv16", status: "stale", url: "gateway-pr-5598-gtw.unkey.app", branch: "spike/wasm-rules", pr: "#5598", who: "ogzhan", service: "gateway", sha: "771fb0a", msg: "spike: WASM rules runtime", build: "1m 41s", age: "44d", lastAccess: "41d ago", visitors: "0", noteCls: "amber", note: "auto-delete in 1d" },
  { id: "pv17", status: "failed", url: "auth-api-pr-5800-fwks.unkey.app", branch: "fix/oauth-state", pr: "#5800", who: "chronark", service: "auth-api", sha: "12be0c0", msg: "fix: oauth state mismatch", build: "0m 12s", age: "2h", lastAccess: "—", visitors: "—", noteCls: "red", note: "build failed · ts error" },
  { id: "pv18", status: "live", url: "dashboard-pr-5819-c1qg.unkey.app", branch: "feat/audit-export", pr: "#5819", who: "chronark", service: "dashboard", sha: "9b00e21", msg: "feat: audit log export", build: "1m 24s", age: "9h", lastAccess: "1h ago", visitors: "11" },
  { id: "pv19", status: "live", url: "docs-pr-5818-doc.unkey.app", branch: "docs/changelog-april", pr: "#5818", who: "flo", service: "docs", sha: "f0a4128", msg: "docs: April changelog", build: "0m 19s", age: "11h", lastAccess: "2h ago", visitors: "5" },
  { id: "pv20", status: "live", url: "ai-inference-pr-5816-ai.unkey.app", branch: "feat/quantize-int8", pr: "#5816", who: "ogzhan", service: "ai-inference", sha: "44a01c2", msg: "feat: int8 weights for inference", build: "8m 12s", age: "1d", lastAccess: "30m ago", visitors: "7" },
  { id: "pv21", status: "live", url: "billing-worker-pr-5814-b3.unkey.app", branch: "feat/dunning-schedule", pr: "#5814", who: "perkinsjr", service: "billing-worker", sha: "ec1c2b4", msg: "feat: dunning schedule v2", build: "1m 04s", age: "1d", lastAccess: "1h ago", visitors: "4" },
  { id: "pv22", status: "live", url: "gateway-pr-5812-gtw.unkey.app", branch: "fix/cors-cache", pr: "#5812", who: "bot", service: "gateway", sha: "00f1eaa", msg: "fix: CORS preflight cache", build: "0m 38s", age: "2d", lastAccess: "12h ago", visitors: "2" },
];

const STATUS: Record<PrevStatus, { label: string; text: string; dot: string }> = {
  "live": { label: "live", text: "text-green", dot: "bg-green" },
  "live-long": { label: "always", text: "text-green", dot: "bg-green" },
  "building": { label: "building", text: "text-cyan", dot: "bg-cyan" },
  "failed": { label: "failed", text: "text-red", dot: "bg-red" },
  "sleeping": { label: "sleeping", text: "text-fg-dim", dot: "bg-fg-dim" },
  "stale": { label: "stale", text: "text-amber", dot: "bg-amber" },
};

function ActiveSection() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <Eyebrow>All previews</Eyebrow>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">22 of 47</h2>
          <p className="mt-1.5 text-[14px] text-fg-muted">
            Sorted by last accessed. Click any row to inspect.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[
            ["All", "47", true],
            ["Live", "29"],
            ["Building", "2"],
            ["Sleeping", "8"],
            ["Stale", "4"],
            ["Failed", "1"],
          ].map(([l, n, a]) => (
            <a
              key={l as string}
              href="#"
              className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-[12px] ${
                a
                  ? "border border-line-strong bg-surface-2 text-fg"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              {l}
              <span className="font-mono text-[11px] text-fg-dim">{n}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[100px_minmax(280px,2.2fr)_140px_minmax(180px,1.6fr)_80px_80px_36px] items-center gap-4 border-b border-line bg-surface-2/40 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
          <span>Status</span>
          <span>URL</span>
          <span>Service</span>
          <span>Commit</span>
          <span className="text-right">Age</span>
          <span className="text-right">24h</span>
          <span></span>
        </div>
        {PREVIEWS.map((p) => (
          <PreviewRow key={p.id} p={p} />
        ))}
        <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[13px] text-fg-muted">
          <span>
            Showing <strong className="text-fg">22</strong> of 47
          </span>
          <div className="flex gap-1">
            {["←", "1", "2", "3", "→"].map((p, i) => (
              <a
                key={p + i}
                href="#"
                className={`rounded-md px-3 py-1.5 font-mono text-[11px] ${
                  i === 1
                    ? "border border-fg bg-fg text-canvas"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                {p}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PreviewRow({ p }: { p: Preview }) {
  const cfg = STATUS[p.status];
  return (
    <div className="border-t border-line/60">
      <div className="grid grid-cols-[100px_minmax(280px,2.2fr)_140px_minmax(180px,1.6fr)_80px_80px_36px] items-center gap-4 px-6 py-4 hover:bg-surface-2/40">
        <span
          className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] ${cfg.text}`}
        >
          <span className="relative flex size-1.5">
            {p.status === "live" && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-50" />
            )}
            <span className={`relative inline-flex size-1.5 rounded-full ${cfg.dot}`} />
          </span>
          {cfg.label}
        </span>
        <div className="min-w-0">
          <div className="truncate font-mono text-[13px] text-fg">{p.url}</div>
          <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">
            {p.branch}
            {p.pr && <span className="ml-2 text-fg-muted">{p.pr}</span>}
          </div>
        </div>
        <span className="truncate text-[13px] text-fg">{p.service}</span>
        <div className="flex min-w-0 items-center gap-2">
          <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg">
            {p.sha.slice(0, 7)}
          </code>
          <span className="truncate text-[12px] text-fg-muted">{p.msg}</span>
        </div>
        <span
          className={`mono-num text-right text-[12px] ${
            p.noteCls === "amber" ? "text-amber" : p.status === "building" ? "text-cyan" : "text-fg-dim"
          }`}
        >
          {p.age}
        </span>
        <span className="mono-num text-right text-[12px] text-fg-muted">{p.visitors}</span>
        <span className="flex justify-end">
          <img
            src={AV[p.who]}
            alt={p.who}
            className="size-5 rounded-full border border-white/10"
          />
        </span>
      </div>
      {p.note && (
        <div className="px-6 pb-4">
          <div
            className={`inline-flex items-center gap-3 rounded-md border px-3 py-1.5 font-mono text-[11px] ${
              p.noteCls === "amber"
                ? "border-amber/30 bg-amber/[0.04] text-amber"
                : "border-red/30 bg-red/[0.04] text-red"
            }`}
          >
            {p.note}
            {p.status === "failed" && (
              <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-[10px] text-fg hover:bg-surface-2">
                Retry
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   CLEANUP SECTION
   ========================================================================= */

function CleanupSection() {
  const items = [
    { v: "14", lbl: "stale (≥30 days)", action: "Delete all", tone: "red" as const },
    { v: "8", lbl: "sleeping", action: "Pause", tone: "amber" as const },
    { v: "8", lbl: "sleeping", action: "Wake", tone: "cyan" as const },
    { v: "47", lbl: "active", action: "Bulk extend", tone: "muted" as const },
  ];
  return (
    <section>
      <Eyebrow>Cleanup</Eyebrow>
      <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Recommended actions</h2>
      <p className="mt-1.5 text-[14px] text-fg-muted">
        Reclaim infrastructure and keep your reviewer surface tidy.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((i) => {
          const valueCls =
            i.tone === "red"
              ? "text-red"
              : i.tone === "amber"
                ? "text-amber"
                : i.tone === "cyan"
                  ? "text-cyan"
                  : "text-fg";
          const btnCls =
            i.tone === "red"
              ? "border-red/30 bg-red/[0.05] text-red hover:bg-red/[0.08]"
              : i.tone === "amber"
                ? "border-amber/30 bg-amber/[0.05] text-amber hover:bg-amber/[0.08]"
                : i.tone === "cyan"
                  ? "border-cyan/30 bg-cyan/[0.05] text-cyan hover:bg-cyan/[0.08]"
                  : "border-line-strong bg-surface text-fg-muted hover:text-fg";
          return (
            <div
              key={i.lbl + i.action}
              className="flex flex-col gap-5 rounded-xl border border-line bg-surface px-5 py-5"
            >
              <div>
                <div className={`mono-num text-[32px] font-semibold leading-none tracking-tight ${valueCls}`}>
                  {i.v}
                </div>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
                  {i.lbl}
                </div>
              </div>
              <button
                className={`self-start rounded-md border px-3 py-1.5 text-[12px] font-medium ${btnCls}`}
              >
                {i.action}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   COST SECTION
   ========================================================================= */

function CostSection() {
  const top = [
    { name: "ai-inference-pr-5816", cost: "$4.12", bars: 92 },
    { name: "gateway-pr-5810", cost: "$2.84", bars: 64 },
    { name: "billing-worker-pr-5814", cost: "$1.98", bars: 44 },
    { name: "auth-api-pr-5804", cost: "$1.42", bars: 32 },
    { name: "dashboard-pr-5817", cost: "$0.94", bars: 21 },
  ];
  return (
    <section>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <Eyebrow>Cost · month to date</Eyebrow>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="mono-num text-[48px] font-semibold tracking-tighter text-fg">
              $24.12
            </span>
            <span className="text-[14px] text-fg-muted">across 47 previews</span>
          </div>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-fg-muted">
            Aggressive auto-pause could cut this by roughly $14/mo. Idle previews would pause
            after 24 hours instead of 7 days.
          </p>
          <button className="mt-5 inline-flex items-center gap-2 rounded-md border border-amber/30 bg-amber/[0.05] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-amber hover:bg-amber/[0.08]">
            Apply auto-pause
          </button>
        </div>

        <div>
          <Eyebrow>Top spenders</Eyebrow>
          <div className="mt-4 space-y-5">
            {top.map((t) => (
              <div key={t.name}>
                <div className="mb-2 flex items-center justify-between font-mono text-[12px]">
                  <span className="truncate text-fg">{t.name}</span>
                  <span className="mono-num text-fg-muted">{t.cost}</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-surface-2">
                  <span
                    className="block h-full bg-cyan/70"
                    style={{ width: `${t.bars}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   DOMAIN SECTION
   ========================================================================= */

function DomainSection() {
  const rows = [
    { vanity: "pr-5804.fwks.unkey.app", target: "auth-api-pr-5804-fwks.unkey.app", reviewer: "chronark", live: true },
    { vanity: "pr-5817.dashboard.unkey.app", target: "dashboard-pr-5817-c1qg.unkey.app", reviewer: "perkinsjr", live: true },
    { vanity: "pr-5810.gateway.unkey.app", target: "gateway-pr-5810-gtw.unkey.app", reviewer: "ogzhan", live: true },
    { vanity: "pr-5820.docs.unkey.app", target: "docs-pr-5820-doc.unkey.app", reviewer: "flo", live: true },
  ];
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <Eyebrow>Domain mapping</Eyebrow>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">
            Vanity URLs for reviewers
          </h2>
          <p className="mt-1.5 text-[14px] text-fg-muted">
            Memorable vanity domains map to long preview targets.
          </p>
        </div>
        <Link
          to="/v2/dns"
          className="text-[13px] text-fg-muted hover:text-fg"
        >
          Manage DNS
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_1.6fr_120px_80px] gap-4 border-b border-line bg-surface-2/40 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
          <span>Vanity</span>
          <span>Target</span>
          <span>Reviewer</span>
          <span className="text-right">Status</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.vanity}
            className="grid grid-cols-[1.4fr_1.6fr_120px_80px] items-center gap-4 border-t border-line/60 px-6 py-4 font-mono text-[12px]"
          >
            <span className="truncate text-cyan">{r.vanity}</span>
            <span className="truncate text-fg-muted">{r.target}</span>
            <span className="truncate text-fg-muted">{r.reviewer}</span>
            <span className="text-right text-[10px] uppercase tracking-[0.14em] text-green">
              {r.live ? "live" : "—"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
