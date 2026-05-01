import { createFileRoute, Link } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/pr")({
  component: PrPage,
});

const A = {
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function PrPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="prs" />
      <Header />
      <SubTabs />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <Main />
        <Side />
      </div>
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 border-b border-line pb-5">
      <div className="mb-2 flex items-center gap-2 text-[13px] text-fg-muted">
        <Link to="/prs">Pull requests</Link>
        <span className="text-fg-dim">/</span>
        <span className="font-mono text-xs text-fg-muted">#5804</span>
      </div>
      <h1 className="mb-3 text-[26px] font-semibold leading-[1.2] tracking-tight text-fg">
        feat: policy ai <span className="font-medium text-fg-muted">#5804</span>
      </h1>
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3 py-1 text-xs font-medium text-fg">
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" /> Open
        </span>
        <span className="text-[13px] text-fg-muted">
          <img src={A.ogzhan} alt="" className="mx-1 inline size-4 rounded-full border border-white/10 align-[-3px]" />
          <strong className="text-fg">ogzhanolguncu</strong> wants to merge <strong className="text-fg">14 commits</strong> into{" "}
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg">main</span>{" "}
          from{" "}
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg">policy-ai</span>
        </span>
        <span className="ml-auto text-[13px] text-fg-muted">
          opened <strong className="text-fg">Apr 20</strong> · 27 days ago
        </span>
      </div>
    </section>
  );
}

function SubTabs() {
  return (
    <nav className="mb-5 flex gap-1 overflow-x-auto border-b border-line">
      {[
        { label: "Conversation", count: "9", active: true },
        { label: "Commits", count: "14" },
        { label: "Checks", count: "14" },
        { label: "Files changed", count: "37" },
      ].map((t) => (
        <a key={t.label} href="#" className={`-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-[13px] ${t.active ? "border-fg text-fg" : "border-transparent text-fg-muted hover:text-fg"}`}>
          {t.label}
          <span className="rounded-full border border-line-strong bg-surface px-1.5 py-px font-mono text-[11px] text-fg-muted">{t.count}</span>
        </a>
      ))}
      <Link to="/deployment" className="-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 border-transparent px-3.5 py-2.5 text-[13px] text-fg-muted hover:text-fg">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/25 bg-cyan/5 px-1.5 py-px font-mono text-[10px] font-medium text-cyan lowercase">
          <span className="size-1 rounded-full bg-cyan [box-shadow:0_0_4px_rgba(34,211,238,0.6)]" />preview
        </span>
      </Link>
    </nav>
  );
}

function Main() {
  return (
    <div>
      <Timeline />
      <MergeBox />
    </div>
  );
}

