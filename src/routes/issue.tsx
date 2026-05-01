import { createFileRoute, Link } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/issue")({
  component: IssuePage,
});

const A = {
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function IssuePage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="issues" />
      <Header />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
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
        <Link to="/issues">Issues</Link>
        <span className="text-fg-dim">/</span>
        <span className="font-mono text-xs text-fg-muted">#6013</span>
      </div>
      <h1 className="mb-3 text-[26px] font-semibold leading-[1.25] tracking-tight text-fg">
        Gateway policy returns 0 instead of 401/403 <span className="font-medium text-fg-muted">#6013</span>
      </h1>
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3 py-1 text-xs font-medium text-fg">
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" /> Open
        </span>
        <span className="text-[13px] text-fg-muted">
          <img src={A.perkinsjr} alt="" className="mx-1 inline size-4 rounded-full border border-white/10 align-[-3px]" />
          <strong className="text-fg">perkinsjr</strong> opened this issue yesterday · <strong className="text-fg">4</strong> comments
        </span>
        <span className="ml-auto text-[13px] text-fg-muted">
          Affects <Link to="/deployment" className="border-b border-fg-dim pb-px text-fg">v2.0.132</Link> in production
        </span>
      </div>
    </section>
  );
}

function Main() {
  return (
    <div>
      <Timeline />
      <ReplyBox />
    </div>
  );
}

