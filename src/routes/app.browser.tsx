import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/browser")({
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
    <>
      <Header />
      <KpiStrip />
      <UseCases />
      <ActiveSessions />
      <RecentJobs />
      <ExpandedJob />
      <Templates />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <ApiCard />
        <CapacityCard />
      </div>
      <ScreenRecording />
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
          <span className="text-fg">Browser rendering</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Browser rendering</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <span className="font-mono">
            <span className="text-fg-muted">Headless Chrome at the edge</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-fg">84k</span>
            <span className="text-fg-dim"> pages rendered / 24h</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-cyan">4</span>
            <span className="text-fg-dim"> concurrent jobs</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-fg-muted">screenshot · PDF · scrape</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export jobs</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">📖 SDK</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New job</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Renders · 24h", v: "84k", delta: "↑ 18% vs prev wk", up: true, spark: "M0,18 L20,16 L40,12 L60,9 L80,6" },
    { lbl: "Avg render time", v: "1.4", unit: "s", delta: "p99 4.8s", spark: "M0,14 L20,13 L40,15 L60,12 L80,13" },
    { lbl: "Concurrent capacity", v: "47", delta: "sessions · burst 84", spark: "M0,16 L20,15 L40,14 L60,12 L80,11" },
    { lbl: "Screenshots", v: "62k", delta: "PNG · WebP · JPEG", spark: "M0,16 L20,14 L40,11 L60,9 L80,7" },
    { lbl: "PDFs", v: "18k", delta: "A4 · Letter · custom", spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Failed renders · 24h", v: "12", color: "amber" as const, delta: "0.014% failure rate", spark: "M0,18 L20,17 L40,17 L60,16 L80,15" },
    { lbl: "Browser pool", v: "2", delta: "Chromium 124 · Firefox 125", spark: "M0,16 L20,16 L40,16 L60,16 L80,16" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[10.5px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-6 w-16" viewBox="0 0 80 22">
            <path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   USE CASES
   ========================================================================= */

const USE_CASES: Array<{ name: string; desc: string; glyph: string; tone: "cyan" | "purple" | "amber" | "green" | "blue" | "red"; code: string[] }> = [
  {
    name: "Take screenshot",
    desc: "Capture a viewport or full-page PNG",
    glyph: "◐",
    tone: "cyan",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "const png = await browser.screenshot({",
      "  url: \"https://unkey.com\",",
      "  viewport: { w: 1920, h: 1080 },",
      "  fullPage: true,",
      "  format: \"png\",",
      "});",
      "await blob.put(\"shot.png\", png);",
    ],
  },
  {
    name: "Generate PDF",
    desc: "Render HTML or a URL to PDF",
    glyph: "▤",
    tone: "purple",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "const pdf = await browser.pdf({",
      "  html: invoiceTemplate(order),",
      "  format: \"A4\",",
      "  printBackground: true,",
      "  margin: { top: \"24mm\" },",
      "});",
      "return new Response(pdf);",
    ],
  },
  {
    name: "Scrape data",
    desc: "Run JS in-page · return JSON",
    glyph: "⌬",
    tone: "amber",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "const data = await browser.evaluate({",
      "  url: \"https://news.ycombinator.com\",",
      "  fn: () => [...document",
      "    .querySelectorAll(\".titleline a\")]",
      "    .slice(0, 30).map(a => a.href),",
      "});",
    ],
  },
  {
    name: "Run E2E test",
    desc: "Playwright-compatible scripts",
    glyph: "▷",
    tone: "green",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "await browser.test(async (page) => {",
      "  await page.goto(\"/login\");",
      "  await page.fill(\"#email\", \"a@b.co\");",
      "  await page.click(\"button[type=submit]\");",
      "  await page.waitForURL(\"/app\");",
      "});",
    ],
  },
  {
    name: "Capture HAR",
    desc: "Record all network activity",
    glyph: "≡",
    tone: "blue",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "const { har, screenshot } = await",
      "  browser.har({",
      "    url: \"https://app.example.com\",",
      "    waitForSelector: \"#root.loaded\",",
      "    captureResponses: true,",
      "  });",
    ],
  },
  {
    name: "Render OG image",
    desc: "Social-card from a URL or template",
    glyph: "◧",
    tone: "red",
    code: [
      "import { browser } from \"@unkey/browser\";",
      "",
      "const og = await browser.og({",
      "  template: \"blog-post\",",
      "  data: { title, author, date },",
      "  size: { w: 1200, h: 630 },",
      "});",
      "return new Response(og);",
    ],
  },
];

