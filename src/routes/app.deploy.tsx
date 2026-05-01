import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/deploy")({
  component: DeployDetail,
});

function DeployDetail() {
  return (
    <>
      <Breadcrumb />
      <Hero />
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_340px]">
        <div className="flex min-w-0 flex-col gap-4">
          <BuildLog />
          <RequestTail />
        </div>
        <aside className="flex flex-col gap-3.5">
          <SourceCard />
          <Resources />
          <Traffic />
          <EnvVars />
          <LinkedResources />
          <History />
        </aside>
      </div>
    </>
  );
}

function Breadcrumb() {
  return (
    <div className="mb-4 flex items-center gap-2 text-[13px] text-fg-muted">
      <Link to="/app">Workspace</Link>
      <span className="text-fg-dim">/</span>
      <Link to="/app/deploys">Deployments</Link>
      <span className="text-fg-dim">/</span>
      <span className="text-fg">auth-api</span>
      <span className="text-fg-dim">/</span>
      <span className="font-mono text-xs text-fg">v1.42.3</span>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative mb-3.5 overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-surface-2 to-surface">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(52,211,153,0.07),transparent_45%)]" />
      <div className="relative flex flex-wrap items-start justify-between gap-6 border-b border-line px-7 py-5">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-50" />
              <span className="relative inline-flex size-2.5 rounded-full bg-green ring-4 ring-green/15 [box-shadow:0_0_12px_rgba(52,211,153,0.6)]" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-fg-muted">Live in</span>
            <span className="text-base text-fg-muted tracking-tight">production</span>
            <span className="font-mono text-[28px] font-semibold tracking-tighter text-fg">v1.42.3</span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">Hono</span>
            <a href="https://auth-api.chronark.unkey.app" className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[13px] text-fg hover:bg-surface-2">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-fg-muted">
                <path d="M7.775 3.275a.75.75 0 0 0 1.06 1.06l1.25-1.25a2 2 0 1 1 2.83 2.83l-2.5 2.5a2 2 0 0 1-2.83 0 .75.75 0 0 0-1.06 1.06 3.5 3.5 0 0 0 4.95 0l2.5-2.5a3.5 3.5 0 0 0-4.95-4.95l-1.25 1.25Zm-4.69 9.64a2 2 0 0 1 0-2.83l2.5-2.5a2 2 0 0 1 2.83 0 .75.75 0 0 0 1.06-1.06 3.5 3.5 0 0 0-4.95 0l-2.5 2.5a3.5 3.5 0 0 0 4.95 4.95l1.25-1.25a.75.75 0 0 0-1.06-1.06l-1.25 1.25a2 2 0 0 1-2.83 0Z" />
              </svg>
              auth-api.chronark.unkey.app
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M7 7h10v10" /></svg>
            </a>
            <button className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-2 px-2 py-1 text-[11px] text-fg-muted hover:bg-line">
              <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z" /><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" /></svg>
              Copy
            </button>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-fg-muted">
            promoted from <Branch>main</Branch> <Sha>a3f1c2d</Sha>
            <span className="text-fg">feat(jwt): rotate signing keys with overlap window</span>
            <span>·</span>
            by <img className="mx-0.5 size-4 rounded-full border border-white/10" src="https://avatars.githubusercontent.com/u/18246773?v=4" alt="" /> chronark
            <span>·</span> 14m ago
            <span>·</span> built in <strong className="font-mono text-[11px] text-fg">52s</strong>
            <span>·</span> rolled out in <strong className="font-mono text-[11px] text-fg">2.7s</strong>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Btn ghost>
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="text-fg-muted"><path d="M3 1v14h10V1H3Zm1 1h8v12H4V2Zm1 2h6v1H5V4Zm0 2h6v1H5V6Zm0 2h4v1H5V8Z" /></svg>
            Logs
          </Btn>
          <Btn ghost>↶ Rollback</Btn>
          <Btn>↑ Promote staging-rc.4</Btn>
        </div>
      </div>
      <Metrics />
      <Regions />
    </section>
  );
}

function Branch({ children }: { children: React.ReactNode }) {
  return <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg">{children}</span>;
}

function Sha({ children }: { children: React.ReactNode }) {
  return <span className="rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-muted">{children}</span>;
}

