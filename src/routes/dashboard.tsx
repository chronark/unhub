import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <>
      <Hero />
      <KpiStrip />
      <Contributions />
      <div className="mb-7 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PullRequestsCard />
        <IssuesCard />
      </div>
      <PinnedRepos />
      <Activity />
    </>
  );
}

function Hero() {
  return (
    <section className="mb-8 flex items-end justify-between border-b border-line pb-7">
      <div>
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tighter">Welcome back, chronark.</h1>
        <p className="mt-2 text-sm text-fg-muted">
          Tuesday, May 1 · You have <strong className="text-fg">7 open pull requests</strong> and{" "}
          <strong className="text-fg">14 assigned issues</strong> across 12 repositories.
        </p>
      </div>
      <div className="flex gap-2">
        <Btn>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Import
        </Btn>
        <Btn primary>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
          New repository
        </Btn>
      </div>
    </section>
  );
}

function Btn({ children, primary = false }: { children: React.ReactNode; primary?: boolean }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-[13px] font-medium leading-none transition-colors ${
        primary
          ? "bg-fg text-canvas border border-fg hover:bg-fg/90 font-semibold"
          : "bg-surface border border-line-strong text-fg hover:bg-surface-2"
      }`}
    >
      {children}
    </button>
  );
}

function KpiStrip() {
  const kpis = [
    { label: "Pull requests", value: "42", delta: "↑ 8 merged this week", up: true },
    { label: "Issues opened", value: "128", delta: "↑ 12 closed this week", up: true },
    { label: "Commits", value: "1,847", delta: "↑ 23% vs last month", up: true },
    { label: "Reviews", value: "93", delta: "↓ 4 awaiting your review", up: false },
  ];
  return (
    <section className="mb-7 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {kpis.map((k) => (
        <div key={k.label} className="bg-surface px-6 py-5">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{k.label}</div>
          <div className="mt-2 mono-num text-[28px] font-semibold leading-none tracking-tighter">{k.value}</div>
          <div className={`mt-1 text-xs ${k.up ? "text-green" : "text-red"}`}>{k.delta}</div>
        </div>
      ))}
    </section>
  );
}

function Contributions() {
  // 53 weeks × 7 days
  const cells = [];
  for (let w = 0; w < 53; w++) {
    for (let d = 0; d < 7; d++) {
      const recency = w / 52;
      const weekend = d === 0 || d === 6 ? -0.4 : 0;
      const seasonal = Math.sin((w / 53) * Math.PI * 2.5) * 0.25;
      const r = Math.abs(Math.sin(w * 12.9898 + d * 78.233) * 43758.5453) % 1;
      const score = recency * 0.6 + seasonal + weekend + r * 0.7;
      const lvl = score < 0.25 ? 0 : score < 0.55 ? 1 : score < 0.85 ? 2 : score < 1.1 ? 3 : 4;
      cells.push(lvl);
    }
  }
  const lvlClass = (n: number) =>
    n === 0
      ? "bg-[#0d0d10]"
      : n === 1
      ? "bg-[#0a3a48]"
      : n === 2
      ? "bg-[#0f607a]"
      : n === 3
      ? "bg-[#0891b2]"
      : "bg-cyan [box-shadow:0_0_6px_rgba(34,211,238,0.4)]";
  const months = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
  const positions = [0, 5, 9, 13, 18, 22, 27, 31, 36, 40, 44, 49];
  return (
    <section className="card mb-7">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="text-[13px] font-medium">Contributions</span>
          <span className="rounded-full border border-line-strong px-2 py-0.5 font-mono text-[11px] text-fg-dim">
            2,194 in the last year
          </span>
        </div>
        <a href="#" className="text-xs text-fg-muted hover:text-fg">View activity →</a>
      </div>
      <div className="overflow-x-auto px-6 pb-4 pt-5">
        <div className="ml-7 grid grid-cols-[repeat(53,14px)] mb-1.5 h-3 text-[10px] text-fg-muted">
          {Array.from({ length: 53 }, (_, i) => {
            const idx = positions.indexOf(i);
            return <span key={i}>{idx >= 0 ? months[idx] : ""}</span>;
          })}
        </div>
        <div className="flex gap-1.5">
          <div className="grid w-[22px] grid-rows-7 items-center text-[10px] text-fg-muted gap-y-[3px]">
            <span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span>
          </div>
          <div
            className="grid grid-flow-col grid-cols-[repeat(53,11px)] grid-rows-7 gap-[3px]"
            style={{ gridAutoFlow: "column" }}
          >
            {cells.map((lvl, i) => (
              <div key={i} className={`size-[11px] rounded-[2px] border border-white/[0.02] ${lvlClass(lvl)}`} />
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-fg-muted">
          <span>
            Longest streak: <strong className="text-fg">28 days</strong> · Current streak:{" "}
            <strong className="text-fg">11 days</strong>
          </span>
          <div className="flex items-center gap-1.5 text-[11px]">
            Less
            <span className="size-[11px] rounded-[2px] bg-[#0d0d10]" />
            <span className="size-[11px] rounded-[2px] bg-[#0a3a48]" />
            <span className="size-[11px] rounded-[2px] bg-[#0f607a]" />
            <span className="size-[11px] rounded-[2px] bg-[#0891b2]" />
            <span className="size-[11px] rounded-[2px] bg-cyan" />
            More
          </div>
        </div>
      </div>
    </section>
  );
}

const PR_ROWS = [
  { title: "feat(deploy): add per-region CPU autoscaling thresholds", repo: "unkeyed/unkey", num: "#3421", state: "open", labels: ["feature"], age: "opened 2 hours ago" },
  { title: "refactor(zen): extract router into its own package", repo: "chronark/zen", num: "#214", state: "review", labels: [], age: "5 hours ago" },
  { title: "chore: bump go runtime to 1.24 across all services", repo: "unkeyed/unkey", num: "#3417", state: "draft", labels: [], age: "yesterday" },
  { title: "fix(gateway): correctly propagate cancellation on upstream timeout", repo: "unkeyed/unkey", num: "#3402", state: "open", labels: ["bug"], age: "2 days ago" },
  { title: "docs: rewrite quickstart for the deploy public beta", repo: "unkeyed/unkey", num: "#3398", state: "open", labels: ["docs"], age: "3 days ago" },
];

function PullRequestsCard() {
  return (
    <div className="card">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2.5 text-[13px] font-medium">
          Open pull requests
          <span className="rounded-full border border-line-strong px-2 py-0.5 font-mono text-[11px] text-fg-dim">7</span>
        </div>
        <Link to="/prs" className="text-xs text-fg-muted hover:text-fg">View all →</Link>
      </div>
      <div className="px-5">
        {PR_ROWS.map((r) => (
          <div key={r.num} className="flex items-start gap-3 border-b border-line py-3 last:border-b-0">
            <PrIcon state={r.state} />
            <div className="min-w-0 flex-1">
              <Link to="/pr" className="text-[13px] font-medium hover:underline decoration-fg-dim">{r.title}</Link>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
                <a href="#" className="hover:text-fg">{r.repo}</a>
                <span className="font-mono text-[11px] text-fg-dim">{r.num}</span>
                <StatePill state={r.state} />
                {r.labels.map((l) => <span key={l} className="pill">{l}</span>)}
                <span>{r.age}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const ISSUE_ROWS = [
  { title: "Gateway: false positive on `OPTIONS` requests with custom headers", repo: "unkeyed/unkey", num: "#3429", labels: ["bug", "P1"], age: "3 hours ago" },
  { title: "Add HTTP/2 cleartext support to the gateway proxy", repo: "unkeyed/unkey", num: "#3408", labels: ["feature"], age: "yesterday" },
  { title: "CLI: `unkey deploy --rollback` should support specific deployment ID", repo: "unkeyed/cli", num: "#118", labels: ["feature"], age: "2 days ago" },
  { title: "OpenAPI diff viewer crashes on schemas with circular `$ref`", repo: "unkeyed/unkey", num: "#3389", labels: ["bug"], age: "3 days ago" },
  { title: "Document Domain Connect provider list and fallback behaviour", repo: "unkeyed/unkey", num: "#3372", labels: ["docs"], age: "4 days ago" },
];

function IssuesCard() {
  return (
    <div className="card">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2.5 text-[13px] font-medium">
          Assigned issues
          <span className="rounded-full border border-line-strong px-2 py-0.5 font-mono text-[11px] text-fg-dim">14</span>
        </div>
        <Link to="/issues" className="text-xs text-fg-muted hover:text-fg">View all →</Link>
      </div>
      <div className="px-5">
        {ISSUE_ROWS.map((r) => (
          <div key={r.num} className="flex items-start gap-3 border-b border-line py-3 last:border-b-0">
            <svg className="mt-0.5 size-4 shrink-0 text-green" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
              <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z" />
            </svg>
            <div className="min-w-0 flex-1">
              <Link to="/issue" className="text-[13px] font-medium hover:underline decoration-fg-dim">{r.title}</Link>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
                <a href="#" className="hover:text-fg">{r.repo}</a>
                <span className="font-mono text-[11px] text-fg-dim">{r.num}</span>
                {r.labels.map((l) => (
                  <span
                    key={l}
                    className={`pill ${
                      l === "bug" ? "border-red/30 bg-red/5 text-red" : l === "P1" ? "border-amber/30 bg-amber/5 text-amber font-mono text-[9px]" : ""
                    }`}
                  >
                    {l}
                  </span>
                ))}
                <span>{r.age}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PrIcon({ state }: { state: string }) {
  const color = state === "draft" ? "fill-fg-muted" : state === "review" ? "fill-amber" : "fill-green";
  return (
    <svg className={`mt-0.5 size-4 shrink-0 ${color}`} viewBox="0 0 16 16">
      <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354Z" />
    </svg>
  );
}

function StatePill({ state }: { state: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    open: { label: "open", cls: "border-green/20 bg-green/5 text-green" },
    review: { label: "changes requested", cls: "border-amber/20 bg-amber/5 text-amber" },
    draft: { label: "draft", cls: "text-fg-dim" },
  };
  const m = map[state] ?? { label: state, cls: "" };
  return (
    <span className={`pill ${m.cls}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {m.label}
    </span>
  );
}

