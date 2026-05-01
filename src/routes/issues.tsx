import { createFileRoute, Link } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/issues")({
  component: IssuesPage,
});

type Iss = {
  num: string;
  title: string;
  who: string;
  avatar: string;
  labels?: { label: string; tone?: "bug" | "p1" | "default" }[];
  meta?: string;
  age: string;
  comments: number;
  assignees?: string[];
};

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
};

const ROWS: Iss[] = [
  { num: "#6013", title: "Gateway policy returns 0 instead of 401/403", who: "perkinsjr", avatar: A.perkinsjr, labels: [{ label: "bug", tone: "bug" }, { label: "core team" }, { label: "P1", tone: "p1" }, { label: "gateway" }], meta: "affects v2.0.132 · linked PR #6018", age: "1d", comments: 4, assignees: [A.chronark] },
  { num: "#6017", title: "Split pasted key=value in environment variable modal", who: "chronark", avatar: A.chronark, labels: [{ label: "ux" }, { label: "dashboard" }], age: "today", comments: 1 },
  { num: "#6016", title: "Make deployment filter searchable and cap results", who: "Flo4604", avatar: A.flo, labels: [{ label: "ux" }, { label: "dashboard" }], age: "today", comments: 1 },
  { num: "#6015", title: "Retry Let's Encrypt certificate issuance errors", who: "Flo4604", avatar: A.flo, labels: [{ label: "bug", tone: "bug" }, { label: "deploy" }], age: "today", comments: 2, assignees: [A.flo] },
  { num: "#6014", title: "Allow keys to have deploy permissions for certain projects", who: "perkinsjr", avatar: A.perkinsjr, labels: [{ label: "enhancement" }, { label: "deploy" }], age: "1d", comments: 1 },
  { num: "#5998", title: "Cold-start latency on sa-east-1 over 800ms", who: "chronark", avatar: A.chronark, labels: [{ label: "bug", tone: "bug" }, { label: "infra" }, { label: "deploy" }], meta: "affects v2.0.132", age: "2d", comments: 7, assignees: [A.chronark, A.flo] },
  { num: "#5993", title: "OpenAPI diff viewer crashes on schemas with circular $ref", who: "perkinsjr", avatar: A.perkinsjr, labels: [{ label: "bug", tone: "bug" }, { label: "dashboard" }], age: "3d", comments: 3 },
  { num: "#5987", title: "Add HTTP/2 cleartext support to the gateway proxy", who: "imeyer", avatar: A.imeyer, labels: [{ label: "enhancement" }, { label: "gateway" }], age: "3d", comments: 5 },
  { num: "#5972", title: "CLI: `unkey deploy --rollback` should support specific deployment ID", who: "chronark", avatar: A.chronark, labels: [{ label: "enhancement" }, { label: "cli" }], meta: "linked PR #5972", age: "4d", comments: 4, assignees: [A.perkinsjr] },
  { num: "#5950", title: "Document Domain Connect provider list and fallback behaviour", who: "Flo4604", avatar: A.flo, labels: [{ label: "docs" }, { label: "deploy" }], age: "5d", comments: 0 },
  { num: "#5780", title: "Add AI-assisted policy editor to dashboard", who: "ogzhanolguncu", avatar: A.ogzhan, labels: [{ label: "enhancement" }, { label: "gateway" }, { label: "dashboard" }], meta: "linked PR #5804", age: "12d", comments: 14, assignees: [A.ogzhan] },
  { num: "#5712", title: "Support multi-region database for usage analytics", who: "perkinsjr", avatar: A.perkinsjr, labels: [{ label: "enhancement" }, { label: "analytics" }], age: "18d", comments: 9 },
  { num: "#5688", title: "Show diff between deploy environment variables on promote", who: "chronark", avatar: A.chronark, labels: [{ label: "enhancement" }, { label: "deploy" }, { label: "good first issue" }], age: "22d", comments: 6 },
];

function IssuesPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="issues" />
      <FilterBar />
      <LabelStrip />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {ROWS.map((r) => <IssueRow key={r.num} iss={r} />)}
        <Pagination />
      </div>
    </>
  );
}

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["Open", "192", true], ["Closed", "3,847"]].map(([label, n, active]) => (
          <a key={label as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {label}<span className={`font-mono text-[10px] ${active ? "text-fg-muted" : "text-fg-dim"}`}>{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[480px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        is:issue is:open
      </div>
      {["Author", "Label", "Assignee", "Sort"].map((s) => (
        <a key={s} href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg hover:bg-surface-2">{s}</a>
      ))}
    </div>
  );
}

function LabelStrip() {
  const labels: Array<[string, string, string]> = [
    ["bug", "var(--color-red)", "38"],
    ["enhancement", "var(--color-fg-muted)", "71"],
    ["good first issue", "var(--color-fg-muted)", "14"],
    ["gateway", "var(--color-fg-muted)", "22"],
    ["dashboard", "var(--color-fg-muted)", "31"],
    ["deploy", "var(--color-fg-muted)", "19"],
    ["P1", "var(--color-amber)", "8"],
    ["P0", "var(--color-red)", "1"],
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-surface px-4 py-3">
      <span className="mr-2 self-center font-mono text-[11px] uppercase tracking-wider text-fg-muted">Top labels</span>
      {labels.map(([name, color, ct]) => (
        <a key={name} href="#" className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface-2 px-2 py-px text-[11px] text-fg-muted hover:text-fg">
          <span className="size-2 rounded-full" style={{ background: color }} />
          {name}<span className="font-mono text-[10px] text-fg-dim">{ct}</span>
        </a>
      ))}
    </div>
  );
}

function IssueRow({ iss }: { iss: Iss }) {
  return (
    <div className="flex items-start gap-3.5 border-t border-line px-5 py-3.5 hover:bg-surface-2 first:border-t-0">
      <svg className="mt-0.5 size-4 shrink-0 fill-green" viewBox="0 0 16 16">
        <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
        <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z" />
      </svg>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/issue" className="min-w-0 truncate text-sm font-medium hover:underline decoration-fg-dim">{iss.title}</Link>
          <span className="font-mono text-[13px] font-medium text-fg-muted">{iss.num}</span>
          {iss.labels?.map(({ label, tone }) => {
            const cls = tone === "bug" ? "border-red/30 bg-red/5 text-red" : tone === "p1" ? "border-amber/30 bg-amber/5 text-amber font-mono text-[9px]" : "";
            return <span key={label} className={`pill ${cls}`}>{label}</span>;
          })}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          opened by <img className="size-3.5 rounded-full border border-white/10" src={iss.avatar} alt="" />
          <span className="font-medium text-fg-muted">{iss.who}</span>
          {iss.meta && <span>· {iss.meta}</span>}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {iss.assignees && (
          <span className="flex">
            {iss.assignees.map((a, i) => (
              <img key={i} src={a} alt="" className="size-[18px] rounded-full border-2 border-canvas" style={{ marginLeft: i === 0 ? 0 : -6 }} />
            ))}
          </span>
        )}
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-fg-muted">💬 {iss.comments}</span>
        <span className="min-w-[60px] text-right font-mono text-[11px] text-fg-dim mono-num">{iss.age}</span>
      </div>
    </div>
  );
}

function Pagination() {
  return (
    <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3.5 text-xs text-fg-muted">
      <span>Showing <strong className="text-fg">12</strong> of 192 open issues</span>
      <div className="flex gap-1">
        {["←", "1", "2", "3", "…", "17", "→"].map((p, i) => (
          <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
        ))}
      </div>
    </div>
  );
}
