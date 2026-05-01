import { createFileRoute, Link } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/deployment")({
  component: DeploymentPage,
});

function DeploymentPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="deployments" />
      <Breadcrumb />
      <Hero />
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_360px]">
        <div>
          <BuildLog />
          <RequestTail />
        </div>
        <aside>
          <SourceCard />
          <Resources />
          <Traffic />
          <EnvVars />
          <History />
        </aside>
      </div>
    </>
  );
}

function Breadcrumb() {
  return (
    <div className="mb-4 flex items-center gap-2 text-[13px] text-fg-muted">
      <Link to="/deployments">Deployments</Link>
      <span className="text-fg-dim">/</span>
      <span className="font-mono text-xs text-fg">v2.0.132</span>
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
            <span className="size-2 rounded-full bg-green ring-4 ring-green/15 [box-shadow:0_0_12px_rgba(52,211,153,0.6)]" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-fg-muted">Live in</span>
            <span className="text-base text-fg-muted tracking-tight">production</span>
            <span className="font-mono text-[28px] font-semibold tracking-tighter text-fg">v2.0.132</span>
            <a href="https://api.unkey.com" className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[13px] text-fg hover:bg-surface-2">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-fg-muted">
                <path d="M7.775 3.275a.75.75 0 0 0 1.06 1.06l1.25-1.25a2 2 0 1 1 2.83 2.83l-2.5 2.5a2 2 0 0 1-2.83 0 .75.75 0 0 0-1.06 1.06 3.5 3.5 0 0 0 4.95 0l2.5-2.5a3.5 3.5 0 0 0-4.95-4.95l-1.25 1.25Zm-4.69 9.64a2 2 0 0 1 0-2.83l2.5-2.5a2 2 0 0 1 2.83 0 .75.75 0 0 0 1.06-1.06 3.5 3.5 0 0 0-4.95 0l-2.5 2.5a3.5 3.5 0 0 0 4.95 4.95l1.25-1.25a.75.75 0 0 0-1.06-1.06l-1.25 1.25a2 2 0 0 1-2.83 0Z" />
              </svg>
              api.unkey.com
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M7 7h10v10" /></svg>
            </a>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-fg-muted">
            deployed from <Branch>main</Branch> <Sha>58a8e94</Sha>
            <span className="text-fg">feat(ratelimit): cross-region denial propagation via MySQL blocklist</span>
            · by <img className="mx-0.5 size-4 rounded-full border border-white/10" src="https://avatars.githubusercontent.com/u/18246773?v=4" alt="" /> chronark · 14m ago · built in <strong className="font-mono text-[11px] text-fg">1m 42s</strong>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <Btn ghost>📄 Copy URL</Btn>
          <Btn ghost>↶ Rollback</Btn>
          <Btn>↑ Promote staging</Btn>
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
    { lbl: "Throughput", v: "4,213", unit: " req/s", delta: "+8.2% vs 24h avg", up: true, spark: "M0,22 L8,20 L16,21 L24,17 L32,18 L40,14 L48,15 L56,11 L64,12 L72,8 L80,7" },
    { lbl: "p99 latency", v: "87", unit: "ms", delta: "↓ 4ms vs v2.0.131", up: true, spark: "M0,8 L8,10 L16,9 L24,12 L32,11 L40,14 L48,13 L56,16 L64,14 L72,17 L80,18" },
    { lbl: "Error rate", v: "0.02", unit: "%", delta: "3 of 14,283 in last 1m", spark: "M0,18 L8,17 L16,18 L24,17 L32,18 L40,16 L48,17 L56,18 L64,17 L72,18 L80,17" },
    { lbl: "Cold start p99", v: "71", unit: "ms", delta: "sa-east-1 312ms · degraded", spark: "M0,12 L8,14 L16,12 L24,14 L32,13 L40,18 L48,16 L56,18 L64,17 L72,20 L80,18" },
  ];
  return (
    <div className="relative grid grid-cols-2 lg:grid-cols-4 border-b border-line">
      {m.map((x, i) => (
        <div key={x.lbl} className={`relative flex flex-col gap-1.5 px-5 py-4 ${i < m.length - 1 ? "border-r border-line" : ""}`}>
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className="mono-num text-[26px] font-semibold leading-none tracking-tighter">{x.v}<span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span></span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : "text-fg-dim"}`}>{x.delta}</span>
          <svg className="absolute bottom-3.5 right-4 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </div>
      ))}
    </div>
  );
}

function Regions() {
  const regions = [
    { name: "us-east-1", city: "IAD", rps: "1.8k", p99: "71", instances: "3", cpu: "42%", pattern: [0,0,1,0,1,0,1,1,0,1,0,1,1,1,0,1,1,1,1,1] },
    { name: "eu-west-1", city: "LHR", rps: "1.1k", p99: "82", instances: "2", cpu: "38%", pattern: [0,1,0,0,1,0,1,0,1,1,0,1,0,1,1,0,1,1,0,1] },
    { name: "ap-south-1", city: "BOM", rps: "812", p99: "94", instances: "2", cpu: "31%", pattern: [0,0,1,0,1,0,1,0,0,1,1,0,1,0,1,1,0,1,0,1] },
    { name: "sa-east-1", city: "GRU", rps: "487", p99: "147", instances: "1", cpu: "78%", amber: true, pattern: [1,1,1,1,0,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1] },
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
              <span key={i} className={`min-h-[2px] flex-1 rounded-[1px] ${hi ? "bg-fg-muted" : "bg-fg-dim"}`} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const LOG_LINES: Array<[string, string, "step" | "ok" | "warn" | "info", string]> = [
  ["10:36:14", "▸", "step", "Cloning unkeyed/unkey at 58a8e94 from main..."],
  ["10:36:18", "▸", "step", "Resolving 247 modules from go.mod (cache hit: 241/247)"],
  ["10:36:24", "▸", "step", "Bazel: building targets //cmd/api //cmd/gateway //svc/policy //pkg/..."],
  ["10:36:29", "✓", "ok", "buf generate · 412 protos in 1.1s"],
  ["10:36:31", "▸", "step", "Compiling 1,839 Go files..."],
  ["10:36:42", "", "step", "  pkg/ratelimit · pkg/gateway · pkg/auth · pkg/store · 134 packages"],
  ["10:36:58", "✓", "ok", "Compilation complete · 1,839 files · 187,432 lines · 412 deps"],
  ["10:37:01", "▸", "step", "Running tests: pkg/... internal/..."],
  ["10:37:09", "✓", "ok", "1,432 tests passed in 8.7s · 0 failures · coverage 87.4%"],
  ["10:37:10", "▸", "step", "Building OCI images for linux/amd64 · linux/arm64"],
  ["10:37:42", "✓", "ok", "unkey:v2.0.132 · 217 MB · ghcr.io/unkeyed/unkey"],
  ["10:37:44", "✓", "ok", "unkey-gateway:v2.0.132 · 94 MB · ghcr.io/unkeyed/unkey-gateway"],
  ["10:37:50", "▸", "step", "Pushing to 4 regions..."],
  ["10:37:55", "✓", "ok", "us-east-1 · 71ms cold start · health passed"],
  ["10:37:58", "✓", "ok", "eu-west-1 · 82ms cold start · health passed"],
  ["10:38:02", "✓", "ok", "ap-south-1 · 94ms cold start · health passed"],
  ["10:38:07", "!", "warn", "sa-east-1 · 312ms cold start · degraded but healthy"],
  ["10:38:11", "✓", "ok", "Health check passed: 4/4 regions · ready to serve"],
  ["10:38:14", "▸", "step", "Rolling traffic shift: v2.0.131 → v2.0.132"],
  ["10:38:14", "", "step", "  10% → 25% → 50% → 75% → 100% (2.7s total)"],
  ["10:38:16", "✓", "ok", "Traffic shift complete · v2.0.131 draining"],
  ["10:38:18", "✓", "info", "Build complete · live at api.unkey.com · 1m 42s end-to-end"],
];

function BuildLog() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-line-strong" />)}
        </div>
        <span className="font-mono text-xs text-fg-muted"><strong className="font-medium text-fg">build</strong> · 58a8e94 · linux/amd64,arm64</span>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">1m 42s · 247 modules · 1,839 files</span>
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
        <span>·</span><span>1m 42s</span>
        <span>·</span><span>4 of 4 regions healthy</span>
        <span className="ml-auto"><a href="#" className="text-fg-muted hover:text-fg">Download log</a> · <a href="#" className="text-fg-muted hover:text-fg">Open in shell</a></span>
      </div>
    </div>
  );
}

const REQ_LINES: Array<[string, string, string, string, string, string, string]> = [
  ["GET", "/v1/keys.verify", "200", "12ms", "us-east-1", "k_3xQv9Lp...", "just now"],
  ["POST", "/v1/keys", "201", "47ms", "eu-west-1", "k_8nR2Tq...", "1s"],
  ["GET", "/v1/ratelimit", "200", "8ms", "us-east-1", "k_4mKfJa...", "1s"],
  ["GET", "/v1/keys.verify", "429", "4ms", "ap-south-1", "k_2pLwSm...", "2s"],
  ["GET", "/v1/api.list", "200", "18ms", "us-east-1", "k_9wQrKn...", "2s"],
  ["GET", "/v1/keys.verify", "200", "11ms", "eu-west-1", "k_5xVnPl...", "2s"],
  ["DELETE", "/v1/keys/k_8nR2T", "204", "22ms", "us-east-1", "k_7zJmRb...", "3s"],
  ["POST", "/v1/keys.verify", "503", "312ms", "sa-east-1", "k_1aBcDe...", "3s"],
  ["GET", "/v1/keys.verify", "200", "9ms", "us-east-1", "k_3xQv9Lp...", "3s"],
  ["POST", "/v1/ratelimit/limit", "200", "14ms", "eu-west-1", "k_6kGhFs...", "3s"],
  ["GET", "/v1/keys.verify", "200", "7ms", "us-east-1", "k_3xQv9Lp...", "4s"],
  ["GET", "/v1/analytics", "200", "142ms", "us-east-1", "k_dashboard", "4s"],
];

function RequestTail() {
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <div className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-line-strong" />)}</div>
        <span className="font-mono text-xs text-fg-muted"><strong className="font-medium text-fg">live requests</strong> · tailing api.unkey.com · 4,213 req/s</span>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">filter: all · region: all</span>
      </div>
      <div className="grid grid-cols-[70px_1fr_60px_80px_90px_110px_60px] gap-3 border-b border-line px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>method</span><span>path</span><span>status</span><span className="text-right">latency</span><span>region</span><span>key</span><span className="text-right">ago</span>
      </div>
      {REQ_LINES.map(([method, path, status, latency, region, key, when], i) => {
        const sCls = status.startsWith("2") ? "text-fg" : status.startsWith("4") ? "text-amber" : "text-red";
        return (
          <div key={i} className="grid grid-cols-[70px_1fr_60px_80px_90px_110px_60px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11.5px] text-fg-muted hover:bg-surface-2">
            <span className="text-[10px] text-fg">{method}</span>
            <span className="truncate text-fg">{path}</span>
            <span className={`font-medium ${sCls}`}>{status}</span>
            <span className="mono-num text-right text-fg-muted">{latency}</span>
            <span className="text-fg-dim">{region}</span>
            <span className="truncate text-fg-dim">{key}</span>
            <span className="mono-num text-right text-fg-dim">{when}</span>
          </div>
        );
      })}
    </div>
  );
}

function SideCard({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-4 [&+&]:mt-3.5">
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
      <div className="mb-2.5 text-[13px] leading-snug text-fg">feat(ratelimit): add cross-region denial propagation via MySQL blocklist</div>
      <div className="mb-2.5 flex items-center gap-2 text-xs text-fg-muted">
        <img className="size-[18px] rounded-full border border-white/10" src="https://avatars.githubusercontent.com/u/18246773?v=4" alt="" />
        <strong className="font-medium text-fg">chronark</strong> committed today, 10:37
      </div>
      {[
        ["branch", "main"],
        ["commit", "58a8e94 · chronark/main"],
        ["parent", "a3f1c2d · v2.0.131"],
        ["pr", "#6010"],
        ["files", "37 changed · +842 / −128"],
      ].map(([k, v], i) => (
        <div key={k} className={`grid grid-cols-[60px_1fr] gap-2 py-1.5 text-xs ${i === 0 ? "border-t border-line" : "border-t border-line"}`}>
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{k}</span>
          <span className="break-all font-mono text-[11px] text-fg">{v}</span>
        </div>
      ))}
    </SideCard>
  );
}

function Resources() {
  return (
    <SideCard title="Resources" action={<a href="#" className="font-sans text-xs font-normal text-fg-muted hover:text-fg">Configure</a>}>
      <div className="mb-2 font-mono text-[11px] text-fg-muted">cpu · per region</div>
      {[["us-east-1", 42, false], ["eu-west-1", 38, false], ["ap-south-1", 31, false], ["sa-east-1", 78, true]].map(([name, pct, amber]) => (
        <div key={name as string} className="grid grid-cols-[80px_1fr_60px] items-center gap-2.5 py-1.5 text-xs">
          <span className="font-mono text-[11px] text-fg-muted">{name}</span>
          <span className="h-1 overflow-hidden rounded bg-surface-2">
            <span className={`block h-full ${amber ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${pct}%` }} />
          </span>
          <span className={`mono-num text-right text-[11px] ${amber ? "text-amber" : "text-fg"}`}>{pct as number}%</span>
        </div>
      ))}
      <div className="mt-3.5 mb-2 font-mono text-[11px] text-fg-muted">memory · per region</div>
      {[["us-east-1", 52, "412 MB"], ["eu-west-1", 48, "389 MB"], ["ap-south-1", 41, "331 MB"], ["sa-east-1", 64, "512 MB"]].map(([name, pct, val]) => (
        <div key={name as string} className="grid grid-cols-[80px_1fr_60px] items-center gap-2.5 py-1.5 text-xs">
          <span className="font-mono text-[11px] text-fg-muted">{name}</span>
          <span className="h-1 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-fg-muted" style={{ width: `${pct}%` }} /></span>
          <span className="mono-num text-right text-[11px] text-fg">{val}</span>
        </div>
      ))}
    </SideCard>
  );
}

function Traffic() {
  return (
    <SideCard title="Traffic" action={<a href="#" className="font-sans text-xs font-normal text-fg-muted hover:text-fg">A/B test</a>}>
      <div className="my-1.5 mb-2.5 flex h-[30px] overflow-hidden rounded-md border border-line bg-surface-2">
        <div className="flex h-full w-full items-center justify-center bg-green font-mono text-[11px] font-semibold text-canvas">v2.0.132 · 100%</div>
      </div>
      <div className="flex items-center justify-between py-1 text-xs text-fg-muted">
        <span>v2.0.132 (live)</span><span className="font-mono text-[11px] text-fg">100% · 4,213 req/s</span>
      </div>
      <div className="flex items-center justify-between py-1 text-xs text-fg-muted">
        <span>v2.0.131 (draining)</span><span className="font-mono text-[11px] text-fg">0% · 0 req/s</span>
      </div>
      <div className="mt-1.5 flex items-center justify-between border-t border-line py-2 text-xs text-fg-muted">
        <span>last shift</span><span className="font-mono text-[11px] text-fg-muted">14m ago · 2.7s rolling</span>
      </div>
    </SideCard>
  );
}

function EnvVars() {
  return (
    <SideCard title="Environment" action={<a href="#" className="font-sans text-xs font-normal text-fg-muted hover:text-fg">Edit</a>}>
      <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-fg-muted">12 variables · 4 secrets</div>
      {[
        ["DATABASE_URL", "●●●●●●● set", false],
        ["CLICKHOUSE_URL", "●●●●●●● set", false],
        ["REDIS_URL", "●●●●●●● set", false],
        ["NODE_ENV", "production", true],
        ["LOG_LEVEL", "info", true],
        ["REGION_FAILOVER", "enabled", true],
        ["SENTRY_DSN", "●●●●●●● set", false],
      ].map(([k, v, set]) => (
        <div key={k as string} className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-line py-1.5 text-xs">
          <span className="font-mono text-[11px] text-fg">{k}</span>
          <span className={`rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[11px] tracking-wider ${set ? "text-fg-muted" : "text-fg-dim"}`}>{v}</span>
        </div>
      ))}
      <div className="mt-2.5 flex justify-between text-[11px] text-fg-muted"><span>+ 5 more</span><a href="#" className="hover:text-fg">Manage →</a></div>
    </SideCard>
  );
}

function History() {
  return (
    <SideCard title="History">
      {[
        ["v2.0.132", "14m", true],
        ["v2.0.131", "yesterday"],
        ["v2.0.130", "yesterday"],
        ["v2.0.129", "2d"],
      ].map(([v, age, current]) => (
        <Link key={v} to="/deployment" className="flex items-center gap-2.5 border-b border-line py-1.5 text-xs">
          <span className={`font-mono text-[11px] ${current ? "text-fg" : ""}`}>{v}</span>
          <span className="ml-auto font-mono text-[10px] text-fg-dim">{age}</span>
        </Link>
      ))}
      <Link to="/deployments" className="mt-2.5 inline-block text-[11px] text-fg-muted hover:text-fg">All deployments →</Link>
    </SideCard>
  );
}