function Timeline() {
  return (
    <div className="relative before:absolute before:left-[17px] before:top-0 before:bottom-0 before:w-px before:bg-line">
      <Comment author="perkinsjr" avatar={A.perkinsjr} role="core team" when="opened yesterday, 20:26">
        <p className="my-2"><strong className="text-fg">Reproduction</strong></p>
        <p className="my-2">Customer policy: deny if header <C>x-tenant-id</C> is missing on <C>/v1/keys.verify</C>. The policy compiles, ships, and the dashboard's dry-run shows the expected matches. But in production, requests that should be denied get back HTTP <strong className="text-fg">0</strong> (connection closed before response) instead of a proper <strong className="text-fg">401</strong> or <strong className="text-fg">403</strong>.</p>
        <p className="my-2">Reproduced on <C>us-east-1</C> and <C>eu-west-1</C> against <C>v2.0.132</C>:</p>
        <pre className="my-3 overflow-x-auto rounded-lg border border-line bg-surface-2 px-4 py-3 text-[12.5px] leading-snug">
{`$ curl -i https://api.unkey.com/v1/keys.verify \\
  -H "Authorization: Bearer unkey_xxx"

curl: (52) Empty reply from server`}
        </pre>
        <p className="my-2">Expected: <C>401 Unauthorized · {`{"error":"missing required header"}`}</C></p>

        <p className="my-2"><strong className="text-fg">What I think is happening</strong></p>
        <p className="my-2">The policy effect path goes through <C>http2.SetTrailers</C> after the body has already been flushed. When we deny <em>after</em> the headers are out, we close the stream instead of writing the status code. The 0 the customer is seeing is the closed connection.</p>
        <p className="my-2">This is bad on its own (broken contract) but worse because customer alerting that triggers on <C>5xx</C> never fires for these — they look like network blips.</p>

        <p className="my-2"><strong className="text-fg">Workaround</strong></p>
        <p className="my-2">Force the policy to evaluate <em>before</em> the upstream proxy decision instead of as a trailing effect. There's a path in <C>svc/gateway/policy/eval.go</C> that already supports this for <C>deny_with_status</C> — we should make it the default.</p>

        <p className="my-2"><strong className="text-fg">Affected versions</strong></p>
        <ul className="my-2 list-disc pl-5 text-fg-muted">
          <li>v2.0.132 (current production) ✗</li>
          <li>v2.0.131 ✗</li>
          <li>v2.0.130 ✗</li>
          <li>v2.0.129 ✗ (introduced here per <C>git bisect</C>)</li>
        </ul>
      </Comment>

      <Event icon={<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M1 7.775V2.75C1 1.784 1.784 1 2.75 1h5.025c.464 0 .91.184 1.238.513l6.25 6.25a1.75 1.75 0 0 1 0 2.474l-5.026 5.026a1.75 1.75 0 0 1-2.474 0l-6.25-6.25A1.75 1.75 0 0 1 1 7.775Z" /></svg>}>
        <Actor src={A.perkinsjr}>perkinsjr</Actor> added labels{" "}
        <span className="pill mx-0.5 border-red/30 bg-red/5 text-red">bug</span>
        <span className="pill mx-0.5">core team</span>
        · <When>yesterday</When>
      </Event>

      <Comment author="chronark" avatar={A.chronark} role="core team" when="commented yesterday, 22:14">
        <p className="my-2">Confirmed locally. The bisect points at <C>e2af71d</C> ("perf(gateway): inline trailer write") which moved the policy decision after the upstream first-flight write. That was wrong — we lost the cancellation path.</p>
        <p className="my-2">Two options:</p>
        <ol className="my-2 list-decimal pl-5 text-fg-muted">
          <li>Revert <C>e2af71d</C> entirely. Loses ~12% throughput on the gateway hot path.</li>
          <li>Keep the inline trailer writes for the <em>allow</em> path; route deny through the pre-flight evaluator. About a day of work.</li>
        </ol>
        <p className="my-2">I'd prefer (2). I'll open a PR if no objections.</p>
      </Comment>

      <Event icon={<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Z" /></svg>}>
        <Actor src={A.chronark}>chronark</Actor> linked pull request{" "}
        <Link to="/pr" className="mx-0.5 border-b border-fg-dim pb-px text-fg">#6018</Link>
        that will close this · <When>today, 09:42</When>
      </Event>

      <Comment author="Flo4604" avatar={A.flo} role="core team" when="commented today, 11:08">
        <p className="my-2">+1 on option 2. While we're in there: the deny-path metrics on Grafana are also wrong (missed counts), I'll file a separate issue but it's the same root cause.</p>
      </Comment>

      <Event icon={<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M2.75 2.5a.25.25 0 0 0-.25.25v8.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v1.69l2.22-2.22a.75.75 0 0 1 .53-.22h5.25a.25.25 0 0 0 .25-.25v-8.5a.25.25 0 0 0-.25-.25Z" /></svg>}>
        <span className="font-medium text-fg">Linear</span> referenced this issue from <strong className="text-fg">SUP-2143 · Customer report: 401 missing on /v1/keys.verify</strong> · <When>today, 14:30</When>
      </Event>
    </div>
  );
}

function ReplyBox() {
  return (
    <div className="ml-12 mt-4.5 rounded-xl border border-line bg-surface px-4 py-3.5">
      <div className="min-h-[60px] py-2.5 text-[13px] text-fg-dim">Leave a comment...</div>
      <div className="mt-1 flex justify-end gap-2 border-t border-line pt-2.5">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium hover:bg-surface-2">Close issue</button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas">Comment</button>
      </div>
    </div>
  );
}

function Comment({ author, avatar, role, when, children }: { author: string; avatar: string; role: string; when: string; children: React.ReactNode }) {
  return (
    <div className="relative mb-3.5 pl-12">
      <span className="absolute left-0 top-0 size-9 overflow-hidden rounded-full border border-white/10 bg-surface">
        <img src={avatar} alt="" className="!size-full !rounded-none object-cover" />
      </span>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2 text-xs text-fg-muted">
          <span><span className="font-medium text-fg">{author}</span><span className="ml-1.5 rounded-full border border-line-strong px-1.5 py-px text-[10px] uppercase tracking-wider text-fg-muted">{role}</span></span>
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

function When({ children }: { children: React.ReactNode }) { return <span className="text-[11px] text-fg-dim">{children}</span>; }
function C({ children }: { children: React.ReactNode }) { return <code className="rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-xs text-fg">{children}</code>; }

function Side() {
  return (
    <aside>
      <Box title="Assignees" gear>
        <div className="flex items-center gap-2 py-1 text-xs">
          <img src={A.chronark} alt="" className="size-[22px] rounded-full border border-white/10" />
          <span className="font-medium text-fg">chronark</span>
        </div>
      </Box>
      <Box title="Labels">
        <div className="flex flex-wrap gap-1.5">
          <span className="pill border-red/30 bg-red/5 text-red">bug</span>
          <span className="pill">core team</span>
          <span className="pill">gateway</span>
          <span className="pill border-amber/30 bg-amber/5 text-amber font-mono text-[9px]">P1</span>
        </div>
      </Box>
      <Box title="Affects">
        <Link to="/deployment" className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg">
          <span className="size-1.5 rounded-full bg-green ring-2 ring-green/15" />v2.0.132 production
        </Link>
        <div className="mt-2 font-mono text-[11px] text-fg-muted">introduced: <a href="#" className="border-b border-fg-dim pb-px text-fg">v2.0.129</a> · 4 days ago</div>
      </Box>
      <Box title="Linked PRs">
        <Link to="/pr" className="block py-1.5 text-xs">
          <span className="text-fg">#6018</span><span className="text-fg-muted"> fix(gateway): route deny through pre-flight evaluator</span>
          <div className="mt-0.5 font-mono text-[11px] text-fg-dim">open · chronark · 8/14 checks</div>
        </Link>
      </Box>
      <Box title="Milestone">
        <a href="#" className="border-b border-fg-dim pb-px text-xs text-fg">v2.0.133 patch</a>
        <div className="mt-1.5 text-[11px] text-fg-muted">2 of 3 closed · target this week</div>
      </Box>
      <Box title="Notifications">
        <div className="text-xs text-fg-muted">You're subscribed because you commented.</div>
        <button className="mt-2.5 w-full rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-fg hover:bg-surface-2">Unsubscribe</button>
      </Box>
    </aside>
  );
}

function Box({ title, gear, children }: { title: string; gear?: boolean; children: React.ReactNode }) {
  return (
    <div className="mb-4 border-b border-line pb-4 last:border-b-0 last:mb-0">
      <h4 className="mb-2.5 flex items-center justify-between text-[11px] font-semibold">
        {title}{gear && <a href="#" className="text-sm font-normal text-fg-muted">⚙</a>}
      </h4>
      {children}
    </div>
  );
}
