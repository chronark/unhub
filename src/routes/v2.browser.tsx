import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/browser")({
  component: BrowserPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  mcstepp: "https://avatars.githubusercontent.com/u/7390124?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
};

function BrowserPage() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      <Header />
      <Hero />
      <Live />
      <UseCases />
      <Jobs />
      <ExpandedJob />
      <Templates />
      <ApiAndCapacity />
      <ScreenRecording />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Browser rendering</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Browser rendering</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Headless Chrome at the edge — capture screenshots, generate PDFs, scrape pages, and run end-to-end tests through one API.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Export jobs</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">SDK docs</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New job</button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO STAT
   ========================================================================= */

function Hero() {
  return (
    <section className="flex flex-col gap-8">
      <Eyebrow>Last 24 hours</Eyebrow>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <div className="flex items-baseline gap-3">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tighter">84,212</span>
            <span className="text-[14px] text-green">+18%</span>
          </div>
          <div className="text-[14px] text-fg-muted">pages rendered, with a 99.986% success rate</div>
          <svg className="mt-2 h-12 w-full max-w-md" viewBox="0 0 320 48" preserveAspectRatio="none">
            <path d="M0,40 L20,38 L40,34 L60,30 L80,26 L100,28 L120,24 L140,22 L160,18 L180,20 L200,16 L220,14 L240,12 L260,10 L280,8 L300,6 L320,4" fill="none" stroke="var(--color-green)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M0,40 L20,38 L40,34 L60,30 L80,26 L100,28 L120,24 L140,22 L160,18 L180,20 L200,16 L220,14 L240,12 L260,10 L280,8 L300,6 L320,4 L320,48 L0,48 Z" fill="var(--color-green)" fillOpacity="0.06" />
          </svg>
        </div>
        <div className="flex flex-col gap-3 border-l border-line pl-8">
          <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter">1.4<span className="ml-1 text-[16px] font-normal text-fg-muted">s</span></div>
          <div className="text-[13px] text-fg-muted">avg render time</div>
          <div className="mono-num text-[11px] text-fg-dim">p99 · 4.8s</div>
        </div>
        <div className="flex flex-col gap-3 border-l border-line pl-8">
          <div className="flex items-baseline gap-2">
            <span className="mono-num text-[28px] font-semibold leading-none tracking-tighter">4</span>
            <span className="text-[13px] text-fg-muted">/ 47</span>
          </div>
          <div className="text-[13px] text-fg-muted">concurrent sessions</div>
          <div className="mono-num text-[11px] text-fg-dim">burst · 84</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
        {[
          { lbl: "Screenshots", v: "62k" },
          { lbl: "PDFs", v: "18k" },
          { lbl: "Scrapes", v: "3.1k" },
          { lbl: "Failed", v: "12", tone: "amber" as const },
        ].map((x) => (
          <div key={x.lbl} className="flex items-baseline justify-between bg-surface px-5 py-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{x.lbl}</span>
            <span className={`mono-num text-[18px] font-semibold tracking-tight ${x.tone === "amber" ? "text-amber" : "text-fg"}`}>{x.v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   LIVE / ACTIVE SESSIONS
   ========================================================================= */

type Session = {
  id: string;
  url: string;
  action: "screenshot" | "PDF" | "scrape" | "test";
  elapsed: string;
  browser: string;
  region: string;
  ip: string;
  log: string[];
  progress?: number;
};

const SESSIONS: Session[] = [
  {
    id: "job_4xKfJa6Bv2",
    url: "https://news.ycombinator.com",
    action: "scrape",
    elapsed: "2.1s",
    browser: "Chromium 124",
    region: "iad1",
    ip: "10.84.12.184",
    log: [
      "[evaluate] document.querySelectorAll('.titleline a')",
      "[network] fetched 28 resources · 412 KB",
      "[evaluate] returned 30 items",
    ],
    progress: 72,
  },
  {
    id: "job_8nR2TqWfPa",
    url: "https://app.unkey.com/dashboards/q3-roadmap",
    action: "screenshot",
    elapsed: "0.8s",
    browser: "Chromium 124",
    region: "iad1",
    ip: "10.84.12.211",
    log: [
      "[goto] navigation start",
      "[wait] selector #root.loaded matched (412ms)",
      "[capture] screenshot 1920×4218 · scrolling",
    ],
    progress: 88,
  },
  {
    id: "job_3pLm7zJaQ4",
    url: "https://billing.example.com/invoices/inv_8472",
    action: "PDF",
    elapsed: "3.4s",
    browser: "Chromium 124",
    region: "lhr1",
    ip: "10.84.12.227",
    log: [
      "[goto] https://billing.example.com/invoices/inv_8472",
      "[print] format=A4 background=true margin=24mm",
      "[wait] for fonts to load · @import google-fonts",
    ],
    progress: 41,
  },
  {
    id: "job_9wQv2pLmKj",
    url: "https://staging.unkey.com (E2E · login flow)",
    action: "test",
    elapsed: "8.2s",
    browser: "Firefox 125",
    region: "iad1",
    ip: "10.84.12.243",
    log: [
      "[step 3/7] await page.fill('#email', 'qa+regression@unkey.com')",
      "[step 4/7] await page.click('button[type=submit]')",
      "[step 5/7] await page.waitForURL('/app') · pending…",
    ],
    progress: 58,
  },
];

function Live() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Live now"
        title="Active sessions"
        subtitle="4 of 47 capacity in use"
        action={<Link to="/v2/logs" className="text-[13px] text-fg-muted hover:text-fg">Open in logs →</Link>}
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
        {SESSIONS.map((s) => (
          <ActiveSessionCard key={s.id} s={s} />
        ))}
      </div>
    </section>
  );
}

function ActiveSessionCard({ s }: { s: Session }) {
  const tone =
    s.action === "screenshot"
      ? "text-cyan"
      : s.action === "PDF"
      ? "text-purple"
      : s.action === "scrape"
      ? "text-amber"
      : "text-green";
  return (
    <div className="flex flex-col gap-4 bg-surface px-6 py-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={`font-mono text-[11px] uppercase tracking-wider ${tone}`}>{s.action}</span>
          <span className="font-mono text-[11px] text-fg-dim">{s.id}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan">
          <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
          <span className="mono-num">{s.elapsed}</span>
        </span>
      </div>
      <div className="truncate font-mono text-[13px] text-fg">{s.url}</div>
      {s.progress !== undefined && (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between font-mono text-[11px] text-fg-muted">
            <span>{s.browser} · {s.region}</span>
            <span className="mono-num">{s.progress}%</span>
          </div>
          <div className="h-[3px] overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-cyan/70" style={{ width: `${s.progress}%` }} />
          </div>
        </div>
      )}
      <pre className="overflow-hidden font-mono text-[11px] leading-loose text-fg-muted">
        {s.log.map((l, i) => {
          const cls = l.startsWith("[network]")
            ? "text-blue"
            : l.startsWith("[wait]")
            ? "text-amber"
            : l.startsWith("[capture]") || l.startsWith("[print]")
            ? "text-cyan"
            : l.startsWith("[evaluate]") || l.startsWith("[goto]") || l.startsWith("[step")
            ? "text-fg"
            : "text-fg-muted";
          return (
            <span key={i} className={`block truncate ${cls}`}>
              {l}
            </span>
          );
        })}
      </pre>
    </div>
  );
}

/* =========================================================================
   USE CASES
   ========================================================================= */

const USE_CASES: Array<{ name: string; desc: string; tone: "cyan" | "purple" | "amber" | "green" | "blue" | "red"; code: string[] }> = [
  {
    name: "Take screenshot",
    desc: "Capture a viewport or full-page PNG",
    tone: "cyan",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "const png = await browser.screenshot({",
      "  url: \"https://unkey.com\",",
      "  viewport: { w: 1920, h: 1080 },",
      "  fullPage: true,",
      "});",
    ],
  },
  {
    name: "Generate PDF",
    desc: "Render HTML or a URL to PDF",
    tone: "purple",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "const pdf = await browser.pdf({",
      "  html: invoiceTemplate(order),",
      "  format: \"A4\",",
      "  printBackground: true,",
      "});",
    ],
  },
  {
    name: "Scrape data",
    desc: "Run JS in-page · return JSON",
    tone: "amber",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "const data = await browser.evaluate({",
      "  url: \"https://news.ycombinator.com\",",
      "  fn: () => [...document",
      "    .querySelectorAll(\".titleline a\")]",
      "    .map(a => a.href),",
      "});",
    ],
  },
  {
    name: "Run E2E test",
    desc: "Playwright-compatible scripts",
    tone: "green",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "await browser.test(async (page) => {",
      "  await page.goto(\"/login\");",
      "  await page.fill(\"#email\", \"a@b.co\");",
      "  await page.click(\"button[type=submit]\");",
      "});",
    ],
  },
  {
    name: "Capture HAR",
    desc: "Record all network activity",
    tone: "blue",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "const { har } = await browser.har({",
      "  url: \"https://app.example.com\",",
      "  waitForSelector: \"#root.loaded\",",
      "  captureResponses: true,",
      "});",
    ],
  },
  {
    name: "Render OG image",
    desc: "Social-card from a URL or template",
    tone: "red",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "const og = await browser.og({",
      "  template: \"blog-post\",",
      "  data: { title, author, date },",
      "  size: { w: 1200, h: 630 },",
      "});",
    ],
  },
];

