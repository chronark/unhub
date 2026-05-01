import { createFileRoute, Link } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/deployments")({
  component: DeploymentsPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  mcstepp: "https://avatars.githubusercontent.com/u/7390124?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

type Dep = {
  status: "live" | "ready" | "building" | "failed";
  statusLabel: string;
  env: "Production" | "Staging" | "Preview";
  src: React.ReactNode;
  who: string;
  whoAvatar: string;
  regions: ("ok" | "amber" | "empty")[];
  build: string;
  version: string;
  ver_dim?: boolean;
  when: string;
};

const DEPLOYS: Dep[] = [
  { status: "live", statusLabel: "live", env: "Production", src: <>merged <span className="text-fg">#6010</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> feat(ratelimit): cross-region denial propagation</>, who: "chronark", whoAvatar: A.chronark, regions: ["ok", "ok", "ok", "amber"], build: "1m 42s", version: "v2.0.132", when: "14m" },
  { status: "building", statusLabel: "building 32s", env: "Staging", src: <>tagged from <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> · <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">58a8e94</code></>, who: "github-actions", whoAvatar: A.ga, regions: ["empty", "empty", "empty", "empty"], build: "—", version: "v2.0.133-rc.1", when: "just now" },
  { status: "ready", statusLabel: "ready", env: "Preview", src: <><span className="text-fg">#5804</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">policy-ai</code> → pr-5804.unkey.app</>, who: "ogzhanolguncu", whoAvatar: A.ogzhan, regions: ["ok", "ok", "empty", "empty"], build: "56s", version: "pr-5804", ver_dim: true, when: "1h" },
  { status: "building", statusLabel: "building 2m 18s", env: "Preview", src: <><span className="text-fg">#6014</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">deploy-permissions</code></>, who: "perkinsjr", whoAvatar: A.perkinsjr, regions: ["empty", "empty", "empty", "empty"], build: "—", version: "pr-6014", ver_dim: true, when: "3m" },
  { status: "ready", statusLabel: "ready", env: "Production", src: <>merged <span className="text-fg">#6008</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> fix(gateway): zero-downtime reload on config change</>, who: "perkinsjr", whoAvatar: A.perkinsjr, regions: ["ok", "ok", "ok", "ok"], build: "2m 04s", version: "v2.0.131", when: "yesterday" },
  { status: "failed", statusLabel: "failed", env: "Preview", src: <><span className="text-fg">#5466</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">dependabot/picomatch</code></>, who: "dependabot", whoAvatar: A.bot, regions: ["empty", "empty", "empty", "empty"], build: "8s", version: "pr-5466", ver_dim: true, when: "2d" },
  { status: "ready", statusLabel: "ready", env: "Production", src: <>merged <span className="text-fg">#6005</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> chore: bump grpc-go to v1.66</>, who: "perkinsjr", whoAvatar: A.perkinsjr, regions: ["ok", "ok", "ok", "ok"], build: "1m 38s", version: "v2.0.130", when: "yesterday" },
  { status: "ready", statusLabel: "ready", env: "Preview", src: <><span className="text-fg">#5614</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">imeyer/docs-cleanup</code> → pr-5614.unkey.app</>, who: "imeyer", whoAvatar: A.imeyer, regions: ["ok", "empty", "empty", "empty"], build: "42s", version: "pr-5614", ver_dim: true, when: "2d" },
  { status: "ready", statusLabel: "ready", env: "Production", src: <>merged <span className="text-fg">#5998</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> feat(gateway): structured firewall log fields</>, who: "chronark", whoAvatar: A.chronark, regions: ["ok", "ok", "ok", "ok"], build: "1m 51s", version: "v2.0.129", when: "2d" },
  { status: "ready", statusLabel: "ready", env: "Preview", src: <><span className="text-fg">#5447</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">eng-2586</code> Eng 2586 portal poc</>, who: "mcstepp", whoAvatar: A.mcstepp, regions: ["ok", "empty", "empty", "empty"], build: "1m 12s", version: "pr-5447", ver_dim: true, when: "3d" },
  { status: "ready", statusLabel: "ready", env: "Production", src: <>merged <span className="text-fg">#5985</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> perf(ratelimit): inline cache hit path</>, who: "ogzhanolguncu", whoAvatar: A.ogzhan, regions: ["ok", "ok", "ok", "ok"], build: "1m 37s", version: "v2.0.128", when: "3d" },
  { status: "ready", statusLabel: "ready", env: "Staging", src: <>tagged from <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> · <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">e2af71d</code></>, who: "github-actions", whoAvatar: A.ga, regions: ["empty", "empty", "empty", "empty"], build: "1m 21s", version: "v2.0.128-rc.2", when: "3d" },
  { status: "ready", statusLabel: "ready", env: "Production", src: <>merged <span className="text-fg">#5972</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> fix(gateway): correctly propagate cancellation on upstream timeout</>, who: "chronark", whoAvatar: A.chronark, regions: ["ok", "ok", "ok", "ok"], build: "2m 11s", version: "v2.0.127", when: "3d" },
  { status: "ready", statusLabel: "ready", env: "Preview", src: <><span className="text-fg">#5901</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">flo/cert-retry</code></>, who: "Flo4604", whoAvatar: A.flo, regions: ["ok", "empty", "empty", "empty"], build: "52s", version: "pr-5901", ver_dim: true, when: "4d" },
];

function DeploymentsPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="deployments" />
      <LiveStrip />
      <EnvSummary />
      <Heatmap />
      <FilterBar />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <TableHead />
        {DEPLOYS.map((d, i) => <DeployRow key={i} d={d} />)}
        <Pagination />
      </div>
    </>
  );
}

function LiveStrip() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3.5 rounded-lg border border-line bg-surface px-4 py-2.5 text-xs text-fg-muted">
      <span className="size-1.5 shrink-0 rounded-full bg-green ring-3 ring-green/15 [box-shadow:0_0_8px_rgba(52,211,153,0.5)]" />
      <span className="font-mono text-[10px] uppercase tracking-wider">Live</span>
      <Link to="/deployment" className="font-mono text-[13px] font-medium text-fg">v2.0.132</Link>
      <span>in</span><strong className="text-fg">production</strong>
      <span>· 4 of 4 regions healthy</span>
      <span>·</span><span><strong className="text-fg">4,213</strong> req/s</span>
      <span>·</span><span><strong className="text-fg">87ms</strong> p99</span>
      <Link to="/deployment" className="ml-auto text-xs text-fg-muted hover:text-fg">Open deployment →</Link>
    </div>
  );
}

function EnvSummary() {
  return (
    <div className="mb-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
      <Tile to="/deployment" dot="green" name="Production" v="v2.0.132" meta={<>live · 14m · main@<span className="border-b border-fg-dim pb-px">58a8e94</span></>} />
      <Tile dot="amber" name="Staging" v="v2.0.133-rc.1" meta="build queued · 32s elapsed · ready to promote" />
      <Tile dot="muted" name="Preview" v="14 active" meta="across 51 open PRs · 2 building right now" />
    </div>
  );
}

function Tile({ to, dot, name, v, meta }: { to?: "/deployment"; dot: "green" | "amber" | "muted"; name: string; v: string; meta: React.ReactNode }) {
  const Comp: any = to ? Link : "div";
  const props: any = to ? { to } : {};
  const dotCls = dot === "green" ? "bg-green ring-3 ring-green/15" : dot === "amber" ? "bg-amber" : "bg-fg-muted";
  return (
    <Comp {...props} className="rounded-xl border border-line bg-surface px-4 py-4 transition-colors hover:bg-surface-2">
      <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
        <span className={`size-1.5 rounded-full ${dotCls}`} />{name}
      </div>
      <div className="font-mono text-[22px] font-semibold tracking-tight text-fg">{v}</div>
      <div className="mt-1 text-[11px] text-fg-muted">{meta}</div>
    </Comp>
  );
}

function Heatmap() {
  // 14 days of deploy counts; day 14 is today
  const data = [22, 31, 18, 28, 35, 42, 14, 26, 31, 24, 38, 29, 33, 41];
  const max = Math.max(...data);
  return (
    <div className="mb-4 rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3.5 flex items-center justify-between">
        <div className="text-[13px] font-medium">Deploy frequency · last 14 days</div>
        <div className="flex gap-3.5 font-mono text-[11px] text-fg-muted">
          <span><strong className="text-fg">342</strong> deploys</span>
          <span><strong className="text-fg">98.4%</strong> success</span>
          <span><strong className="text-fg">1m 56s</strong> median build</span>
          <span><strong className="text-fg">4.2h</strong> median TTM</span>
        </div>
      </div>
      <div className="grid h-20 items-end gap-1" style={{ gridTemplateColumns: "repeat(14, 1fr)" }}>
        {data.map((n, i) => {
          const pct = (n / max) * 100;
          const isLive = i === data.length - 1;
          return (
            <div key={i} className="flex h-full cursor-pointer items-end overflow-hidden rounded-[3px] border border-white/[0.02] bg-surface-2 transition-colors hover:border-line-strong" title={`${n} deploys`}>
              <div className={`min-h-[2px] w-full rounded-b-[3px] ${isLive ? "bg-fg" : "bg-fg-muted"}`} style={{ height: `${pct}%` }} />
            </div>
          );
        })}
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>Apr 18</span><span>today</span>
      </div>
    </div>
  );
}

function FilterBar() {
  const filters: Array<[string, string, boolean?]> = [
    ["All", "342", true], ["Production", "132"], ["Staging", "38"], ["Preview", "167"], ["Failed", "5"],
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {filters.map(([label, n, active]) => (
          <a key={label} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {label}<span className={`font-mono text-[10px] ${active ? "text-fg-muted" : "text-fg-dim"}`}>{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by branch, PR, or commit
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg hover:bg-surface-2">Region: all</a>
    </div>
  );
}

function TableHead() {
  return (
    <div className="grid grid-cols-[100px_110px_1fr_130px_80px_90px_80px_80px] gap-3 border-b border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
      <span>Status</span><span>Env</span><span>Source</span><span>Author</span><span>Regions</span><span>Build</span><span>Version</span><span className="text-right">Deployed</span>
    </div>
  );
}

function DeployRow({ d }: { d: Dep }) {
  const statusCls =
    d.status === "live" ? "text-fg font-medium" :
    d.status === "ready" ? "text-fg-muted" :
    d.status === "building" ? "text-amber" :
    "text-red";
  const dotCls =
    d.status === "live" ? "bg-green ring-3 ring-green/15" :
    d.status === "ready" ? "bg-fg-muted" :
    d.status === "building" ? "bg-amber" :
    "bg-red";
  return (
    <Link to="/deployment" className="grid grid-cols-[100px_110px_1fr_130px_80px_90px_80px_80px] items-center gap-3 border-t border-line px-5 py-3 text-xs text-fg-muted transition-colors hover:bg-surface-2">
      <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] ${statusCls}`}>
        <span className={`size-1 rounded-full ${dotCls}`} /> {d.statusLabel}
      </span>
      <span className="inline-flex w-max items-center gap-1.5 rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{d.env}</span>
      <span className="truncate text-xs text-fg-muted">{d.src}</span>
      <span className="inline-flex items-center gap-1.5 text-xs">
        <img className="size-4 rounded-full border border-white/10" src={d.whoAvatar} alt="" />{d.who}
      </span>
      <span className="inline-flex gap-[3px]">
        {d.regions.map((r, i) => (
          <span key={i} className={`size-1.5 rounded-full ${r === "ok" ? "bg-fg-muted" : r === "amber" ? "bg-amber" : "border border-line-strong"}`} />
        ))}
      </span>
      <span className="font-mono text-[11px] text-fg-dim mono-num">{d.build}</span>
      <span className={`font-mono text-[13px] font-medium ${d.ver_dim ? "text-fg-muted" : "text-fg"}`}>{d.version}</span>
      <span className="text-right font-mono text-[11px] text-fg-dim mono-num">{d.when}</span>
    </Link>
  );
}

function Pagination() {
  return (
    <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3.5 text-xs text-fg-muted">
      <span>Showing <strong className="text-fg">14</strong> of 342 deployments</span>
      <div className="flex gap-1">
        {["←", "1", "2", "3", "…", "25", "→"].map((p, i) => (
          <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
        ))}
      </div>
    </div>
  );
}