const REPOS = [
  { ns: "unkeyed", name: "unkey", desc: "Open-source API development platform — keys, ratelimit, gateway, deploy.", lang: "Go", langColor: "#00ADD8", stars: "4.8k", forks: "412" },
  { ns: "chronark", name: "zen", desc: "A minimalist HTTP framework for Go. Zero dependencies, batteries optional.", lang: "Go", langColor: "#00ADD8", stars: "1.2k", forks: "38" },
  { ns: "unkeyed", name: "agent", desc: "High-throughput log/metric ingestion agent running at the edge.", lang: "Rust", langColor: "#dea584", stars: "642", forks: "21" },
  { ns: "unkeyed", name: "cli", desc: "The unkey CLI. Build, deploy and manage projects from your terminal.", lang: "Go", langColor: "#00ADD8", stars: "521", forks: "14" },
  { ns: "unkeyed", name: "docs", desc: "Documentation, guides and reference for the unkey developer platform.", lang: "MDX", langColor: "#fcb32c", stars: "198", forks: "47" },
  { ns: "chronark", name: "highstorm", desc: "Self-hostable event ingestion and notification service.", lang: "TypeScript", langColor: "#3178c6", stars: "894", forks: "32" },
];

function PinnedRepos() {
  return (
    <>
      <h2 className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-fg-muted">Pinned repositories</h2>
      <section className="mb-8 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {REPOS.map((r) => (
          <Link
            key={`${r.ns}/${r.name}`}
            to="/repo"
            className="flex flex-col gap-2.5 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-surface-2"
          >
            <div className="flex items-center gap-2">
              <div className="truncate text-[13px] font-medium">
                <span className="font-normal text-fg-muted">{r.ns}/</span>{r.name}
              </div>
              <span className="ml-auto rounded-full border border-line-strong px-2 py-px font-mono text-[10px] tracking-wider text-fg-muted lowercase">
                public
              </span>
            </div>
            <p className="min-h-[38px] flex-1 text-xs leading-[1.55] text-fg-muted">{r.desc}</p>
            <div className="flex items-center gap-4 text-[11px] text-fg-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full" style={{ background: r.langColor }} />
                {r.lang}
              </span>
              <span className="mono-num">★ {r.stars}</span>
              <span className="mono-num">⑂ {r.forks}</span>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}

const ACTIVITY = [
  { time: "12:42", icon: "push", body: <><span className="font-medium text-fg">chronark</span> <span className="text-fg-muted">pushed 3 commits to</span> <a href="#" className="text-fg hover:underline decoration-fg-dim">unkeyed/unkey</a> <span className="text-fg-muted">on</span> <code className="text-[11px] text-fg-muted">main</code></>, quote: "feat(deploy): per-region cpu thresholds · ee9c41a" },
  { time: "11:08", icon: "merge", body: <><span className="font-medium text-fg">chronark</span> <span className="text-fg-muted">merged pull request</span> <Link to="/pr" className="text-fg hover:underline decoration-fg-dim">unkeyed/unkey #3395</Link> <span className="text-fg-muted">— <em>fix(ratelimit): correct sliding window boundary off-by-one</em></span></> },
  { time: "09:51", icon: "repo", body: <><span className="font-medium text-fg">chronark</span> <span className="text-fg-muted">created repository</span> <a href="#" className="text-fg hover:underline decoration-fg-dim">unkeyed/sentinel-rules</a></>, quote: "Curated firewall rules for the Gateway policy engine." },
  { time: "Yesterday", icon: "star", body: <><span className="font-medium text-fg">chronark</span> <span className="text-fg-muted">starred</span> <a href="#" className="text-fg hover:underline decoration-fg-dim">vercel/ai</a></> },
  { time: "Yesterday", icon: "issue", body: <><span className="font-medium text-fg">chronark</span> <span className="text-fg-muted">closed issue</span> <Link to="/issue" className="text-fg hover:underline decoration-fg-dim">unkeyed/unkey #3361</Link> <span className="text-fg-muted">— <em>cold-start latency on eu-west-2 over 800ms</em></span></> },
  { time: "2d ago", icon: "branch", body: <><span className="font-medium text-fg">chronark</span> <span className="text-fg-muted">opened a draft pull request in</span> <Link to="/pr" className="text-fg hover:underline decoration-fg-dim">unkeyed/unkey</Link> — <em>chore: bump go runtime to 1.24 across all services</em></> },
];

function Activity() {
  return (
    <>
      <h2 className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-fg-muted">Recent activity</h2>
      <section className="card">
        <div className="px-5">
          {ACTIVITY.map((a, i) => (
            <div key={i} className="flex items-start gap-4 border-b border-line py-3.5 last:border-b-0">
              <span className="w-[84px] shrink-0 mono-num text-[11px] text-fg-dim">{a.time}</span>
              <span className="grid size-[22px] place-items-center text-fg-muted shrink-0 -mt-px">
                {a.icon === "push" && <span className="text-green"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M11.93 8.5a4.002 4.002 0 0 1-7.86 0H.75a.75.75 0 0 1 0-1.5h3.32a4.002 4.002 0 0 1 7.86 0h3.32a.75.75 0 0 1 0 1.5h-3.32ZM8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg></span>}
                {a.icon === "merge" && <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218Z"/></svg>}
                {a.icon === "repo" && <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>}
                {a.icon === "star" && <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/></svg>}
                {a.icon === "issue" && <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"/></svg>}
                {a.icon === "branch" && <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0Z"/></svg>}
              </span>
              <div className="min-w-0 flex-1 text-[13px]">
                {a.body}
                {a.quote && (
                  <div className="mt-1 inline-block max-w-full overflow-hidden text-ellipsis whitespace-nowrap rounded-md border border-line bg-surface-2 px-2.5 py-1.5 font-mono text-xs text-fg-muted">
                    {a.quote}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