function Btn({ children, ghost = false }: { children: React.ReactNode; ghost?: boolean }) {
  return (
    <button className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${ghost ? "border border-line-strong bg-surface text-fg hover:bg-surface-2" : "border border-fg bg-fg text-canvas hover:bg-fg/90 font-semibold"}`}>{children}</button>
  );
}

function Metrics() {
  const m = [
    { lbl: "Throughput", v: "2,184", unit: " req/s", delta: "+12.4% vs 24h avg", up: true, spark: "M0,22 L8,20 L16,21 L24,18 L32,17 L40,15 L48,12 L56,11 L64,9 L72,7 L80,6" },
    { lbl: "p99 latency", v: "42", unit: "ms", delta: "↓ 3ms vs v1.42.2", up: true, spark: "M0,8 L8,9 L16,10 L24,11 L32,10 L40,12 L48,11 L56,13 L64,12 L72,14 L80,15" },
    { lbl: "Error rate", v: "0.04", unit: "%", delta: "12 of 28,491 in last 1m", spark: "M0,18 L8,17 L16,18 L24,17 L32,18 L40,16 L48,17 L56,18 L64,17 L72,18 L80,17" },
    { lbl: "Cold start p99", v: "118", unit: "ms", delta: "ap-south-1 247ms · degraded", color: "amber" as const, spark: "M0,12 L8,14 L16,12 L24,14 L32,13 L40,18 L48,16 L56,18 L64,17 L72,20 L80,18" },
  ];
  return (
    <div className="relative grid grid-cols-2 lg:grid-cols-4 border-b border-line">
      {m.map((x, i) => (
        <div key={x.lbl} className={`relative flex flex-col gap-1.5 px-5 py-4 ${i < m.length - 1 ? "border-r border-line" : ""}`}>
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}<span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-dim"}`}>{x.delta}</span>
          <svg className="absolute bottom-3.5 right-4 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </div>
      ))}
    </div>
  );
}