function UseCases() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Get started"
        title="Use cases"
        subtitle="One API · six modes"
        action={<a href="#" className="text-[13px] text-fg-muted hover:text-fg">Browse all →</a>}
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {USE_CASES.map((u) => (
          <div key={u.name} className="flex flex-col gap-4 bg-surface px-5 py-5 hover:bg-surface-2">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="text-[14px] font-medium text-fg">{u.name}</div>
                <div className="text-[12px] text-fg-muted">{u.desc}</div>
              </div>
              <span className={`mt-0.5 size-1.5 shrink-0 rounded-full ${
                u.tone === "cyan" ? "bg-cyan"
                : u.tone === "purple" ? "bg-purple"
                : u.tone === "amber" ? "bg-amber"
                : u.tone === "green" ? "bg-green"
                : u.tone === "blue" ? "bg-blue"
                : "bg-red"
              }`} />
            </div>
            <pre className="rounded border border-line bg-surface-2 px-3 py-2.5 font-mono text-[10.5px] leading-loose text-fg-muted">
              {u.code.map((l, i) => (
                <span key={i} className="block">
                  {l.startsWith("import") || l.startsWith("await ") || l.startsWith("const ") || l.startsWith("return") ? (
                    <>
                      <span className="text-purple">{l.split(" ")[0]}</span>
                      {l.slice(l.split(" ")[0].length)}
                    </>
                  ) : (
                    l || " "
                  )}
                </span>
              ))}
            </pre>
            <button className="self-start text-[12px] text-fg-muted hover:text-fg">Try this →</button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   RECENT JOBS
   ========================================================================= */

type JobStatus = "success" | "failed" | "cancelled" | "queued";

type Job = {
  id: string;
  action: "screenshot" | "PDF" | "scrape" | "test" | "OG-image" | "HAR";
  url: string;
  status: JobStatus;
  duration: string;
  owner: keyof typeof A;
  failNote?: string;
};

const JOBS: Job[] = [
  { id: "job_2xLmKf41", action: "screenshot", url: "https://app.unkey.com/dashboards/q3-roadmap", status: "success", duration: "1.2s", owner: "chronark" },
  { id: "job_2xLmKf40", action: "OG-image", url: "https://unkey.com/blog/edge-keys-v2", status: "success", duration: "0.4s", owner: "perkinsjr" },
  { id: "job_2xLmKf3z", action: "PDF", url: "https://billing.example.com/invoices/inv_8471", status: "success", duration: "3.1s", owner: "ogzhan" },
  { id: "job_2xLmKf3y", action: "scrape", url: "https://news.ycombinator.com", status: "success", duration: "1.8s", owner: "imeyer" },
  { id: "job_2xLmKf3x", action: "test", url: "https://staging.unkey.com (login flow)", status: "success", duration: "8.4s", owner: "flo" },
  { id: "job_2xLmKf3w", action: "screenshot", url: "https://competitor.example.com/pricing", status: "failed", duration: "11.2s", owner: "bot", failNote: "TLS error · cert expired on target" },
  { id: "job_2xLmKf3v", action: "HAR", url: "https://app.example.com/dashboard", status: "success", duration: "4.2s", owner: "perkinsjr" },
  { id: "job_2xLmKf3u", action: "OG-image", url: "https://unkey.com/changelog/2026-04-29", status: "success", duration: "0.5s", owner: "mcstepp" },
  { id: "job_2xLmKf3t", action: "PDF", url: "https://docs.unkey.com/api-reference", status: "success", duration: "12.4s", owner: "imeyer" },
  { id: "job_2xLmKf3s", action: "screenshot", url: "https://stripe.com/pricing (full-page)", status: "cancelled", duration: "—", owner: "chronark" },
  { id: "job_2xLmKf3r", action: "scrape", url: "https://github.com/trending", status: "success", duration: "2.1s", owner: "ogzhan" },
  { id: "job_2xLmKf3q", action: "test", url: "https://staging.unkey.com (signup flow)", status: "success", duration: "12.8s", owner: "flo" },
  { id: "job_2xLmKf3p", action: "screenshot", url: "https://vercel.com/dashboard", status: "queued", duration: "—", owner: "bot" },
  { id: "job_2xLmKf3o", action: "OG-image", url: "https://unkey.com/blog/postmortem-2026-04-21", status: "success", duration: "0.4s", owner: "perkinsjr" },
];

function Jobs() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="History"
        title="Recent jobs"
        subtitle="14 of 84,212 · last 24h · output retained for 7 days"
        action={
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[11px]">
            {[
              ["all", true],
              ["screenshot", false],
              ["pdf", false],
              ["failed", false],
            ].map(([l, a]) => (
              <a
                key={l as string}
                href="#"
                className={`rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
              >
                {l as string}
              </a>
            ))}
          </div>
        }
      />
      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="grid grid-cols-[110px_1fr_90px_70px_36px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>action</span>
          <span>target</span>
          <span>status</span>
          <span className="text-right">duration</span>
          <span></span>
        </div>
        {JOBS.map((j) => <JobRow key={j.id} j={j} />)}
        <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
          <span>Showing <span className="text-fg">14</span> of 84,212</span>
          <Link to="/v2/logs" className="font-mono text-[11px] text-fg-muted hover:text-fg">View all →</Link>
        </div>
      </div>
    </section>
  );
}

function JobRow({ j }: { j: Job }) {
  const aTone =
    j.action === "screenshot"
      ? "text-cyan"
      : j.action === "PDF"
      ? "text-purple"
      : j.action === "scrape"
      ? "text-amber"
      : j.action === "test"
      ? "text-green"
      : j.action === "OG-image"
      ? "text-red"
      : "text-blue";
  const sTone =
    j.status === "success"
      ? "text-green"
      : j.status === "failed"
      ? "text-red"
      : j.status === "cancelled"
      ? "text-fg-muted"
      : "text-amber";
  return (
    <div className="grid grid-cols-[110px_1fr_90px_70px_36px] items-center gap-4 border-t border-line px-6 py-3 hover:bg-surface-2">
      <span className={`font-mono text-[12px] ${aTone}`}>{j.action}</span>
      <div className="min-w-0">
        <div className="truncate font-mono text-[12.5px] text-fg">{j.url}</div>
        <div className="mt-0.5 flex items-center gap-2 font-mono text-[10.5px] text-fg-dim">
          <span>{j.id}</span>
          {j.failNote && <span className="truncate text-red">· {j.failNote}</span>}
        </div>
      </div>
      <span className={`font-mono text-[12px] ${sTone}`}>{j.status}</span>
      <span className="mono-num text-right text-[12px] text-fg-muted">{j.duration}</span>
      <span className="flex justify-end">
        <img src={A[j.owner]} alt={j.owner} title={j.owner} className="size-5 rounded-full" />
      </span>
    </div>
  );
}

/* =========================================================================
   EXPANDED JOB
   ========================================================================= */

function ExpandedJob() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Inspector"
        title="job_2xLmKf41"
        subtitle="screenshot · app.unkey.com/dashboards/q3-roadmap"
        action={
          <div className="flex items-center gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Replay</button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Download</button>
          </div>
        }
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col gap-6">
          <ScreenshotPreview />
          <ConsoleOutput />
          <NetworkRequests />
        </div>
        <div className="flex flex-col gap-6">
          <JobConfig />
          <PerformanceCard />
          <StealthCard />
          <OutputDownload />
        </div>
      </div>
    </section>
  );
}

function ScreenshotPreview() {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Output</span>
          <span className="font-mono text-[12px] text-fg">screenshot.png · 1920×4218 · 412 KB</span>
        </div>
        <Link to="/v2/buckets" className="font-mono text-[11px] text-fg-muted hover:text-fg">/app/buckets →</Link>
      </div>
      <div className="relative h-[280px] overflow-hidden bg-surface-2">
        <div className="absolute inset-0 [background:linear-gradient(135deg,rgba(34,211,238,0.18)_0%,rgba(192,132,252,0.12)_50%,rgba(96,165,250,0.18)_100%)]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <div className="rounded-md border border-fg/20 bg-surface/70 px-4 py-2 backdrop-blur">
            <span className="font-mono text-[12px] font-medium text-fg">Preview</span>
          </div>
          <span className="mono-num font-mono text-[11px] text-fg-muted">full-page · scrolled to bottom</span>
        </div>
      </div>
    </div>
  );
}

function ConsoleOutput() {
  const lines: Array<{ kind: "log" | "info" | "warn" | "err"; t: string; m: string }> = [
    { kind: "info", t: "00.012", m: "navigation · https://app.unkey.com/dashboards/q3-roadmap" },
    { kind: "log", t: "00.184", m: "[react] hydration completed in 142ms" },
    { kind: "log", t: "00.241", m: "[auth] session resumed for user u_4mKfJa" },
    { kind: "log", t: "00.388", m: "[clickhouse] query q_88a2 returned 12,418 rows · 41ms" },
    { kind: "warn", t: "00.412", m: "[charts] axis-label overflow truncated · panel-3" },
    { kind: "log", t: "00.812", m: "[ws] /api/live connected · session sess_4xKfJa" },
    { kind: "log", t: "00.984", m: "#root.loaded class added · ready selector matched" },
    { kind: "info", t: "01.012", m: "[capture] screenshot start · fullPage=true" },
    { kind: "log", t: "01.184", m: "[capture] auto-scroll triggered · 4 segments" },
    { kind: "info", t: "01.198", m: "[capture] complete · 4218px · 412 KB png" },
  ];
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Console</span>
          <span className="text-[13px] text-fg">10 entries · 0 errors</span>
        </div>
        <div className="flex gap-1 font-mono text-[11px]">
          {["all", "log", "warn", "err"].map((l, i) => (
            <a key={l} href="#" className={`rounded px-2 py-0.5 ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{l}</a>
          ))}
        </div>
      </div>
      <pre className="overflow-x-auto bg-surface px-5 py-4 font-mono text-[11px] leading-loose">
        {lines.map((l, i) => {
          const cls =
            l.kind === "info"
              ? "text-cyan"
              : l.kind === "warn"
              ? "text-amber"
              : l.kind === "err"
              ? "text-red"
              : "text-fg-muted";
          return (
            <div key={i} className="grid grid-cols-[60px_60px_1fr] gap-3">
              <span className="text-fg-dim">{l.t}</span>
              <span className={cls}>[{l.kind}]</span>
              <span className="text-fg-muted">{l.m}</span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}

function NetworkRequests() {
  const reqs: Array<{ url: string; status: number | "blocked"; size: string; dur: string; thirdParty?: boolean; blocked?: boolean }> = [
    { url: "/dashboards/q3-roadmap", status: 200, size: "12 KB", dur: "84ms" },
    { url: "/_next/static/chunks/main.js", status: 200, size: "184 KB", dur: "112ms" },
    { url: "/_next/static/chunks/charts.js", status: 200, size: "342 KB", dur: "208ms" },
    { url: "fonts.googleapis.com/css2?Inter", status: 200, size: "8 KB", dur: "44ms", thirdParty: true },
    { url: "googletagmanager.com/gtag/js", status: "blocked", size: "—", dur: "—", thirdParty: true, blocked: true },
    { url: "/api/dashboards/q3-roadmap", status: 200, size: "84 KB", dur: "184ms" },
    { url: "/api/live (websocket)", status: 101, size: "—", dur: "12ms" },
    { url: "intercom.io/messenger.js", status: "blocked", size: "—", dur: "—", thirdParty: true, blocked: true },
    { url: "avatars.githubusercontent.com/u/18246773", status: 200, size: "8 KB", dur: "32ms", thirdParty: true },
    { url: "clickhouse.unkey.dev/query", status: 200, size: "12 KB", dur: "41ms" },
    { url: "sentry.io/api/3/envelope", status: "blocked", size: "—", dur: "—", thirdParty: true, blocked: true },
    { url: "/_next/image?url=hero.png&w=1920", status: 200, size: "84 KB", dur: "62ms" },
  ];
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Network</span>
          <span className="text-[13px] text-fg">12 of 28 · 3 blocked · 4 third-party</span>
        </div>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">Download HAR →</a>
      </div>
      <div className="grid grid-cols-[1fr_60px_70px_60px] gap-3 border-b border-line px-5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>url</span>
        <span className="text-right">status</span>
        <span className="text-right">size</span>
        <span className="text-right">time</span>
      </div>
      {reqs.map((r, i) => {
        const sCls = r.blocked ? "text-fg-dim" : typeof r.status === "number" && r.status >= 400 ? "text-red" : "text-green";
        return (
          <div
            key={i}
            className="grid grid-cols-[1fr_60px_70px_60px] items-center gap-3 border-t border-line px-5 py-2.5 font-mono text-[11.5px] hover:bg-surface-2"
          >
            <span className="flex items-center gap-2 truncate">
              {r.thirdParty && <span className="size-1 shrink-0 rounded-full bg-amber" />}
              <span className={`truncate ${r.blocked ? "text-fg-dim line-through" : "text-fg-muted"}`}>{r.url}</span>
            </span>
            <span className={`text-right ${sCls}`}>{r.status}</span>
            <span className="mono-num text-right text-fg-muted">{r.size}</span>
            <span className="mono-num text-right text-fg-muted">{r.dur}</span>
          </div>
        );
      })}
    </div>
  );
}

function JobConfig() {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Config</span>
      </div>
      <div className="flex flex-col gap-2 px-5 py-4 font-mono text-[12px]">
        <KV k="URL" v="app.unkey.com/dashboards/q3-roadmap" />
        <KV k="Viewport" v="1920 × 1080" />
        <KV k="Full page" v="enabled" />
        <KV k="Wait selector" v="#root.loaded" />
        <KV k="Wait timeout" v="8000 ms" />
        <KV k="Block resources" v="3rd-party trackers · ads" />
      </div>
      <div className="border-t border-line px-5 py-4">
        <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">User agent</div>
        <div className="truncate font-mono text-[11px] text-fg-muted">UnkeyBrowser/1.4 Chromium/124</div>
      </div>
      <div className="border-t border-line px-5 py-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>Cookies</span>
          <span className="text-fg-dim">4 set</span>
        </div>
        <div className="flex flex-col gap-1.5 font-mono text-[11px]">
          {[
            ["__session", "sess_4xKfJa6Bv2…"],
            ["__Host-csrf", "csr_8nR2TqWfPa…"],
            ["theme", "dark"],
            ["region", "iad1"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-3">
              <span className="text-fg-muted">{k}</span>
              <span className="truncate text-fg-dim">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PerformanceCard() {
  const timings = [
    { lbl: "DNS", v: "12ms", w: 6 },
    { lbl: "TCP", v: "28ms", w: 12 },
    { lbl: "TLS", v: "44ms", w: 18 },
    { lbl: "TTFB", v: "84ms", w: 28 },
    { lbl: "DOMContentLoaded", v: "284ms", w: 62 },
    { lbl: "load", v: "412ms", w: 78 },
    { lbl: "fully-rendered", v: "984ms", w: 100 },
  ];
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Performance</span>
      </div>
      <div className="flex flex-col gap-3 px-5 py-4 font-mono text-[11.5px]">
        {timings.map((t) => (
          <div key={t.lbl} className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="text-fg-muted">{t.lbl}</span>
              <span className="mono-num text-fg">{t.v}</span>
            </div>
            <div className="h-[3px] overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-cyan/60" style={{ width: `${t.w}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StealthCard() {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Stealth mode</span>
        <span className="font-mono text-[11px] text-cyan">enabled</span>
      </div>
      <ul className="flex flex-col gap-2 px-5 py-4 font-mono text-[11.5px] text-fg-muted">
        {[
          "navigator.webdriver hidden",
          "Bypassed bot-detection on target",
          "Fingerprint randomized · Canvas + WebGL",
          "Plugins + languages spoofed",
          "Timezone matched to client region",
        ].map((s) => (
          <li key={s} className="flex items-start gap-2">
            <span className="mt-1.5 size-1 shrink-0 rounded-full bg-cyan" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function OutputDownload() {
  const out = [
    { kind: "PNG", name: "screenshot.png", size: "412 KB" },
    { kind: "HAR", name: "network.har", size: "1.2 MB" },
    { kind: "DOM", name: "dom-snapshot.html", size: "84 KB" },
  ];
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Files</span>
        <Link to="/v2/buckets" className="font-mono text-[11px] text-fg-muted hover:text-fg">/app/buckets →</Link>
      </div>
      <div className="flex flex-col">
        {out.map((o, i) => (
          <div key={o.kind} className={`flex items-center gap-3 px-5 py-3 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}>
            <span className="font-mono text-[11px] text-fg-dim">{o.kind}</span>
            <span className="flex-1 truncate font-mono text-[12px] text-fg">{o.name}</span>
            <span className="mono-num font-mono text-[11px] text-fg-muted">{o.size}</span>
            <button className="font-mono text-[11px] text-fg-muted hover:text-fg">Download</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   TEMPLATES
   ========================================================================= */

function Templates() {
  const tpls: Array<{ name: string; desc: string; tone: "cyan" | "purple" | "amber" | "green" | "blue" | "red" }> = [
    { name: "Daily competitor screenshot", desc: "Cron · capture pricing pages every morning", tone: "cyan" },
    { name: "Generate OG image from URL", desc: "Render social card on demand · cached at edge", tone: "red" },
    { name: "Scrape product price", desc: "Watch list · trigger alert on change", tone: "amber" },
    { name: "PDF receipt from HTML", desc: "Inject template + data · return application/pdf", tone: "purple" },
    { name: "Health-check rendered page", desc: "Synthetic monitor · screenshot + console + perf", tone: "green" },
    { name: "Crawl sitemap and snapshot all", desc: "Walk sitemap.xml · store one PNG per URL", tone: "blue" },
  ];
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Templates"
        title="Bootstrap a job"
        subtitle="Scheduled or on-demand rendering recipes"
        action={<a href="#" className="text-[13px] text-fg-muted hover:text-fg">Browse all →</a>}
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {tpls.map((t) => (
          <div key={t.name} className="flex flex-col gap-3 bg-surface px-5 py-5 hover:bg-surface-2">
            <div className="flex items-start justify-between gap-3">
              <span className="text-[14px] font-medium text-fg">{t.name}</span>
              <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                t.tone === "cyan" ? "bg-cyan"
                : t.tone === "purple" ? "bg-purple"
                : t.tone === "amber" ? "bg-amber"
                : t.tone === "green" ? "bg-green"
                : t.tone === "blue" ? "bg-blue"
                : "bg-red"
              }`} />
            </div>
            <p className="text-[12px] text-fg-muted">{t.desc}</p>
            <div className="mt-1 flex items-center gap-2">
              <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Preview</button>
              <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">Use template</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   API + CAPACITY
   ========================================================================= */

function ApiAndCapacity() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
      <ApiCard />
      <CapacityCard />
    </div>
  );
}

function ApiCard() {
  const langs = [
    { name: "Node", code: [
      "import { Browser } from \"@unkey/browser\";",
      "",
      "const b = new Browser({ token: process.env.UNKEY_TOKEN });",
      "const png = await b.screenshot({",
      "  url: \"https://unkey.com\",",
      "  viewport: { w: 1920, h: 1080 },",
      "  fullPage: true,",
      "});",
    ] },
    { name: "Bun", code: [] },
    { name: "Python", code: [] },
    { name: "Go", code: [] },
    { name: "REST", code: [] },
  ];
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="API"
        title="Integrate"
        subtitle="SDKs for Node, Bun, Python, Go and a REST endpoint"
        action={<Link to="/v2/api" className="text-[13px] text-fg-muted hover:text-fg">Open in API →</Link>}
      />
      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="flex gap-1 border-b border-line px-4 py-2.5 font-mono text-[11px]">
          {langs.map((l, i) => (
            <a
              key={l.name}
              href="#"
              className={`rounded px-2.5 py-0.5 ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l.name}
            </a>
          ))}
        </div>
        <pre className="overflow-x-auto bg-surface px-5 py-5 font-mono text-[12px] leading-loose">
          {langs[0].code.map((l, i) => {
            const isImport = l.startsWith("import");
            const cls = isImport ? "text-purple" : "text-fg-muted";
            return (
              <div key={i} className={cls}>
                {l || " "}
              </div>
            );
          })}
        </pre>
        <div className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-[11px] text-fg-dim">
          <span>POST /v1/browser/screenshot</span>
          <button className="text-fg-muted hover:text-fg">Copy</button>
        </div>
      </div>
    </div>
  );
}

function CapacityCard() {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Billing"
        title="Capacity"
        subtitle="Plan · Scale"
      />
      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="flex flex-col gap-3 px-5 py-5">
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">April est.</span>
            <span className="mono-num text-[28px] font-semibold tracking-tighter">$284<span className="ml-1 text-[14px] font-normal text-fg-muted">.42</span></span>
          </div>
          <div className="mt-2 flex flex-col gap-3 font-mono text-[11.5px]">
            {[
              { lbl: "Renders", v: "84,212 / 100,000", pct: 84 },
              { lbl: "Concurrent", v: "peak 38 / 47", pct: 81 },
              { lbl: "Egress", v: "62.4 / 100 GB", pct: 62 },
            ].map((x) => (
              <div key={x.lbl} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-fg-muted">{x.lbl}</span>
                  <span className="text-fg-dim">{x.v}</span>
                </div>
                <div className="h-[3px] overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${x.pct > 90 ? "bg-amber" : "bg-cyan/70"}`} style={{ width: `${x.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 border-t border-line pt-3 font-mono text-[11px] text-fg-muted">
            Overage <span className="text-fg">$0.0008</span> / render
          </div>
        </div>
        <div className="border-t border-line bg-cyan/[0.03] px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] font-medium text-fg">Reserve dedicated pool</span>
            <span className="font-mono text-[11px] text-cyan">upgrade →</span>
          </div>
          <p className="mt-1 text-[12px] text-fg-muted">No cold-starts · isolated · custom IP egress · from $1,200/mo</p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SCREEN RECORDING
   ========================================================================= */

function ScreenRecording() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Beta"
        title="Screen recording"
        subtitle="Capture full session video · timeline scrubs match console + network"
      />
      <div className="flex items-center justify-between gap-4 rounded-lg border border-purple/20 bg-purple/[0.03] px-6 py-5">
        <div className="flex flex-col gap-1">
          <div className="font-mono text-[12px] text-fg-muted">
            Stored at <Link to="/v2/cdn" className="text-fg hover:text-purple">/app/video</Link> · WebM format
          </div>
          <div className="flex items-center gap-2 font-mono text-[12px] text-fg-muted">
            <span className="size-1.5 animate-pulse rounded-full bg-red" />
            <span>recording</span>
            <span className="text-fg-dim">·</span>
            <span className="mono-num text-fg">12s</span>
          </div>
        </div>
        <button className="shrink-0 rounded-md border border-purple/40 bg-purple/[0.06] px-4 py-2 text-[12px] font-semibold text-purple hover:bg-purple/[0.10]">
          Open recording →
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   SHARED PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{children}</span>;
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-6 border-b border-line pb-4">
      <div className="flex flex-col gap-1.5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-[22px] font-semibold leading-tight tracking-tight">{title}</h2>
        {subtitle && <p className="text-[13px] text-fg-muted">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-fg-muted">{k}</span>
      <span className="truncate text-fg">{v}</span>
    </div>
  );
}