function Timeline() {
  return (
    <div className="relative before:absolute before:left-[17px] before:top-0 before:bottom-0 before:w-px before:bg-line">
      <Comment author="ogzhanolguncu" avatar={A.ogzhan} role="author" when="commented Apr 20">
        <h2 className="mb-2 text-[17px] font-semibold tracking-tight">Adds AI-assisted policy authoring to the Gateway product</h2>
        <p className="my-2">Currently users write firewall policies as raw <C>YAML</C> with <C>conditions</C> and <C>effects</C> trees. This is hard to get right — the most common reason customer policies don't fire is malformed boolean logic or a typo in a header name.</p>
        <p className="my-2">This PR introduces <strong className="font-semibold text-fg">Policy AI</strong>: a natural-language to policy compiler that produces validated YAML.</p>
        <pre className="my-3 overflow-x-auto rounded-lg border border-line bg-surface-2 px-4 py-3 text-[12.5px] leading-snug">
{`// before
conditions:
  all_of:
    - http.path: "/v1/keys.*"
    - request.rate: "> 100/min"
effects:
  - deny: "too many key lookups"

// after — prompt input
"block anyone hitting the keys api more than 100 times per minute"`}
        </pre>

        <h2 className="mt-4 text-[15px] font-semibold tracking-tight">Approach</h2>
        <ul className="my-2.5 list-disc pl-5 text-fg-muted">
          <li className="my-1">Parse the prompt with a small distilled model (run locally in the dashboard, no round-trip)</li>
          <li className="my-1">Compile into the existing intermediate AST — <strong className="text-fg">same validator, same execution path</strong></li>
          <li className="my-1">Render the YAML into the policy editor for review before save</li>
          <li className="my-1">Include a <C>--dry-run</C> on the API so you can test against last 1h of traffic</li>
        </ul>

        <h2 className="mt-4 text-[15px] font-semibold tracking-tight">Checklist</h2>
        <ul className="my-2.5 ml-0 list-none">
          {[
            ["Compiler frontend (`pkg/policy/ai`)", true],
            ["Round-trip tests against existing policy fixtures", true],
            ["Dashboard UI with diff view", true],
            ["Dry-run endpoint `POST /v1/policies.dryRun`", true],
            ["Telemetry on prompt → policy success rate (waiting on @perkinsjr review)", false],
            ["Docs page + 3 example prompts", false],
          ].map(([text, done], i) => (
            <li key={i} className="my-1 text-fg-muted">
              <span className={`mr-1.5 font-mono ${done ? "text-fg" : "text-fg-dim"}`}>{done ? "☒" : "☐"}</span>
              {text as string}
            </li>
          ))}
        </ul>
        <p className="mt-3.5 text-fg-muted">Closes <Link to="/issue" className="border-b border-fg-dim text-fg">#5780</Link>. Preview deployed below.</p>
      </Comment>

      <PreviewDeploy />

      <Event icon={<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0ZM8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm.5 4.75v3.5l3 1.5-.5 1L7 8.5V4.75Z" /></svg>}>
        <span className="font-medium text-fg">CI</span> started running 14 checks · <When>Apr 20</When>
      </Event>

      <Event icon={<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M10.5 5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z" /></svg>}>
        <Actor src={A.ogzhan}>ogzhanolguncu</Actor> requested review from <Actor src={A.perkinsjr}>perkinsjr</Actor> and <Actor src={A.chronark}>chronark</Actor>
        <When> · Apr 21</When>
      </Event>

      <Comment author="perkinsjr" avatar={A.perkinsjr} roleColor="amber" role="requested changes" when="reviewed Apr 22">
        <p className="my-2">Like the direction. Two things before this can land:</p>
        <p className="my-2">1) The prompt-to-AST compiler should never silently ignore unknown header names — that's how customers end up with policies that look right but never fire. Throw, and surface in the UI.</p>
        <p className="my-2">2) On the dry-run, please cap matched-request lookback at <strong className="text-fg">1 hour</strong>. Anything longer and we're reading from cold storage which will hammer ClickHouse.</p>
        <ReviewBlock />
      </Comment>

      <Event icon={<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M11.93 8.5a4.002 4.002 0 0 1-7.86 0H.75a.75.75 0 0 1 0-1.5h3.32a4.002 4.002 0 0 1 7.86 0h3.32a.75.75 0 0 1 0 1.5h-3.32ZM8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></svg>}>
        <Actor src={A.ogzhan}>ogzhanolguncu</Actor> pushed 2 commits ·{" "}
        <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-muted">5f1d4e9</code>{" "}
        reject unknown headers + cap dry-run window <When> · 2 hours ago</When>
      </Event>

      <Event icon={<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M5 .75a.75.75 0 0 1 .75.75v6.69l3.22-3.22a.75.75 0 0 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.22 3.22V1.5A.75.75 0 0 1 5 .75ZM2 12a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 2 12Z" /></svg>}>
        <span className="font-medium text-fg">Preview</span> redeployed to{" "}
        <Link to="/deployment" className="inline-flex items-center gap-1.5 rounded-full border border-cyan/25 bg-cyan/5 px-1.5 py-px font-mono text-[10px] font-medium text-cyan lowercase">
          <span className="size-1 rounded-full bg-cyan [box-shadow:0_0_4px_rgba(34,211,238,0.6)]" />pr-5804.unkey.app
        </Link>{" "}
        · 56s · <When>2 hours ago</When>
      </Event>

      <Event icon={<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" /></svg>}>
        <span className="font-medium text-fg">CI</span> 14 of 14 checks passed · 6m 41s · <When>2 hours ago</When>
      </Event>

      <Comment author="chronark" avatar={A.chronark} roleColor="green" role="approved" when="reviewed 1 hour ago">
        <p className="my-2">Tested against my key-lookup-spam policy on the preview and it round-trips cleanly. The unknown-header rejection is the right call.</p>
        <p className="my-2">One last note before merge: please add the prompt + generated YAML to the analytics events so we can measure how often the AI's first guess is the one users keep. We can do this in a follow-up if it's not landed by EOD.</p>
        <p className="my-2 text-fg-muted">LGTM otherwise.</p>
      </Comment>
    </div>
  );
}

function PreviewDeploy() {
  return (
    <div className="relative ml-12 my-4.5 overflow-hidden rounded-xl border border-line bg-gradient-to-b from-cyan/[0.04] to-surface px-5 py-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(34,211,238,0.06),transparent_50%)]" />
      <h3 className="relative mb-2.5 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
        <span className="size-1.5 rounded-full bg-cyan [box-shadow:0_0_6px_rgba(34,211,238,0.5)]" />Preview deployment · ready
      </h3>
      <div className="relative mb-3 flex items-center gap-2.5">
        <Link to="/deployment" className="border-b border-fg-dim pb-px font-mono text-[15px] font-medium text-fg hover:border-cyan hover:text-cyan">pr-5804.unkey.app</Link>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-muted"><path d="M7 17 17 7M7 7h10v10" /></svg>
      </div>
      <div className="relative grid grid-cols-4 gap-4 font-mono text-[11px] text-fg-muted">
        {[["commit", "5f1d4e9"], ["build", "56s"], ["region", "us-east-1"], ["updated", "2 min ago"]].map(([k, v]) => (
          <div key={k}><span>{k}</span><span className="block mt-0.5 text-[13px] font-medium text-fg">{v}</span></div>
        ))}
      </div>
    </div>
  );
}

function ReviewBlock() {
  return (
    <div className="my-3.5 overflow-hidden rounded-lg border border-line bg-surface-2">
      <div className="border-b border-line bg-canvas px-3.5 py-2 font-mono text-[11px] text-fg-muted">pkg/policy/ai/compile.go</div>
      {[
        ["142", "142", "norm", " func (c *Compiler) resolveHeader(name string) (*Field, error) {"],
        ["+", "143", "add", "+\tif !c.schema.HasHeader(name) {"],
        ["+", "144", "add", `+\t\treturn nil, fmt.Errorf("unknown header %q", name)`],
        ["+", "145", "add", "+\t}"],
        ["143", "146", "norm", " \treturn c.schema.Header(name), nil"],
        ["144", "147", "norm", " }"],
      ].map(([a, b, kind, code], i) => {
        const lnCls = kind === "add" ? "text-green bg-green/[0.04]" : kind === "rm" ? "text-red" : "text-fg-dim";
        const codeCls = kind === "add" ? "bg-green/[0.06] text-fg" : kind === "rm" ? "bg-red/[0.04] text-fg-muted line-through decoration-red" : "text-fg-muted";
        return (
          <div key={i} className="grid grid-cols-[36px_36px_1fr] font-mono text-xs leading-relaxed">
            <span className={`border-r border-line bg-surface-2 px-2 text-right ${lnCls}`}>{a}</span>
            <span className={`border-r border-line bg-surface-2 px-2 text-right ${lnCls}`}>{b}</span>
            <span className={`overflow-hidden whitespace-pre px-3 ${codeCls}`}>{code}</span>
          </div>
        );
      })}
      <div className="border-t border-line bg-canvas px-3.5 py-2.5 font-sans text-[13px] leading-snug text-fg-muted">
        <span className="font-medium text-fg">perkinsjr</span> — this is the change I want. Right now `resolveHeader` returns nil silently and the policy compiles to a no-op. Reject unknown headers loudly.
      </div>
    </div>
  );
}

function Comment({ author, avatar, role, roleColor, when, children }: { author: string; avatar: string; role?: string; roleColor?: "amber" | "green"; when: string; children: React.ReactNode }) {
  const roleCls = roleColor === "amber" ? "text-amber border-amber/30" : roleColor === "green" ? "text-green border-green/30" : "border-line-strong text-fg-muted";
  return (
    <div className="relative mb-3.5 pl-12">
      <span className="absolute left-0 top-0 size-9 overflow-hidden rounded-full border border-white/10 bg-surface">
        <img src={avatar} alt="" className="!size-full !rounded-none object-cover" />
      </span>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2 text-xs text-fg-muted">
          <span><span className="font-medium text-fg">{author}</span>{role && <span className={`ml-1.5 rounded-full border px-1.5 py-px text-[10px] uppercase tracking-wider ${roleCls}`}>{role}</span>}</span>
          <span className="font-mono text-[11px] text-fg-dim">{when}</span>
        </div>
        <div className="px-4 py-4 text-sm leading-relaxed text-fg">{children}</div>
      </div>
    </div>
  );
}

function Event({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="relative py-3.5 pl-12 text-[13px] text-fg-muted">
      <span className="absolute left-2 top-3 grid size-5 place-items-center rounded-full border border-line-strong bg-canvas text-fg-muted">{icon}</span>
      {children}
    </div>
  );
}

function Actor({ src, children }: { src: string; children: React.ReactNode }) {
  return <span className="font-medium text-fg"><img src={src} alt="" className="mr-1 inline size-4 rounded-full border border-white/10 align-[-3px]" />{children}</span>;
}

function When({ children }: { children: React.ReactNode }) {
  return <span className="text-[11px] text-fg-dim">{children}</span>;
}

function C({ children }: { children: React.ReactNode }) {
  return <code className="rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-xs text-fg">{children}</code>;
}

function MergeBox() {
  return (
    <div className="mt-4.5 flex items-center gap-3.5 rounded-xl border border-line bg-surface px-5 py-4">
      <div className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong bg-surface-2 text-amber">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0Z" /></svg>
      </div>
      <div className="flex-1 text-[13px]">
        <strong className="text-fg">1 review requested changes</strong>, 1 approval received
        <p className="mt-1 text-xs text-fg-muted">Address @perkinsjr's request before merge. Auto-rebase will run on merge.</p>
      </div>
      <div className="flex gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium hover:bg-surface-2">View checks</button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">Squash and merge</button>
      </div>
    </div>
  );
}

function Side() {
  return (
    <aside className="flex flex-col gap-4">
      <Box title="Reviewers" gear>
        <Person src={A.perkinsjr} name="perkinsjr" badge="requested changes" badgeColor="amber" />
        <Person src={A.chronark} name="chronark" badge="approved" badgeColor="green" />
        <Person src={A.flo} name="Flo4604" badge="pending" badgeColor="dim" />
      </Box>
      <Box title="Assignees" gear>
        <Person src={A.ogzhan} name="ogzhanolguncu" />
      </Box>
      <Box title="Labels" gear>
        <div className="flex flex-wrap gap-1.5">
          <span className="pill">feature</span>
          <span className="pill">gateway</span>
          <span className="pill">policy</span>
          <span className="pill">ai</span>
        </div>
      </Box>
      <Box title="Milestone">
        <div className="text-xs text-fg-muted">
          <a href="#" className="border-b border-fg-dim pb-px text-fg">v2.1 · Q2 platform</a>
          <div className="mt-1.5">8 of 14 closed · due Jun 30</div>
          <div className="mt-1.5 h-1 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-fg-muted" style={{ width: "57%" }} /></div>
        </div>
      </Box>
      <Box title="Linked issues">
        <Link to="/issue" className="block py-1 text-xs text-fg-muted">
          <span className="text-fg">#5780</span> Add AI-assisted policy editor to dashboard
        </Link>
      </Box>
      <Box title="Deployment">
        <Link to="/deployment" className="inline-flex items-center gap-1.5 rounded-full border border-cyan/25 bg-cyan/5 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan lowercase">
          <span className="size-1 rounded-full bg-cyan [box-shadow:0_0_4px_rgba(34,211,238,0.6)]" />pr-5804.unkey.app
        </Link>
        <div className="mt-2 font-mono text-[11px] text-fg-muted">commit 5f1d4e9 · 56s build · ready 2m ago</div>
      </Box>
      <Checks />
    </aside>
  );
}

function Box({ title, gear, children }: { title: string; gear?: boolean; children: React.ReactNode }) {
  return (
    <div className="border-b border-line pb-4 last:border-b-0">
      <h4 className="mb-2.5 flex items-center justify-between text-[11px] font-semibold">
        {title}{gear && <a href="#" className="text-sm font-normal text-fg-muted">⚙</a>}
      </h4>
      {children}
    </div>
  );
}

function Person({ src, name, badge, badgeColor }: { src: string; name: string; badge?: string; badgeColor?: "amber" | "green" | "dim" }) {
  const cls = badgeColor === "amber" ? "text-amber" : badgeColor === "green" ? "text-green" : "text-fg-dim";
  return (
    <div className="flex items-center gap-2 py-1 text-xs">
      <img src={src} alt="" className="size-[22px] rounded-full border border-white/10" />
      <span className="font-medium text-fg">{name}</span>
      {badge && <span className={`ml-auto font-mono text-[10px] uppercase tracking-wider ${cls}`}>{badge}</span>}
    </div>
  );
}

function Checks() {
  return (
    <div className="rounded-xl border border-line bg-surface px-3.5 py-3">
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-medium text-fg">Checks</span>
        <span className="font-mono text-[11px] text-fg-muted">14 of 14 passed</span>
      </div>
      {[
        ["test (go-1.24)", "2m 14s"],
        ["test (race)", "3m 02s"],
        ["lint (golangci)", "42s"],
        ["build (linux/amd64)", "1m 18s"],
        ["build (linux/arm64)", "1m 24s"],
        ["buf-lint", "3s"],
        ["buf-breaking", "5s"],
        ["policy-fixtures", "8s"],
        ["+ 6 more", ""],
      ].map(([n, dur]) => (
        <div key={n} className="flex items-center gap-2 py-1 font-mono text-[11px] text-fg-muted">
          <span className="w-3 text-fg">✓</span>
          <span className="flex-1 truncate">{n}</span>
          <span className="text-fg-dim mono-num">{dur}</span>
        </div>
      ))}
    </div>
  );
}