function Regions() {
  const regions = [
    { name: "us-east-1", city: "IAD", rps: "984", p99: "38", instances: "3", cpu: "44%", pattern: [0,0,1,0,1,0,1,1,0,1,0,1,1,1,0,1,1,1,1,1] },
    { name: "eu-west-1", city: "LHR", rps: "612", p99: "44", instances: "2", cpu: "39%", pattern: [0,1,0,0,1,0,1,0,1,1,0,1,0,1,1,0,1,1,0,1] },
    { name: "ap-south-1", city: "BOM", rps: "412", p99: "82", instances: "2", cpu: "71%", amber: true, pattern: [1,1,1,1,0,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1] },
    { name: "sa-east-1", city: "GRU", rps: "176", p99: "94", instances: "1", cpu: "32%", pattern: [0,0,1,0,1,0,1,0,0,1,1,0,1,0,1,1,0,1,0,1] },
  ];
  return (
    <div className="grid grid-cols-1 gap-2.5 px-7 py-4 md:grid-cols-2 lg:grid-cols-4">
      {regions.map((r) => (
        <div key={r.name} className="rounded-xl border border-line bg-surface px-4 py-3.5">
          <div className="mb-1 flex items-center gap-2">
            <span className={`size-1.5 rounded-full ${r.amber ? "bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]" : "bg-fg-muted"}`} />
            <span className="font-mono text-xs font-medium text-fg">{r.name}</span>
            <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">{r.city}</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-x-3.5 gap-y-1 font-mono text-[11px] text-fg-muted">
            <span><span className="text-fg">{r.rps}</span> req/s</span>
            <span className={r.amber ? "text-amber" : ""}><span className={r.amber ? "text-amber" : "text-fg"}>{r.p99}</span>ms p99</span>
            <span><span className="text-fg">{r.instances}</span> instance{r.instances === "1" ? "" : "s"}</span>
            <span className={r.amber ? "text-amber" : ""}><span className={r.amber ? "text-amber" : "text-fg"}>{r.cpu}</span> cpu</span>
          </div>
          <div className="mt-2.5 flex h-[18px] items-end gap-0.5">
            {r.pattern.map((hi, i) => (
              <span key={i} className={`min-h-[2px] flex-1 rounded-[1px] ${hi ? (r.amber ? "bg-amber/60" : "bg-fg-muted") : "bg-fg-dim"}`} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const LOG_LINES: Array<[string, string, "step" | "ok" | "warn" | "info", string]> = [
  ["10:36:14", "▸", "step", "Cloning chronark/auth-api at a3f1c2d from main..."],
  ["10:36:16", "▸", "step", "Detected framework: Hono · runtime: Bun 1.1.34"],
  ["10:36:17", "▸", "step", "Restoring node_modules cache (key: bun-lock-89f3a)"],
  ["10:36:19", "✓", "ok", "Cache hit · 412 packages restored in 1.8s"],
  ["10:36:20", "▸", "step", "bun install --frozen-lockfile"],
  ["10:36:23", "✓", "ok", "Resolved 14 new packages · 0 lockfile drift · 2.7s"],
  ["10:36:24", "▸", "step", "Running typecheck · tsc --noEmit"],
  ["10:36:31", "✓", "ok", "TypeScript · 142 files · 0 errors"],
  ["10:36:32", "▸", "step", "bun test · 184 specs"],
  ["10:36:38", "✓", "ok", "184 tests passed in 5.8s · 0 failures · coverage 92.1%"],
  ["10:36:39", "▸", "step", "Building · bun build src/index.ts --target=bun --minify"],
  ["10:36:42", "✓", "ok", "Bundle complete · 412 KB · 38 modules · 2.4s"],
  ["10:36:43", "▸", "step", "Building OCI image · linux/amd64,arm64"],
  ["10:36:54", "✓", "ok", "auth-api:v1.42.3 · 84 MB · ghcr.io/chronark/auth-api"],
  ["10:36:56", "▸", "step", "Pushing to 4 regions..."],
  ["10:37:01", "✓", "ok", "us-east-1 · 38ms cold start · health passed"],
  ["10:37:04", "✓", "ok", "eu-west-1 · 44ms cold start · health passed"],
  ["10:37:07", "!", "warn", "ap-south-1 · 247ms cold start · degraded but healthy"],
  ["10:37:09", "✓", "ok", "sa-east-1 · 94ms cold start · health passed"],
  ["10:37:11", "✓", "ok", "Health check passed: 4/4 regions · ready to serve"],
  ["10:37:13", "▸", "step", "Rolling traffic shift: v1.42.2 → v1.42.3"],
  ["10:37:13", "", "step", "  10% → 25% → 50% → 75% → 100% (2.7s total)"],
  ["10:37:16", "✓", "ok", "Traffic shift complete · v1.42.2 draining"],
  ["10:37:18", "✓", "info", "Build complete · live at auth-api.chronark.unkey.app · 52s end-to-end"],
];

function BuildLog() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-line-strong" />)}
        </div>
        <span className="font-mono text-xs text-fg-muted"><strong className="font-medium text-fg">build</strong> · a3f1c2d · linux/amd64,arm64</span>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">52s · 412 packages · 142 files</span>
      </div>
      <div className="max-h-[460px] overflow-y-auto px-5 py-4 font-mono text-xs leading-[1.85] text-fg-muted">
        {LOG_LINES.map(([ts, glyph, kind, text], i) => (
          <span key={i} className="block">
            <span className="mr-3 text-fg-dim select-none">{ts}</span>
            <span className={`mr-1.5 inline-block w-3 ${kind === "ok" ? "text-green" : kind === "warn" ? "text-amber" : "text-fg-dim"}`}>{glyph}</span>
            <span className={kind === "ok" ? "text-green" : kind === "warn" ? "text-amber" : kind === "info" ? "text-fg" : "text-fg-muted"}>{text}</span>
          </span>
        ))}
      </div>
      <div className="flex items-center gap-4 border-t border-line bg-surface-2 px-4 py-2.5 text-xs text-fg-muted">
        <span className="text-green">✓ Build succeeded</span>
        <span>·</span><span>52s</span>
        <span>·</span><span>4 of 4 regions healthy</span>
        <span className="ml-auto">
          <a href="#" className="text-fg-muted hover:text-fg">Download log</a>
          {" · "}
          <a href="#" className="text-fg-muted hover:text-fg">Open in shell</a>
        </span>
      </div>
    </div>
  );
}

const REQ_LINES: Array<[string, string, string, string, string, string, string]> = [
  ["GET", "/v1/me", "200", "8ms", "us-east-1", "147.182.231.4", "now"],
  ["POST", "/v1/auth/login", "200", "47ms", "eu-west-1", "203.0.113.42", "now"],
  ["GET", "/v1/sessions", "200", "11ms", "us-east-1", "147.182.231.7", "1s"],
  ["POST", "/v1/auth/refresh", "200", "14ms", "us-east-1", "147.182.231.4", "1s"],
  ["GET", "/v1/me", "401", "4ms", "ap-south-1", "180.149.234.12", "1s"],
  ["GET", "/v1/users/u_8nR2Tq", "200", "18ms", "us-east-1", "147.182.231.4", "2s"],
  ["POST", "/v1/auth/login", "200", "52ms", "eu-west-1", "203.0.113.99", "2s"],
  ["GET", "/v1/me", "200", "9ms", "us-east-1", "147.182.231.4", "2s"],
  ["DELETE", "/v1/sessions/s_8nR2T", "204", "22ms", "us-east-1", "147.182.231.4", "3s"],
  ["POST", "/v1/auth/login", "503", "247ms", "ap-south-1", "180.149.234.18", "3s"],
  ["GET", "/v1/me", "200", "9ms", "us-east-1", "147.182.231.4", "3s"],
  ["POST", "/v1/auth/sso/google", "200", "84ms", "us-east-1", "147.182.231.7", "4s"],
];

function RequestTail() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <div className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-line-strong" />)}</div>
        <span className="relative flex size-2 ml-1">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="font-mono text-xs text-fg-muted"><strong className="font-medium text-fg">live requests</strong> · auth-api.chronark.unkey.app · 2,184 req/s</span>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">filter: all · region: all</span>
      </div>
      <div className="grid grid-cols-[70px_1fr_60px_80px_90px_120px_60px] gap-3 border-b border-line px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>method</span><span>path</span><span>status</span><span className="text-right">latency</span><span>region</span><span>ip</span><span className="text-right">ago</span>
      </div>
      {REQ_LINES.map(([method, path, status, latency, region, ip, when], i) => {
        const sCls = status.startsWith("2") ? "text-fg" : status.startsWith("4") ? "text-amber" : "text-red";
        return (
          <div key={i} className="grid grid-cols-[70px_1fr_60px_80px_90px_120px_60px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11.5px] text-fg-muted hover:bg-surface-2">
            <span className="text-[10px] text-fg">{method}</span>
            <span className="truncate text-fg">{path}</span>
            <span className={`font-medium ${sCls}`}>{status}</span>
            <span className="mono-num text-right text-fg-muted">{latency}</span>
            <span className="text-fg-dim">{region}</span>
            <span className="truncate text-fg-dim">{ip}</span>
            <span className="mono-num text-right text-fg-dim">{when}</span>
          </div>
        );
      })}
      <div className="flex items-center gap-3 border-t border-line bg-surface-2 px-4 py-2.5 text-xs text-fg-muted">
        <Link to="/app/logs" className="text-fg-muted hover:text-fg">Open full log explorer →</Link>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">paused on hover</span>
      </div>
    </div>
  );
}

function SideCard({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-4">
      <h4 className="mb-3 flex items-center justify-between font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
        {title}{action}
      </h4>
      {children}
    </div>
  );
}

function SourceCard() {
  return (
    <SideCard title="Source" action={<a href="#" className="font-sans text-xs font-normal text-fg-muted hover:text-fg">View commit →</a>}>
      <div className="mb-2.5 text-[13px] leading-snug text-fg">feat(jwt): rotate signing keys with overlap window</div>
      <div className="mb-2.5 flex items-center gap-2 text-xs text-fg-muted">
        <img className="size-[18px] rounded-full border border-white/10" src="https://avatars.githubusercontent.com/u/18246773?v=4" alt="" />
        <strong className="font-medium text-fg">chronark</strong> committed today, 10:36
      </div>
      {[
        ["repo", "chronark/auth-api"],
        ["branch", "main"],
        ["commit", "a3f1c2d"],
        ["parent", "f1e8c3b · v1.42.2"],
        ["pr", "#179"],
        ["files", "12 changed · +218 / −47"],
      ].map(([k, v]) => (
        <div key={k} className="grid grid-cols-[60px_1fr] gap-2 border-t border-line py-1.5 text-xs">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{k}</span>
          <span className="break-all font-mono text-[11px] text-fg">{v}</span>
        </div>
      ))}
      <div className="mt-2.5 flex justify-between text-[11px] text-fg-muted">
        <a href="#" className="hover:text-fg">View diff</a>
        <a href="#" className="hover:text-fg">Open on GitHub →</a>
      </div>
    </SideCard>
  );
}

function Resources() {
  return (
    <SideCard title="Resources" action={<a href="#" className="font-sans text-xs font-normal text-fg-muted hover:text-fg">Configure</a>}>
      <div className="mb-2 font-mono text-[11px] text-fg-muted">cpu · per region</div>
      {([
        ["us-east-1", 44, false],
        ["eu-west-1", 39, false],
        ["ap-south-1", 71, true],
        ["sa-east-1", 32, false],
      ] as Array<[string, number, boolean]>).map(([name, pct, amber]) => (
        <div key={name} className="grid grid-cols-[80px_1fr_60px] items-center gap-2.5 py-1.5 text-xs">
          <span className="font-mono text-[11px] text-fg-muted">{name}</span>
          <span className="h-1 overflow-hidden rounded bg-surface-2">
            <span className={`block h-full ${amber ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${pct}%` }} />
          </span>
          <span className={`mono-num text-right text-[11px] ${amber ? "text-amber" : "text-fg"}`}>{pct}%</span>
        </div>
      ))}
      <div className="mt-3.5 mb-2 font-mono text-[11px] text-fg-muted">memory · per region</div>
      {([
        ["us-east-1", 48, "192 MB"],
        ["eu-west-1", 42, "168 MB"],
        ["ap-south-1", 67, "268 MB"],
        ["sa-east-1", 36, "144 MB"],
      ] as Array<[string, number, string]>).map(([name, pct, val]) => (
        <div key={name} className="grid grid-cols-[80px_1fr_60px] items-center gap-2.5 py-1.5 text-xs">
          <span className="font-mono text-[11px] text-fg-muted">{name}</span>
          <span className="h-1 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-fg-muted" style={{ width: `${pct}%` }} /></span>
          <span className="mono-num text-right text-[11px] text-fg">{val}</span>
        </div>
      ))}
      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
        <div>limit · cpu <span className="ml-1 text-fg">1 vCPU</span></div>
        <div>limit · mem <span className="ml-1 text-fg">512 MB</span></div>
      </div>
    </SideCard>
  );
}

function Traffic() {
  return (
    <SideCard title="Traffic" action={<a href="#" className="font-sans text-xs font-normal text-fg-muted hover:text-fg">A/B test</a>}>
      <div className="my-1.5 mb-2.5 flex h-[30px] overflow-hidden rounded-md border border-line bg-surface-2">
        <div className="flex h-full w-full items-center justify-center bg-green font-mono text-[11px] font-semibold text-canvas">v1.42.3 · 100%</div>
      </div>
      <div className="flex items-center justify-between py-1 text-xs text-fg-muted">
        <span>v1.42.3 (live)</span>
        <span className="font-mono text-[11px] text-fg">100% · 2,184 req/s</span>
      </div>
      <div className="flex items-center justify-between py-1 text-xs text-fg-muted">
        <span>v1.42.2 (draining)</span>
        <span className="font-mono text-[11px] text-fg">0% · 0 req/s</span>
      </div>
      <div className="mt-1.5 flex items-center justify-between border-t border-line py-2 text-xs text-fg-muted">
        <span>last shift</span>
        <span className="font-mono text-[11px] text-fg-muted">14m ago · 2.7s rolling</span>
      </div>
    </SideCard>
  );
}

function EnvVars() {
  return (
    <SideCard title="Environment" action={<a href="#" className="font-sans text-xs font-normal text-fg-muted hover:text-fg">Edit</a>}>
      <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-fg-muted">14 variables · 8 secrets</div>
      {([
        ["DATABASE_URL", "●●●●●●● set", false],
        ["REDIS_URL", "●●●●●●● set", false],
        ["JWT_SECRET", "●●●●●●● rotated 14m ago", false],
        ["STRIPE_KEY", "●●●●●●● set", false],
        ["RESEND_API_KEY", "●●●●●●● set", false],
        ["UNKEY_ROOT_KEY", "●●●●●●● set", false],
        ["NODE_ENV", "production", true],
        ["LOG_LEVEL", "info", true],
        ["REGION_FAILOVER", "enabled", true],
      ] as Array<[string, string, boolean]>).map(([k, v, set]) => (
        <div key={k} className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-line py-1.5 text-xs">
          <span className="font-mono text-[11px] text-fg">{k}</span>
          <span className={`rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[11px] tracking-wider ${set ? "text-fg-muted" : "text-fg-dim"}`}>{v}</span>
        </div>
      ))}
      <div className="mt-2.5 flex justify-between text-[11px] text-fg-muted">
        <span>+ 5 more</span>
        <a href="#" className="hover:text-fg">Manage →</a>
      </div>
    </SideCard>
  );
}

function LinkedResources() {
  const apis: Array<{ name: string; tag: string }> = [
    { name: "production-api", tag: "verifies keys" },
    { name: "sdk-issued", tag: "issues keys" },
  ];
  const dbs: Array<{ name: string; tag: string }> = [
    { name: "auth-primary", tag: "users, sessions" },
    { name: "auth-replica-eu", tag: "read replica" },
  ];
  const kvs: Array<{ name: string; tag: string }> = [
    { name: "auth-cache", tag: "JWT pubkeys, sessions" },
  ];
  const hooks: Array<{ name: string; tag: string }> = [
    { name: "user.created", tag: "→ webhook-dispatcher" },
    { name: "session.revoked", tag: "→ audit pipeline" },
  ];
  return (
    <SideCard title="Linked resources" action={<a href="#" className="font-sans text-xs font-normal text-fg-muted hover:text-fg">Map</a>}>
      <div className="mb-1.5 font-mono text-[11px] text-fg-muted">APIs</div>
      {apis.map((a) => (
        <Link key={a.name} to="/app/api" className="flex items-center gap-2 border-t border-line py-1.5 text-xs">
          <span className="size-1.5 rounded-full bg-green/70" />
          <span className="text-fg">{a.name}</span>
          <span className="ml-auto font-mono text-[10px] text-fg-dim">{a.tag}</span>
        </Link>
      ))}
      <div className="mt-3.5 mb-1.5 font-mono text-[11px] text-fg-muted">Databases</div>
      {dbs.map((d) => (
        <Link key={d.name} to="/app/databases" className="flex items-center gap-2 border-t border-line py-1.5 text-xs">
          <span className="size-1.5 rounded-full bg-blue/70" />
          <span className="text-fg">{d.name}</span>
          <span className="ml-auto font-mono text-[10px] text-fg-dim">{d.tag}</span>
        </Link>
      ))}
      <div className="mt-3.5 mb-1.5 font-mono text-[11px] text-fg-muted">KV / Cache</div>
      {kvs.map((k) => (
        <Link key={k.name} to="/app/databases" className="flex items-center gap-2 border-t border-line py-1.5 text-xs">
          <span className="size-1.5 rounded-full bg-purple/70" />
          <span className="text-fg">{k.name}</span>
          <span className="ml-auto font-mono text-[10px] text-fg-dim">{k.tag}</span>
        </Link>
      ))}
      <div className="mt-3.5 mb-1.5 font-mono text-[11px] text-fg-muted">Webhooks</div>
      {hooks.map((h) => (
        <Link key={h.name} to="/app/webhooks" className="flex items-center gap-2 border-t border-line py-1.5 text-xs">
          <span className="size-1.5 rounded-full bg-cyan/70" />
          <span className="font-mono text-[11px] text-fg">{h.name}</span>
          <span className="ml-auto font-mono text-[10px] text-fg-dim">{h.tag}</span>
        </Link>
      ))}
    </SideCard>
  );
}

function History() {
  const items: Array<[string, string, "live" | "ready" | "failed", boolean?]> = [
    ["v1.42.3", "14m", "live", true],
    ["v1.42.2", "yesterday", "ready"],
    ["v1.42.1", "yesterday", "ready"],
    ["v1.42.0", "2d", "ready"],
    ["v1.41.9", "3d", "failed"],
  ];
  return (
    <SideCard title="History" action={<Link to="/app/deploys" className="font-sans text-xs font-normal text-fg-muted hover:text-fg">All →</Link>}>
      {items.map(([v, age, status, current]) => {
        const dotCls =
          status === "live" ? "bg-green ring-3 ring-green/15" :
          status === "ready" ? "bg-fg-muted" :
          "bg-red";
        return (
          <Link key={v} to="/app/deploy" className="flex items-center gap-2.5 border-b border-line py-2 text-xs last:border-b-0">
            <span className={`size-1.5 rounded-full ${dotCls}`} />
            <span className={`font-mono text-[12px] ${current ? "font-medium text-fg" : "text-fg-muted"}`}>{v}</span>
            {status === "failed" && <span className="rounded border border-red/30 bg-red/[0.05] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-red">build fail</span>}
            <span className="ml-auto font-mono text-[10px] text-fg-dim">{age}</span>
          </Link>
        );
      })}
    </SideCard>
  );
}