function UseCases() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Use cases</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Pick a starter — one API · 6 modes</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Browse all →</a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
        {USE_CASES.map((u) => (
          <div key={u.name} className="flex flex-col bg-surface px-4 py-3.5 hover:bg-surface-2">
            <div className="mb-2 flex items-center gap-2.5">
              <span
                className={`grid size-7 place-items-center rounded-md ring-1 ${
                  u.tone === "cyan"
                    ? "bg-cyan/[0.08] text-cyan ring-cyan/30"
                    : u.tone === "purple"
                    ? "bg-purple/[0.08] text-purple ring-purple/30"
                    : u.tone === "amber"
                    ? "bg-amber/[0.08] text-amber ring-amber/30"
                    : u.tone === "green"
                    ? "bg-green/[0.08] text-green ring-green/30"
                    : u.tone === "blue"
                    ? "bg-blue/[0.08] text-blue ring-blue/30"
                    : "bg-red/[0.08] text-red ring-red/30"
                }`}
              >
                <span className="font-mono text-[14px]">{u.glyph}</span>
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[12.5px] font-medium text-fg">{u.name}</div>
                <div className="truncate text-[11px] text-fg-muted">{u.desc}</div>
              </div>
              <button className="rounded-md border border-line-strong bg-surface-2 px-2 py-1 text-[10.5px] font-medium hover:bg-line">Try →</button>
            </div>
            <pre className="rounded border border-line bg-surface-2 px-2.5 py-2 font-mono text-[10px] leading-relaxed text-fg-muted">
              {u.code.map((l, i) => (
                <span key={i} className="block">
                  {l.startsWith("import") || l.startsWith("await ") || l.startsWith("const ") || l.startsWith("return") ? (
                    <>
                      <span className="text-purple">{l.split(" ")[0]}</span>
                      {l.slice(l.split(" ")[0].length)}
                    </>
                  ) : (
                    l || " "
                  )}
                </span>
              ))}
            </pre>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   ACTIVE SESSIONS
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

function ActiveSessions() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <h3 className="text-[13px] font-medium">Active sessions</h3>
          <span className="font-mono text-[11px] text-fg-muted">4 running · 47 capacity</span>
        </div>
        <Link to="/app/logs" className="text-[11px] text-fg-muted hover:text-fg">Open in logs →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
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
      ? "text-cyan border-cyan/30 bg-cyan/[0.06]"
      : s.action === "PDF"
      ? "text-purple border-purple/30 bg-purple/[0.06]"
      : s.action === "scrape"
      ? "text-amber border-amber/30 bg-amber/[0.06]"
      : "text-green border-green/30 bg-green/[0.06]";
  const browserGlyph = s.browser.startsWith("Firefox") ? "🦊" : "◉";
  return (
    <div className="flex flex-col gap-2.5 bg-surface px-5 py-4 hover:bg-surface-2">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[10px] text-fg-dim">{s.id}</span>
        <span className={`rounded border px-1.5 py-px font-mono text-[9.5px] uppercase tracking-wider ${tone}`}>{s.action}</span>
        <span className="ml-auto inline-flex items-center gap-1 font-mono text-[10px] text-cyan animate-pulse">
          <span className="size-1.5 rounded-full bg-cyan" />
          {s.elapsed}
        </span>
      </div>
      <div className="truncate font-mono text-[11.5px] text-fg">{s.url}</div>
      <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div>
          <div className="text-fg-dim uppercase tracking-wider">browser</div>
          <div className="text-fg">{browserGlyph} {s.browser}</div>
        </div>
        <div>
          <div className="text-fg-dim uppercase tracking-wider">region</div>
          <div className="text-fg">{s.region}</div>
        </div>
        <div>
          <div className="text-fg-dim uppercase tracking-wider">client ip</div>
          <div className="text-fg-muted">{s.ip}</div>
        </div>
      </div>
      {s.progress !== undefined && (
        <div>
          <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-fg-dim">
            <span>progress</span>
            <span className="mono-num text-fg-muted">{s.progress}%</span>
          </div>
          <div className="h-1 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-cyan/70" style={{ width: `${s.progress}%` }} />
          </div>
        </div>
      )}
      <pre className="overflow-hidden rounded border border-line bg-surface-2 px-2.5 py-1.5 font-mono text-[10px] leading-relaxed">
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
   RECENT JOBS TABLE
   ========================================================================= */

type JobStatus = "success" | "failed" | "cancelled" | "queued";

type Job = {
  id: string;
  action: "screenshot" | "PDF" | "scrape" | "test" | "OG-image" | "HAR";
  url: string;
  status: JobStatus;
  duration: string;
  output: string;
  owner: keyof typeof A;
  failNote?: string;
};

const JOBS: Job[] = [
  { id: "job_2xLmKf41", action: "screenshot", url: "https://app.unkey.com/dashboards/q3-roadmap", status: "success", duration: "1.2s", output: "412 KB", owner: "chronark" },
  { id: "job_2xLmKf40", action: "OG-image", url: "https://unkey.com/blog/edge-keys-v2", status: "success", duration: "0.4s", output: "84 KB", owner: "perkinsjr" },
  { id: "job_2xLmKf3z", action: "PDF", url: "https://billing.example.com/invoices/inv_8471", status: "success", duration: "3.1s", output: "284 KB", owner: "ogzhan" },
  { id: "job_2xLmKf3y", action: "scrape", url: "https://news.ycombinator.com", status: "success", duration: "1.8s", output: "12 KB", owner: "imeyer" },
  { id: "job_2xLmKf3x", action: "test", url: "https://staging.unkey.com (login flow)", status: "success", duration: "8.4s", output: "1.2 MB", owner: "flo" },
  { id: "job_2xLmKf3w", action: "screenshot", url: "https://competitor.example.com/pricing", status: "failed", duration: "11.2s", output: "—", owner: "bot", failNote: "TLS error · cert expired on target" },
  { id: "job_2xLmKf3v", action: "HAR", url: "https://app.example.com/dashboard", status: "success", duration: "4.2s", output: "2.4 MB", owner: "perkinsjr" },
  { id: "job_2xLmKf3u", action: "OG-image", url: "https://unkey.com/changelog/2026-04-29", status: "success", duration: "0.5s", output: "92 KB", owner: "mcstepp" },
  { id: "job_2xLmKf3t", action: "PDF", url: "https://docs.unkey.com/api-reference", status: "success", duration: "12.4s", output: "8.2 MB", owner: "imeyer" },
  { id: "job_2xLmKf3s", action: "screenshot", url: "https://stripe.com/pricing (full-page)", status: "cancelled", duration: "—", output: "—", owner: "chronark" },
  { id: "job_2xLmKf3r", action: "scrape", url: "https://github.com/trending", status: "success", duration: "2.1s", output: "18 KB", owner: "ogzhan" },
  { id: "job_2xLmKf3q", action: "test", url: "https://staging.unkey.com (signup flow)", status: "success", duration: "12.8s", output: "1.8 MB", owner: "flo" },
  { id: "job_2xLmKf3p", action: "screenshot", url: "https://vercel.com/dashboard", status: "queued", duration: "—", output: "—", owner: "bot" },
  { id: "job_2xLmKf3o", action: "OG-image", url: "https://unkey.com/blog/postmortem-2026-04-21", status: "success", duration: "0.4s", output: "78 KB", owner: "perkinsjr" },
];

function RecentJobs() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recent jobs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 of 84,212 · click any row to inspect</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
          {[
            ["all", "84.2k", true],
            ["screenshot", "62k"],
            ["pdf", "18k"],
            ["scrape", "3.1k"],
            ["test", "812"],
            ["failed", "12"],
          ].map(([l, n, a]) => (
            <a
              key={l as string}
              href="#"
              className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l as string}
              <span className="text-fg-dim">{n as string}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-[140px_100px_1fr_90px_80px_80px_46px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>job id</span>
        <span>action</span>
        <span>target url</span>
        <span>status</span>
        <span className="text-right">duration</span>
        <span className="text-right">output</span>
        <span className="text-right">owner</span>
      </div>
      {JOBS.map((j) => <JobRow key={j.id} j={j} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">14</strong> of 84,212 jobs · last 24h</span>
        <span className="font-mono text-[10px] text-fg-dim">retention · 7 days · output stored in /app/buckets</span>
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
    <div className="grid grid-cols-[140px_100px_1fr_90px_80px_80px_46px] items-center gap-3 border-t border-line px-4 py-2 text-[11.5px] hover:bg-surface-2">
      <span className="truncate font-mono text-[10.5px] text-fg-dim">{j.id}</span>
      <span className={`font-mono text-[10.5px] ${aTone}`}>{j.action}</span>
      <span className="min-w-0">
        <span className="block truncate font-mono text-[11px] text-fg-muted">{j.url}</span>
        {j.failNote && <span className="truncate font-mono text-[10px] text-red">↳ {j.failNote}</span>}
      </span>
      <span className={`font-mono text-[10.5px] ${sTone}`}>● {j.status}</span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{j.duration}</span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{j.output}</span>
      <span className="flex justify-end">
        <img src={A[j.owner]} alt={j.owner} title={j.owner} />
      </span>
    </div>
  );
}

/* =========================================================================
   EXPANDED JOB
   ========================================================================= */

function ExpandedJob() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
          <span className="text-[13px] font-medium">job_2xLmKf41 · screenshot</span>
          <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] text-cyan">expanded</span>
          <span className="ml-3 truncate font-mono text-[10.5px] text-fg-muted">https://app.unkey.com/dashboards/q3-roadmap</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Replay</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Download</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">collapse</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-surface">
          <ScreenshotPreview />
          <ConsoleOutput />
          <NetworkRequests />
        </div>
        <div className="flex flex-col gap-px bg-line">
          <JobConfig />
          <PerformanceCard />
          <StealthCard />
          <OutputDownload />
          <ReplayCard />
        </div>
      </div>
    </section>
  );
}

function ScreenshotPreview() {
  return (
    <div className="border-b border-line">
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3">
        <span className="text-[13px] font-medium">Output preview</span>
        <span className="font-mono text-[10.5px] text-fg-muted">screenshot.png · 1920×4218 · 412 KB</span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">stored in <Link to="/app/buckets" className="text-fg-muted hover:text-fg">/app/buckets/browser-renders</Link></span>
      </div>
      <div className="relative h-[260px] overflow-hidden bg-surface-2">
        <div className="absolute inset-0 [background:linear-gradient(135deg,rgba(34,211,238,0.18)_0%,rgba(192,132,252,0.12)_50%,rgba(96,165,250,0.18)_100%)]" />
        <div className="absolute inset-0 [background:repeating-linear-gradient(0deg,transparent_0,transparent_31px,rgba(255,255,255,0.04)_31px,rgba(255,255,255,0.04)_32px)]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <div className="rounded-md border border-fg/20 bg-surface/70 px-4 py-2 backdrop-blur">
            <span className="font-mono text-[12px] font-medium text-fg">Screenshot</span>
          </div>
          <span className="mono-num font-mono text-[10.5px] text-fg-muted">1920 × 4218 · full-page · scrolled to bottom</span>
        </div>
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="size-2.5 rounded-full bg-red/60" />
          <span className="size-2.5 rounded-full bg-amber/60" />
          <span className="size-2.5 rounded-full bg-green/60" />
        </div>
        <div className="absolute right-3 top-3 rounded border border-line-strong bg-surface/80 px-2 py-px font-mono text-[10px] text-fg-muted backdrop-blur">
          1920×1080 viewport · 4218px doc height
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
    <div className="border-b border-line">
      <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="text-[12.5px] font-medium">Browser console</span>
          <span className="font-mono text-[10.5px] text-fg-muted">10 entries · 0 errors</span>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px] font-mono text-[10px]">
          {["all", "log", "warn", "err"].map((l, i) => (
            <a key={l} href="#" className={`rounded px-1.5 py-px ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{l}</a>
          ))}
        </div>
      </div>
      <pre className="overflow-x-auto bg-surface px-5 py-3 font-mono text-[10.5px] leading-relaxed">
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
            <div key={i} className="grid grid-cols-[60px_60px_1fr] gap-2">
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
  const reqs: Array<{ url: string; method: string; status: number | "blocked"; type: string; size: string; dur: string; thirdParty?: boolean; blocked?: boolean }> = [
    { url: "/dashboards/q3-roadmap", method: "GET", status: 200, type: "document", size: "12 KB", dur: "84ms" },
    { url: "/_next/static/chunks/main.js", method: "GET", status: 200, type: "script", size: "184 KB", dur: "112ms" },
    { url: "/_next/static/chunks/charts.js", method: "GET", status: 200, type: "script", size: "342 KB", dur: "208ms" },
    { url: "fonts.googleapis.com/css2?Inter", method: "GET", status: 200, type: "stylesheet", size: "8 KB", dur: "44ms", thirdParty: true },
    { url: "googletagmanager.com/gtag/js", method: "GET", status: "blocked", type: "script", size: "—", dur: "—", thirdParty: true, blocked: true },
    { url: "/api/dashboards/q3-roadmap", method: "GET", status: 200, type: "fetch", size: "84 KB", dur: "184ms" },
    { url: "/api/live (websocket)", method: "GET", status: 101, type: "ws", size: "—", dur: "12ms" },
    { url: "intercom.io/messenger.js", method: "GET", status: "blocked", type: "script", size: "—", dur: "—", thirdParty: true, blocked: true },
    { url: "avatars.githubusercontent.com/u/18246773", method: "GET", status: 200, type: "image", size: "8 KB", dur: "32ms", thirdParty: true },
    { url: "clickhouse.unkey.dev/query", method: "POST", status: 200, type: "fetch", size: "12 KB", dur: "41ms" },
    { url: "sentry.io/api/3/envelope", method: "POST", status: "blocked", type: "fetch", size: "—", dur: "—", thirdParty: true, blocked: true },
    { url: "/_next/image?url=hero.png&w=1920", method: "GET", status: 200, type: "image", size: "84 KB", dur: "62ms" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="text-[12.5px] font-medium">Network requests</span>
          <span className="font-mono text-[10.5px] text-fg-muted">12 of 28 · 3 blocked · 4 third-party</span>
        </div>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">↓ HAR</a>
      </div>
      <div className="grid grid-cols-[1fr_50px_60px_70px_60px_60px] gap-2 border-b border-line bg-surface-2 px-5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>url</span>
        <span>method</span>
        <span className="text-right">status</span>
        <span>type</span>
        <span className="text-right">size</span>
        <span className="text-right">duration</span>
      </div>
      {reqs.map((r, i) => {
        const sCls = r.blocked ? "text-fg-dim" : typeof r.status === "number" && r.status >= 400 ? "text-red" : "text-green";
        return (
          <div
            key={i}
            className={`grid grid-cols-[1fr_50px_60px_70px_60px_60px] items-center gap-2 border-t border-line px-5 py-1 font-mono text-[10.5px] hover:bg-surface-2 ${
              r.thirdParty ? "bg-amber/[0.02]" : ""
            }`}
          >
            <span className="flex items-center gap-1.5 truncate">
              {r.thirdParty && <span className="size-1 shrink-0 rounded-full bg-amber" />}
              <span className={`truncate ${r.blocked ? "text-fg-dim line-through" : "text-fg-muted"}`}>{r.url}</span>
            </span>
            <span className="text-fg-muted">{r.method}</span>
            <span className={`text-right ${sCls}`}>{r.status}</span>
            <span className="text-fg-dim">{r.type}</span>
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
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Job config</h4>
      <div className="space-y-1.5 font-mono text-[10.5px]">
        <KV k="URL" v="app.unkey.com/dashboards/q3-roadmap" />
        <KV k="Viewport" v="1920 × 1080" />
        <KV k="Full page" v="✓ enabled" />
        <KV k="Wait selector" v="#root.loaded" />
        <KV k="Wait timeout" v="8000 ms" />
        <KV k="Block resources" v="3rd-party trackers · ads" />
      </div>
      <div className="mt-3 border-t border-line pt-2.5">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">user agent</div>
        <div className="truncate font-mono text-[10px] text-fg-muted">Mozilla/5.0 (X11; Linux x86_64) UnkeyBrowser/1.4 Chromium/124</div>
      </div>
      <div className="mt-3 border-t border-line pt-2.5">
        <div className="mb-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>cookies</span>
          <span className="text-fg-dim">4 set</span>
        </div>
        <div className="space-y-1 font-mono text-[10px]">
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
      <div className="mt-3 border-t border-line pt-2.5">
        <div className="mb-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>headers</span>
          <span className="text-fg-dim">3 custom</span>
        </div>
        <div className="space-y-1 font-mono text-[10px]">
          {[
            ["X-Browser-Job", "job_2xLmKf41"],
            ["Accept-Language", "en-US,en;q=0.9"],
            ["X-Render-Trace", "trace_8nR2…"],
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
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Performance</h4>
      <div className="space-y-2 font-mono text-[10.5px]">
        {timings.map((t) => (
          <div key={t.lbl}>
            <div className="mb-0.5 flex items-center justify-between">
              <span className="text-fg-muted">{t.lbl}</span>
              <span className="mono-num text-fg">{t.v}</span>
            </div>
            <div className="h-1 overflow-hidden rounded bg-surface-2">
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
    <div className="bg-surface px-5 py-4">
      <div className="mb-3 flex items-center gap-2">
        <h4 className="text-[12px] font-semibold">Stealth mode</h4>
        <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9.5px] uppercase tracking-wider text-cyan">enabled</span>
      </div>
      <ul className="space-y-1.5 text-[10.5px] text-fg-muted">
        {[
          "navigator.webdriver hidden",
          "Bypassed bot-detection on target",
          "Fingerprint randomized · Canvas + WebGL",
          "Plugins + languages spoofed",
          "Timezone matched to client region",
        ].map((s) => (
          <li key={s} className="flex items-start gap-1.5">
            <span className="mt-0.5 size-1 shrink-0 rounded-full bg-cyan" />
            <span className="font-mono">{s}</span>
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
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Output</h4>
        <Link to="/app/buckets" className="font-mono text-[10px] text-fg-muted hover:text-fg">/app/buckets →</Link>
      </div>
      <div className="space-y-1.5">
        {out.map((o) => (
          <div key={o.kind} className="flex items-center gap-2 rounded border border-line bg-surface-2 px-2.5 py-1.5">
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">{o.kind}</span>
            <span className="flex-1 truncate font-mono text-[10.5px] text-fg">{o.name}</span>
            <span className="mono-num font-mono text-[10px] text-fg-muted">{o.size}</span>
            <button className="font-mono text-[10px] text-fg-dim hover:text-fg">↓</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReplayCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-2 text-[12px] font-semibold">Replay</h4>
      <p className="mb-3 text-[10.5px] text-fg-muted">Re-run with the same config or modify and dispatch.</p>
      <div className="flex gap-2">
        <button className="flex-1 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">↻ Same</button>
        <button className="flex-1 rounded-md border border-fg bg-fg px-2.5 py-1.5 text-[11px] font-semibold text-canvas">Modify →</button>
      </div>
    </div>
  );
}

/* =========================================================================
   TEMPLATES
   ========================================================================= */

function Templates() {
  const tpls: Array<{ name: string; desc: string; tone: "cyan" | "purple" | "amber" | "green" | "blue" | "red"; glyph: string }> = [
    { name: "Daily competitor screenshot", desc: "Cron · capture pricing pages every morning", tone: "cyan", glyph: "◐" },
    { name: "Generate OG image from URL", desc: "Render social card on demand · cached at edge", tone: "red", glyph: "◧" },
    { name: "Scrape product price", desc: "Watch list · trigger alert on change", tone: "amber", glyph: "⌬" },
    { name: "PDF receipt from HTML", desc: "Inject template + data · return application/pdf", tone: "purple", glyph: "▤" },
    { name: "Health-check rendered page", desc: "Synthetic monitor · screenshot + console + perf", tone: "green", glyph: "✓" },
    { name: "Crawl sitemap and snapshot all", desc: "Walk sitemap.xml · store one PNG per URL", tone: "blue", glyph: "◰" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Templates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Bootstrap a scheduled or on-demand rendering job</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Browse all →</a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        {tpls.map((t) => (
          <div key={t.name} className="bg-surface px-5 py-4 hover:bg-surface-2">
            <div className="flex items-center gap-2">
              <span
                className={`grid size-7 place-items-center rounded-md ring-1 ${
                  t.tone === "cyan"
                    ? "bg-cyan/[0.08] text-cyan ring-cyan/30"
                    : t.tone === "purple"
                    ? "bg-purple/[0.08] text-purple ring-purple/30"
                    : t.tone === "amber"
                    ? "bg-amber/[0.08] text-amber ring-amber/30"
                    : t.tone === "green"
                    ? "bg-green/[0.08] text-green ring-green/30"
                    : t.tone === "blue"
                    ? "bg-blue/[0.08] text-blue ring-blue/30"
                    : "bg-red/[0.08] text-red ring-red/30"
                }`}
              >
                <span className="font-mono text-[14px]">{t.glyph}</span>
              </span>
              <span className="text-[12.5px] font-medium text-fg">{t.name}</span>
            </div>
            <p className="mt-2 text-[11px] text-fg-muted">{t.desc}</p>
            <div className="mt-3 flex items-center gap-2">
              <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Preview</button>
              <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Use template</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   API CARD
   ========================================================================= */

function ApiCard() {
  const langs = [
    { name: "Node", glyph: "JS", code: [
      "import { Browser } from \"@unkey/browser\";",
      "",
      "const b = new Browser({ token: process.env.UNKEY_TOKEN });",
      "const png = await b.screenshot({",
      "  url: \"https://unkey.com\",",
      "  viewport: { w: 1920, h: 1080 },",
      "  fullPage: true,",
      "});",
    ] },
    { name: "Bun", glyph: "🥟", code: [
      "import { Browser } from \"@unkey/browser\";",
      "",
      "const b = new Browser({ token: Bun.env.UNKEY_TOKEN });",
      "const pdf = await b.pdf({",
      "  html: invoiceTemplate(order),",
      "  format: \"A4\",",
      "});",
    ] },
    { name: "Python", glyph: "🐍", code: [
      "from unkey_browser import Browser",
      "",
      "b = Browser(token=os.environ[\"UNKEY_TOKEN\"])",
      "data = b.scrape(",
      "  url=\"https://news.ycombinator.com\",",
      "  fn=\"() => [...$$('.titleline a')].map(a => a.href)\",",
      ")",
    ] },
    { name: "Go", glyph: "🐹", code: [
      "import \"github.com/unkeyed/browser-go\"",
      "",
      "b := browser.New(os.Getenv(\"UNKEY_TOKEN\"))",
      "png, err := b.Screenshot(ctx, &browser.Shot{",
      "    URL: \"https://unkey.com\",",
      "    FullPage: true,",
      "})",
    ] },
    { name: "REST", glyph: "≡", code: [
      "curl -X POST https://api.unkey.dev/v1/browser/screenshot \\",
      "  -H \"Authorization: Bearer $UNKEY_TOKEN\" \\",
      "  -d '{",
      "    \"url\": \"https://unkey.com\",",
      "    \"viewport\": { \"w\": 1920, \"h\": 1080 },",
      "    \"fullPage\": true",
      "  }'",
    ] },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">API</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">SDK + REST · 5 languages</div>
        </div>
        <Link to="/app/api" className="text-[11px] text-fg-muted hover:text-fg">Open in API →</Link>
      </div>
      <div className="flex gap-1 border-b border-line bg-surface-2 px-3 py-2 font-mono text-[10px]">
        {langs.map((l, i) => (
          <a
            key={l.name}
            href="#"
            className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 ${i === 0 ? "bg-surface text-fg" : "text-fg-muted"}`}
          >
            <span>{l.glyph}</span>
            <span>{l.name}</span>
          </a>
        ))}
      </div>
      <pre className="overflow-x-auto bg-surface px-5 py-4 font-mono text-[11px] leading-relaxed">
        {langs[0].code.map((l, i) => {
          const isImport = l.startsWith("import");
          const isConst = l.startsWith("const ");
          const cls = isImport ? "text-purple" : isConst ? "text-fg-muted" : "text-fg-muted";
          return (
            <div key={i} className={cls}>
              {l || " "}
            </div>
          );
        })}
      </pre>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2 font-mono text-[10px] text-fg-dim">
        <span>POST /v1/browser/screenshot</span>
        <button className="rounded border border-line-strong bg-surface px-2 py-px hover:bg-line">⎘ copy</button>
      </div>
    </div>
  );
}

/* =========================================================================
   CAPACITY / COST
   ========================================================================= */

function CapacityCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Capacity & cost</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Plan · Scale · billed monthly</div>
      </div>
      <div className="px-5 py-4">
        <div className="mb-3 flex items-baseline justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">est · April invoice</span>
          <span className="mono-num text-[24px] font-semibold tracking-tighter">$284<span className="ml-1 text-[12px] font-normal text-fg-muted">.42</span></span>
        </div>
        <div className="space-y-2 font-mono text-[10.5px]">
          {[
            { lbl: "Renders included", v: "100,000 / mo", used: "84,212", pct: 84 },
            { lbl: "Concurrent sessions", v: "47 included", used: "peak 38", pct: 81 },
            { lbl: "Output egress", v: "100 GB / mo", used: "62.4 GB", pct: 62 },
          ].map((x) => (
            <div key={x.lbl}>
              <div className="mb-0.5 flex items-center justify-between">
                <span className="text-fg-muted">{x.lbl}</span>
                <span className="text-fg-dim">{x.used} / {x.v}</span>
              </div>
              <div className="h-1 overflow-hidden rounded bg-surface-2">
                <span className={`block h-full ${x.pct > 90 ? "bg-amber" : "bg-cyan/70"}`} style={{ width: `${x.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 border-t border-line pt-3 font-mono text-[10.5px] text-fg-muted">
          overage · <span className="text-fg">$0.0008</span> / render after included
        </div>
      </div>
      <div className="border-t border-line bg-cyan/[0.03] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan" />
          <span className="text-[12px] font-medium text-fg">Reserve dedicated browser pool</span>
          <span className="ml-auto rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9.5px] uppercase tracking-wider text-cyan">upgrade</span>
        </div>
        <p className="mt-1 text-[11px] text-fg-muted">No cold-starts · isolated · custom IP egress · from $1,200/mo</p>
      </div>
    </div>
  );
}

/* =========================================================================
   SCREEN RECORDING
   ========================================================================= */

function ScreenRecording() {
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-purple/20 bg-purple/[0.03] px-5 py-4">
      <div className="flex items-center gap-3">
        <span className="grid size-7 place-items-center rounded-md border border-purple/40 bg-purple/[0.06]">
          <span className="font-mono text-xs text-purple">▶</span>
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-medium">Screen recording</span>
            <span className="rounded-full border border-purple/30 bg-purple/[0.04] px-2 py-px font-mono text-[9px] uppercase tracking-wider text-purple">beta</span>
          </div>
          <div className="mt-1 font-mono text-[11px] text-fg-muted">
            Capture full session video · WebM · stored at <Link to="/app/cdn" className="text-fg hover:text-purple">/app/video</Link> · scrub timeline matches console + network
          </div>
        </div>
        <div className="flex items-center gap-2 rounded border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[10px] text-fg-muted">
          <span className="size-1.5 animate-pulse rounded-full bg-red" />
          <span>rec</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">12s</span>
        </div>
        <button className="shrink-0 rounded-md border border-purple/40 bg-purple/[0.06] px-3 py-1.5 text-[11px] font-semibold text-purple hover:bg-purple/[0.10]">
          Open recording →
        </button>
      </div>
    </section>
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
