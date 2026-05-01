import { createFileRoute, Link } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/prs")({
  component: PrsPage,
});

type Pr = {
  num: string;
  title: string;
  who: string;
  avatar: string;
  branch?: string;
  labels?: { label: string; tone?: "bug" | "deps" | "draft" | "default" }[];
  preview?: { url: string; tone?: "default" | "amber" };
  meta?: string;
  age: string;
  ci: { state: "pass" | "fail" | "run" | "skip"; count: string };
  diff: { add: string; rm: string };
  comments?: number;
  state: "open" | "draft" | "fail";
};

const ROWS: Pr[] = [
  { num: "#5804", title: "feat: policy ai", who: "ogzhanolguncu", avatar: "https://avatars.githubusercontent.com/u/21091016?v=4", branch: "policy-ai", labels: [{ label: "feature" }], preview: { url: "pr-5804.unkey.app" }, meta: "opened Apr 20 · awaiting changes", age: "8 comments · 27d", ci: { state: "pass", count: "✓ 14/14" }, diff: { add: "+842", rm: "−128" }, state: "open" },
  { num: "#5447", title: "Eng 2586 portal poc", who: "mcstepp", avatar: "https://avatars.githubusercontent.com/u/7390124?v=4", branch: "eng-2586", labels: [{ label: "draft", tone: "draft" }], preview: { url: "preview building", tone: "amber" }, meta: "Apr 17", age: "3 comments · 30d", ci: { state: "run", count: "⊙ 5/14" }, diff: { add: "+2.3k", rm: "−411" }, state: "draft" },
  { num: "#5784", title: "chore(deps): bump next from 16.1.5 to 16.2.3 in /web", who: "dependabot", avatar: "https://avatars.githubusercontent.com/in/29110?v=4", branch: "dependabot/next-16.2.3", labels: [{ label: "dependencies", tone: "deps" }, { label: "javascript" }], meta: "Apr 15", age: "0 comments · 32d", ci: { state: "pass", count: "✓ 14/14" }, diff: { add: "+38", rm: "−38" }, state: "open" },
  { num: "#5466", title: "chore(deps): bump picomatch from 2.3.1 to 2.3.2 in /web", who: "dependabot", avatar: "https://avatars.githubusercontent.com/in/29110?v=4", labels: [{ label: "dependencies", tone: "deps" }], meta: "Apr 13", age: "2 comments · 34d", ci: { state: "fail", count: "✗ 11/14" }, diff: { add: "+12", rm: "−12" }, state: "fail" },
  { num: "#5614", title: "docs: remove infra docs from engineering", who: "imeyer", avatar: "https://avatars.githubusercontent.com/u/78000?v=4", branch: "imeyer/docs-cleanup", labels: [{ label: "docs" }], preview: { url: "pr-5614.unkey.app" }, meta: "Apr 8 · approved", age: "1 comment · 39d", ci: { state: "pass", count: "✓ 14/14" }, diff: { add: "+4", rm: "−486" }, state: "open" },
  { num: "#6018", title: "fix(gateway): route deny through pre-flight evaluator", who: "chronark", avatar: "https://avatars.githubusercontent.com/u/18246773?v=4", branch: "fix/gateway-deny-401", labels: [{ label: "bug", tone: "bug" }, { label: "core team" }], meta: "fixes #6013 · today", age: "2 comments · 1h", ci: { state: "run", count: "⊙ 8/14" }, diff: { add: "+412", rm: "−238" }, state: "open" },
  { num: "#5921", title: "feat(deploy): add per-region CPU autoscaling thresholds", who: "perkinsjr", avatar: "https://avatars.githubusercontent.com/u/45409975?v=4", branch: "deploy-permissions", labels: [{ label: "feature" }], preview: { url: "preview building 2m 18s", tone: "amber" }, meta: "3m ago", age: "0 comments · 3m", ci: { state: "run", count: "⊙ 12/14" }, diff: { add: "+318", rm: "−72" }, state: "open" },
  { num: "#5887", title: "refactor(zen): extract router into its own package", who: "chronark", avatar: "https://avatars.githubusercontent.com/u/18246773?v=4", branch: "zen/router-extract", labels: [{ label: "refactor" }], preview: { url: "pr-5887.unkey.app" }, meta: "4 days ago · awaiting review", age: "5 comments · 4d", ci: { state: "pass", count: "✓ 14/14" }, diff: { add: "+1.4k", rm: "−892" }, state: "open" },
  { num: "#5901", title: "Retry Let's Encrypt certificate issuance errors", who: "Flo4604", avatar: "https://avatars.githubusercontent.com/u/53355483?v=4", branch: "flo/cert-retry", labels: [{ label: "bug", tone: "bug" }], preview: { url: "pr-5901.unkey.app" }, meta: "5 days ago", age: "3 comments · 5d", ci: { state: "pass", count: "✓ 14/14" }, diff: { add: "+187", rm: "−42" }, state: "open" },
  { num: "#5926", title: "chore(deps): bump grpc-go from 1.65 to 1.66", who: "dependabot", avatar: "https://avatars.githubusercontent.com/in/29110?v=4", labels: [{ label: "dependencies", tone: "deps" }, { label: "go" }], meta: "3 days ago", age: "0 comments · 3d", ci: { state: "pass", count: "✓ 14/14" }, diff: { add: "+8", rm: "−8" }, state: "open" },
  { num: "#5950", title: "spike: explore replacing ClickHouse partition strategy", who: "chronark", avatar: "https://avatars.githubusercontent.com/u/18246773?v=4", branch: "spike/ch-partitioning", labels: [{ label: "draft", tone: "draft" }, { label: "analytics" }], meta: "2 days ago · for discussion only", age: "7 comments · 2d", ci: { state: "skip", count: "— skipped" }, diff: { add: "+2.1k", rm: "−1.8k" }, state: "draft" },
  { num: "#5972", title: "feat(cli): support --rollback <deployment-id>", who: "perkinsjr", avatar: "https://avatars.githubusercontent.com/u/45409975?v=4", branch: "cli-rollback-id", labels: [{ label: "feature" }, { label: "cli" }], preview: { url: "pr-5972.unkey.app" }, meta: "yesterday", age: "2 comments · 1d", ci: { state: "pass", count: "✓ 14/14" }, diff: { add: "+216", rm: "−54" }, state: "open" },
  { num: "#5985", title: "fix(ratelimit): correct sliding window boundary off-by-one", who: "ogzhanolguncu", avatar: "https://avatars.githubusercontent.com/u/21091016?v=4", branch: "fix/ratelimit-window", labels: [{ label: "bug", tone: "bug" }], meta: "yesterday · awaiting review", age: "1 comment · 1d", ci: { state: "pass", count: "✓ 14/14" }, diff: { add: "+18", rm: "−4" }, state: "open" },
  { num: "#5993", title: "test: add chaos suite for cross-region failover", who: "Flo4604", avatar: "https://avatars.githubusercontent.com/u/53355483?v=4", branch: "flo/chaos-failover", labels: [{ label: "test" }, { label: "infra" }], meta: "2 hours ago", age: "0 comments · 2h", ci: { state: "pass", count: "✓ 14/14" }, diff: { add: "+1.1k", rm: "−12" }, state: "open" },
];

function PrsPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="prs" />
      <FilterBar />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {ROWS.map((r) => <PrRow key={r.num} pr={r} />)}
        <Pagination total={51} shown={14} />
      </div>
    </>
  );
}

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["Open", "51", true], ["Merged", "5,328"], ["Closed", "412"], ["All", "5,791"]].map(([label, n, active]) => (
          <a key={label as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {label}<span className={`font-mono text-[10px] ${active ? "text-fg-muted" : "text-fg-dim"}`}>{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[480px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        is:pr is:open
      </div>
      {["Author", "Label", "Reviews", "Sort"].map((s) => (
        <a key={s} href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg hover:bg-surface-2">{s}</a>
      ))}
    </div>
  );
}

function PrRow({ pr }: { pr: Pr }) {
  const iconColor = pr.state === "fail" ? "fill-red" : pr.state === "draft" ? "fill-fg-muted" : "fill-green";
  const ciColor = pr.ci.state === "pass" ? "text-fg" : pr.ci.state === "fail" ? "text-red" : pr.ci.state === "run" ? "text-amber" : "text-fg-muted";
  return (
    <div className="flex items-start gap-3.5 border-t border-line px-5 py-3.5 hover:bg-surface-2 first:border-t-0">
      <svg className={`mt-0.5 size-4 shrink-0 ${iconColor}`} viewBox="0 0 16 16">
        <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Z" />
      </svg>
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link to="/pr" className="min-w-0 flex-1 truncate text-sm font-medium hover:underline decoration-fg-dim">{pr.title}</Link>
          <span className="font-mono text-[13px] font-medium text-fg-muted">{pr.num}</span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <img className="size-3.5 rounded-full border border-white/10" src={pr.avatar} alt="" />
          <span className="font-medium text-fg-muted">{pr.who}</span>
          {pr.branch && <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{pr.branch}</span>}
          {pr.labels?.map(({ label, tone }) => {
            const cls = tone === "bug" ? "border-red/30 bg-red/5 text-red" : tone === "draft" ? "text-fg-dim" : "";
            return <span key={label} className={`pill ${cls}`}>{label}</span>;
          })}
          {pr.preview && (
            pr.preview.tone === "amber" ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/25 bg-amber/5 px-2 py-px font-mono text-[10px] font-medium text-amber lowercase">
                <span className="size-1 rounded-full bg-amber [box-shadow:0_0_4px_rgba(251,191,36,0.6)]" /> {pr.preview.url}
              </span>
            ) : (
              <a href="#" className="inline-flex items-center gap-1.5 rounded-full border border-cyan/25 bg-cyan/5 px-2 py-px font-mono text-[10px] font-medium text-cyan lowercase">
                <span className="size-1 rounded-full bg-cyan [box-shadow:0_0_4px_rgba(34,211,238,0.6)]" /> {pr.preview.url}
              </a>
            )
          )}
          {pr.meta && <span className={pr.meta.includes("CI failing") ? "text-red" : ""}>{pr.meta}</span>}
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="inline-flex items-center gap-2 text-[11px]">
          <span className={`font-mono ${ciColor}`}>{pr.ci.count}</span>
          <span className="font-mono text-[10px]"><span className="text-green">{pr.diff.add}</span> <span className="text-red">{pr.diff.rm}</span></span>
        </span>
        <span className="font-mono text-[11px] text-fg-dim mono-num">{pr.age}</span>
      </div>
    </div>
  );
}

function Pagination({ total, shown }: { total: number; shown: number }) {
  return (
    <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3.5 text-xs text-fg-muted">
      <span>Showing <strong className="text-fg">{shown}</strong> of {total} open pull requests</span>
      <div className="flex gap-1">
        {["←", "1", "2", "3", "4", "→"].map((p, i) => (
          <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
        ))}
      </div>
    </div>
  );
}
