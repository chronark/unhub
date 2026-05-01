import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/assistant")({
  component: AssistantPage,
});

function AssistantPage() {
  return (
    <>
      <Header />
      <StatusBar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_1fr_280px]">
        <ConversationsSidebar />
        <ChatColumn />
        <ContextPanel />
      </div>
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Assistant</span>
        </div>
        <h1 className="flex items-center gap-2.5 text-[28px] font-semibold leading-[1.1] tracking-tighter">
          <span className="relative inline-flex size-6 items-center justify-center rounded-md border border-cyan/40 bg-cyan/[0.06] [box-shadow:0_0_18px_rgba(34,211,238,0.18)]">
            <span className="font-mono text-[11px] font-bold text-cyan">U</span>
          </span>
          Unkey Assistant
        </h1>
        <div className="mt-2 text-xs text-fg-muted">
          Generate firewall rules, queries, and configs from natural language
          <span className="text-fg-dim"> · powered by </span>
          <span className="text-fg">GPT-4</span>
          <span className="text-fg-dim"> (or whatever)</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          ⌘K Commands
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          History
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + New conversation
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   STATUS BAR
   ========================================================================= */

function StatusBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-cyan/20 bg-cyan/[0.03] px-4 py-2.5 font-mono text-[11px]">
      <span className="relative flex size-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
        <span className="relative inline-flex size-2 rounded-full bg-cyan" />
      </span>
      <span className="text-cyan">Connected to chronark workspace</span>
      <span className="text-fg-dim">·</span>
      <span className="text-fg-muted">read-only mode</span>
      <span className="text-fg-dim">·</span>
      <span className="text-fg-muted">
        <strong className="mono-num text-fg">8,247</strong> docs indexed
      </span>
      <span className="text-fg-dim">(your APIs, keys, logs)</span>
      <span className="ml-auto text-fg-dim">vector index synced 2m ago</span>
    </div>
  );
}

/* =========================================================================
   CONVERSATIONS SIDEBAR
   ========================================================================= */

const CONVS_TODAY = [
  {
    id: "c_412",
    title: "Block credential stuffing",
    preview: "Looks good. Promote to shadow first.",
    ts: "now",
    active: true,
  },
  {
    id: "c_411",
    title: "Why is fireworks-ai p99 elevated?",
    preview: "the last deploy added a sync flush in /v1/keys.verify",
    ts: "1h",
  },
  {
    id: "c_410",
    title: "Find all keys without an identity",
    preview: "Generated query. 1,842 keys match — would you like to bulk attach?",
    ts: "3h",
  },
];

const CONVS_YESTERDAY = [
  {
    id: "c_408",
    title: "Generate retention policy",
    preview: "Drafted policy 'audit-1y-pii-30d' — review before applying.",
    ts: "yesterday",
  },
];

const CONVS_LAST_WEEK = [
  {
    id: "c_399",
    title: "Migrate keys from Clerk",
    preview: "Mapped 12 of 14 fields. 2 fields require manual review.",
    ts: "4d",
  },
  {
    id: "c_392",
    title: "Set up SSO group mappings",
    preview: "Mapped Okta groups → Unkey roles. Saved as draft.",
    ts: "5d",
  },
  {
    id: "c_388",
    title: "Audit policy review",
    preview: "Found 3 rules that overlap. Recommend consolidating wf_018* into one.",
    ts: "6d",
  },
];

function ConversationsSidebar() {
  return (
    <aside className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-3 py-2.5">
        <button className="flex w-full items-center justify-center gap-1.5 rounded-md border border-cyan/30 bg-cyan/[0.05] px-3 py-1.5 text-[12px] font-medium text-cyan hover:bg-cyan/[0.08]">
          + New conversation
        </button>
        <div className="mt-2 flex items-center gap-2 rounded-md border border-line bg-surface-2 px-2 py-1">
          <span className="text-[10px] text-fg-dim">⌕</span>
          <input
            placeholder="Search conversations…"
            className="w-full bg-transparent font-mono text-[11px] text-fg placeholder:text-fg-dim focus:outline-none"
          />
        </div>
      </div>

      <div className="max-h-[640px] overflow-y-auto pb-2">
        <ConvGroup label="Today" items={CONVS_TODAY} />
        <ConvGroup label="Yesterday" items={CONVS_YESTERDAY} />
        <ConvGroup label="Last week" items={CONVS_LAST_WEEK} />
      </div>

      <div className="border-t border-line bg-surface-2 px-3 py-2 text-[10px] text-fg-muted">
        <div className="flex items-center justify-between">
          <span>23 conversations · last 30d</span>
          <a href="#" className="hover:text-fg">archive</a>
        </div>
      </div>
    </aside>
  );
}

function ConvGroup({
  label,
  items,
}: {
  label: string;
  items: Array<{ id: string; title: string; preview: string; ts: string; active?: boolean }>;
}) {
  return (
    <div className="mt-1">
      <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        {label}
      </div>
      {items.map((c) => (
        <button
          key={c.id}
          className={`block w-full border-l-2 px-3 py-2 text-left transition hover:bg-surface-2 ${
            c.active
              ? "border-l-cyan bg-cyan/[0.04]"
              : "border-l-transparent"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`truncate text-[12px] font-medium ${
                c.active ? "text-cyan" : "text-fg"
              }`}
            >
              {c.title}
            </span>
            <span className="shrink-0 font-mono text-[10px] text-fg-dim">{c.ts}</span>
          </div>
          <div className="mt-0.5 truncate text-[11px] text-fg-muted">{c.preview}</div>
        </button>
      ))}
    </div>
  );
}

/* =========================================================================
   CHAT COLUMN
   ========================================================================= */

function ChatColumn() {
  return (
    <section className="flex min-h-[760px] flex-col overflow-hidden rounded-xl border border-line bg-surface">
      {/* conversation header */}
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-[13px] font-medium">Block credential stuffing</h3>
            <span className="rounded-full border border-cyan/30 bg-cyan/[0.05] px-2 py-px font-mono text-[10px] text-cyan">
              firewall
            </span>
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-dim">
            8 messages · started 14m ago · context: 3 rules + 24h logs
          </div>
        </div>
        <div className="flex shrink-0 gap-1.5 font-mono text-[10px]">
          <button className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:text-fg">
            ✎ rename
          </button>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:text-fg">
            ↗ share
          </button>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:text-fg">
            ⤓ export
          </button>
        </div>
      </div>

      {/* messages scroller */}
      <div className="flex-1 overflow-y-auto px-5 py-5">
        <Messages />
      </div>

      {/* composer */}
      <Composer />
    </section>
  );
}

/* =========================================================================
   MESSAGES
   ========================================================================= */

function Messages() {
  return (
    <div className="space-y-7">
      <UserMessage>
        Help me write a firewall rule that blocks credential stuffing on{" "}
        <code className="font-mono text-[12px] text-cyan">/v1/auth</code>.
      </UserMessage>

      <AssistantMessage>
        <p>
          Credential stuffing is when attackers replay leaked username/password pairs against your
          login endpoint. The fingerprint is usually:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-fg-muted">
          <li>High failure rate from a small set of source IPs</li>
          <li>Distributed across many usernames (no single account targeted)</li>
          <li>Often from datacenter ASNs (DigitalOcean, OVH, residential proxies)</li>
        </ul>
        <p className="mt-3">
          Before I draft a rule, two questions: what's your acceptable failure threshold per IP, and
          do you want to <em>block</em>, <em>challenge</em>, or <em>ratelimit</em>?
        </p>
        <p className="mt-3 text-fg-muted">A starting draft you can edit:</p>
        <CodeBlock lang="yaml">
{`id: wf_auth_stuffing
match:
  path: "/v1/auth/login"
  request.fail_count > 5/min
action: challenge
emit:
  - audit
  - slack: "#sec-alerts"`}
        </CodeBlock>
        <AssistantActions />
      </AssistantMessage>

      <UserMessage>
        I want to block IPs that fail more than 50 logins in 5 minutes, but only after their first
        10 failures.
      </UserMessage>

      <AssistantMessage>
        <p>
          Got it. The two-phase threshold (warm-up of 10 failures, then a 50-in-5min trip) keeps
          legit users who fat-finger their password from getting blocked. Rule expression:
        </p>
        <CodeBlock lang="expr">
{`match.path == '/v1/auth/login'
  AND request.fail_count > 10
  AND fail_rate_per_ip > 50/5min`}
        </CodeBlock>
        <p className="mt-3 text-fg-muted">Inline preview in the visual policy editor:</p>
        <RulePreviewCard />
        <AssistantActions />
      </AssistantMessage>

      <UserMessage>Test it.</UserMessage>

      <AssistantMessage>
        <p>
          Replaying against the last 24h of <code className="font-mono text-[12px] text-cyan">/v1/auth/login</code>{" "}
          traffic (4.2M requests, 18,924 failures across 412 distinct source IPs):
        </p>
        <ReplayResultsCard />
        <p className="mt-3">
          The 3 borderline IPs all share <code className="font-mono text-[12px]">user-agent: cal.com webhook</code>{" "}
          — those are likely a legit retry loop on a stale token, not stuffing. Worth attaching an
          identity bypass before promoting.
        </p>
        <AssistantActions />
      </AssistantMessage>

      <UserMessage>Looks good. Promote to shadow first.</UserMessage>

      <AssistantMessage>
        <p>
          Promoting <code className="font-mono text-[12px]">wf_auth_stuffing</code> to shadow mode.
          It will evaluate every request and emit decisions to the audit log without enforcing.
          You'll see hits show up in the Gateway dashboard immediately.
        </p>
        <PromoteActionCard />
        <p className="mt-3 text-fg-muted">
          I've left the rule in shadow for 48h. I'll re-check the false-positive rate on Friday and
          message you if it stays under 0.5%, otherwise I'll suggest tightening the warm-up to 20.
        </p>
        <AssistantActions />
      </AssistantMessage>

      {/* streaming indicator */}
      <ThinkingIndicator />
    </div>
  );
}

/* =========================================================================
   MESSAGE WRAPPERS
   ========================================================================= */

function UserMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[78%] rounded-2xl rounded-br-md border border-line-strong bg-surface-2 px-4 py-2.5 text-[13px] leading-relaxed text-fg">
        {children}
      </div>
    </div>
  );
}

function AssistantMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <div className="relative mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-cyan/40 bg-cyan/[0.06] [box-shadow:0_0_14px_rgba(34,211,238,0.18)]">
        <span className="font-mono text-[11px] font-bold text-cyan">U</span>
      </div>
      <div className="min-w-0 flex-1 text-[13px] leading-relaxed text-fg">{children}</div>
    </div>
  );
}

function AssistantActions() {
  return (
    <div className="mt-3 flex items-center gap-1.5 font-mono text-[10px] text-fg-dim">
      <button className="rounded px-1.5 py-0.5 hover:bg-surface-2 hover:text-fg-muted">⎘ copy</button>
      <button className="rounded px-1.5 py-0.5 hover:bg-surface-2 hover:text-fg-muted">↻ regenerate</button>
      <button className="rounded px-1.5 py-0.5 hover:bg-surface-2 hover:text-green">▲</button>
      <button className="rounded px-1.5 py-0.5 hover:bg-surface-2 hover:text-red">▼</button>
      <span className="ml-2 text-fg-dim">gpt-4 · 1,824 tokens · 3.4s</span>
    </div>
  );
}

/* =========================================================================
   CODE BLOCK
   ========================================================================= */

function CodeBlock({ lang, children }: { lang: string; children: string }) {
  return (
    <div className="mt-3 overflow-hidden rounded-md border border-line bg-canvas">
      <div className="flex items-center justify-between border-b border-line bg-surface-2/60 px-3 py-1.5 font-mono text-[10px] text-fg-dim">
        <span className="uppercase tracking-wider">{lang}</span>
        <button className="hover:text-fg-muted">⎘ copy</button>
      </div>
      <pre className="overflow-x-auto px-3 py-2.5 font-mono text-[11.5px] leading-relaxed text-fg">
        {colorize(children, lang)}
      </pre>
    </div>
  );
}

function colorize(code: string, lang: string): React.ReactNode {
  if (lang === "yaml") {
    return code.split("\n").map((line, i) => {
      const m = line.match(/^(\s*)([a-z_]+)(:)(.*)$/i);
      if (m) {
        return (
          <div key={i}>
            {m[1]}
            <span className="text-cyan">{m[2]}</span>
            <span className="text-fg-dim">{m[3]}</span>
            <span className="text-amber">{m[4]}</span>
          </div>
        );
      }
      return <div key={i}>{line}</div>;
    });
  }
  if (lang === "expr") {
    return code.split("\n").map((line, i) => (
      <div key={i}>
        {line.split(/(\b(?:AND|OR|NOT)\b)/).map((part, j) =>
          /^(AND|OR|NOT)$/.test(part) ? (
            <span key={j} className="text-cyan">{part}</span>
          ) : (
            <span key={j}>{part}</span>
          ),
        )}
      </div>
    ));
  }
  return code;
}

/* =========================================================================
   RULE PREVIEW CARD (inline visual policy editor)
   ========================================================================= */

function RulePreviewCard() {
  return (
    <div className="mt-3 overflow-hidden rounded-md border border-cyan/30 bg-cyan/[0.02]">
      <div className="flex items-center justify-between border-b border-cyan/20 bg-cyan/[0.04] px-3 py-1.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">
            policy preview
          </span>
          <code className="font-mono text-[10px] text-fg-muted">wf_auth_stuffing · draft</code>
        </div>
        <div className="font-mono text-[9px] text-fg-dim">generated by assistant · 2s ago</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr]">
        {/* visual tree */}
        <div className="border-b border-line p-3 lg:border-b-0 lg:border-r">
          <div className="mb-2 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
            conditions · all of
          </div>
          <div className="space-y-1.5">
            <PolicyChip kind="when" left="match.path" op="==" right={"'/v1/auth/login'"} />
            <PolicyChip kind="and" left="request.fail_count" op=">" right="10" />
            <PolicyChip kind="and" left="fail_rate_per_ip" op=">" right="50/5min" hot />
          </div>
          <div className="mt-3 mb-2 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
            effects
          </div>
          <div className="space-y-1.5">
            <EffectChip label="action" value="block" tone="red" />
            <EffectChip label="ttl" value="ip-block: 15m" />
            <EffectChip label="emit" value="audit · slack#sec-alerts" />
          </div>
        </div>

        {/* yaml form */}
        <div className="bg-canvas/40">
          <div className="border-b border-line px-3 py-1.5 font-mono text-[10px] text-fg-dim">
            policy.yaml · 14 lines
          </div>
          <pre className="overflow-x-auto px-3 py-2 font-mono text-[10.5px] leading-relaxed">
{`id: wf_auth_stuffing
mode: `}<span className="text-amber">draft</span>{`
when:
  all_of:
    - match: { path: "/v1/auth/login" }
    - `}<span className="text-cyan">request.fail_count</span>{` > 10
    - `}<span className="text-cyan">fail_rate_per_ip</span>{` > 50/5min
then:
  action: `}<span className="text-red">block</span>{`
  ttl: 15m
  emit:
    - audit
    - slack: "#sec-alerts"
`}
          </pre>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-cyan/20 bg-canvas/40 px-3 py-2">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">
          ⇄ Test against last 24h
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">
          ☉ Save as draft
        </button>
        <button className="rounded-md border border-cyan/40 bg-cyan/[0.08] px-2.5 py-1 font-mono text-[10px] font-medium text-cyan hover:bg-cyan/[0.12]">
          → Promote to shadow
        </button>
        <Link
          to="/app/gateway"
          className="ml-auto font-mono text-[10px] text-fg-muted hover:text-fg"
        >
          Open in editor →
        </Link>
      </div>
    </div>
  );
}

function PolicyChip({
  kind,
  left,
  op,
  right,
  hot,
}: {
  kind: "when" | "and" | "or";
  left: string;
  op: string;
  right: string;
  hot?: boolean;
}) {
  const k =
    kind === "when"
      ? { lbl: "when", cls: "border-cyan/30 bg-cyan/[0.05] text-cyan" }
      : { lbl: kind, cls: "border-line-strong bg-surface-2 text-fg-muted" };
  return (
    <div
      className={`flex items-center gap-2 rounded-md border px-2 py-1 font-mono text-[10.5px] ${
        hot ? "border-red/30 bg-red/[0.04]" : "border-line bg-surface-2/40"
      }`}
    >
      <span className={`rounded border px-1.5 py-px text-[8.5px] uppercase tracking-wider ${k.cls}`}>
        {k.lbl}
      </span>
      <span className="text-fg">{left}</span>
      <span className="text-fg-dim">{op}</span>
      <span className={hot ? "text-red" : "text-amber"}>{right}</span>
    </div>
  );
}

function EffectChip({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "red" | "amber" | "green";
}) {
  const cls =
    tone === "red"
      ? "text-red"
      : tone === "amber"
      ? "text-amber"
      : tone === "green"
      ? "text-green"
      : "text-fg";
  return (
    <div className="flex items-center gap-2 rounded-md border border-line bg-surface-2/40 px-2 py-1 font-mono text-[10.5px]">
      <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[8.5px] uppercase tracking-wider text-fg-muted">
        {label}
      </span>
      <span className={`truncate ${cls}`}>{value}</span>
    </div>
  );
}

/* =========================================================================
   REPLAY RESULTS CARD
   ========================================================================= */

function ReplayResultsCard() {
  return (
    <div className="mt-3 overflow-hidden rounded-md border border-line bg-canvas/40">
      <div className="flex items-center justify-between border-b border-line bg-surface-2/60 px-3 py-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          replay · last 24h
        </span>
        <span className="font-mono text-[9px] text-fg-dim">
          4.2M requests · 18,924 failures · 412 distinct ips · ran in 1.4s
        </span>
      </div>

      <div className="grid grid-cols-3 gap-px bg-line">
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">would block</div>
          <div className="mono-num mt-1 text-[22px] font-semibold text-red">412</div>
          <div className="mono-num text-[10px] text-fg-muted">attempts · 8 source ips</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">false positives</div>
          <div className="mono-num mt-1 text-[22px] font-semibold text-green">0</div>
          <div className="mono-num text-[10px] text-fg-muted">verified clean</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">borderline</div>
          <div className="mono-num mt-1 text-[22px] font-semibold text-amber">3</div>
          <div className="mono-num text-[10px] text-fg-muted">probably real users</div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="grid grid-cols-[120px_1fr_70px_70px] border-b border-line bg-surface-2/40 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <span>source ip</span>
          <span>asn / geo</span>
          <span className="text-right">fails</span>
          <span className="text-right">verdict</span>
        </div>
        {[
          { ip: "147.182.231.4", asn: "AS14061 · DigitalOcean · iad1", fails: 832, verdict: "block", tone: "red" },
          { ip: "203.0.113.42", asn: "AS49981 · OVH · cdg1", fails: 412, verdict: "block", tone: "red" },
          { ip: "84.21.18.99", asn: "AS24940 · Hetzner · lhr1", fails: 314, verdict: "block", tone: "red" },
          { ip: "172.105.88.12", asn: "AS63949 · Linode · sin1", fails: 218, verdict: "block", tone: "red" },
          { ip: "73.42.18.221", asn: "AS7922 · Comcast · iad1", fails: 88, verdict: "borderline", tone: "amber" },
          { ip: "89.248.171.42", asn: "AS49981 · OVH · cdg1", fails: 76, verdict: "borderline", tone: "amber" },
          { ip: "194.32.99.41", asn: "AS208091 · resi-proxy · lhr1", fails: 64, verdict: "borderline", tone: "amber" },
        ].map((r) => (
          <div
            key={r.ip}
            className="grid grid-cols-[120px_1fr_70px_70px] items-center border-t border-line px-3 py-1.5 font-mono text-[10.5px] hover:bg-surface-2"
          >
            <span className="mono-num truncate text-fg">{r.ip}</span>
            <span className="truncate text-fg-muted">{r.asn}</span>
            <span className="mono-num text-right text-fg">{r.fails}</span>
            <span className={`text-right ${r.tone === "red" ? "text-red" : "text-amber"}`}>
              {r.verdict}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-line bg-surface-2/60 px-3 py-1.5">
        <span className="font-mono text-[10px] text-fg-muted">
          showing 7 of 11 ips · 4 already blocked by other rules
        </span>
        <Link to="/app/logs" className="font-mono text-[10px] text-cyan hover:underline">
          Open in logs →
        </Link>
      </div>
    </div>
  );
}

/* =========================================================================
   PROMOTE ACTION CARD
   ========================================================================= */

function PromoteActionCard() {
  return (
    <div className="mt-3 overflow-hidden rounded-md border border-green/30 bg-green/[0.04]">
      <div className="flex items-center gap-2 border-b border-green/20 px-3 py-2">
        <span className="size-1.5 rounded-full bg-green [box-shadow:0_0_6px_rgba(52,211,153,0.7)]" />
        <span className="font-mono text-[11px] font-medium text-green">promote → shadow</span>
        <span className="font-mono text-[10px] text-fg-dim">applied · 412ms</span>
        <span className="ml-auto font-mono text-[9px] text-fg-dim">4 regions</span>
      </div>
      <div className="px-3 py-2.5 font-mono text-[10.5px] leading-relaxed text-fg-muted">
        <div>
          <span className="text-fg-dim">+</span>{" "}
          <span className="text-green">wf_auth_stuffing</span> created · mode:{" "}
          <span className="text-amber">shadow</span>
        </div>
        <div>
          <span className="text-fg-dim">+</span> propagated to:{" "}
          <span className="text-fg">iad1, lhr1, cdg1, bom1</span>
        </div>
        <div>
          <span className="text-fg-dim">+</span> audit event:{" "}
          <span className="text-cyan">audit_e_8412</span> emitted to audit log
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-green/20 bg-canvas/40 px-3 py-1.5">
        <span className="font-mono text-[10px] text-fg-muted">
          revision <code className="text-fg">r_413</code> · author <code className="text-fg">assistant (chronark)</code>
        </span>
        <div className="flex gap-2 font-mono text-[10px]">
          <Link to="/app/audit" className="text-fg-muted hover:text-fg">audit log →</Link>
          <Link to="/app/gateway" className="text-cyan hover:underline">view rule →</Link>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   THINKING INDICATOR
   ========================================================================= */

function ThinkingIndicator() {
  return (
    <div className="flex gap-3 opacity-60">
      <div className="relative mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-cyan/40 bg-cyan/[0.06]">
        <span className="font-mono text-[11px] font-bold text-cyan">U</span>
      </div>
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <span>Assistant is thinking</span>
        <span className="flex items-center gap-1">
          <span className="block size-1 animate-pulse rounded-full bg-cyan" />
          <span className="block size-1 animate-pulse rounded-full bg-cyan [animation-delay:0.15s]" />
          <span className="block size-1 animate-pulse rounded-full bg-cyan [animation-delay:0.3s]" />
        </span>
      </div>
    </div>
  );
}

/* =========================================================================
   COMPOSER
   ========================================================================= */

function Composer() {
  return (
    <div className="border-t border-line bg-surface-2/40 px-4 py-3">
      <div className="rounded-lg border border-line-strong bg-surface focus-within:border-cyan/40 focus-within:[box-shadow:0_0_0_3px_rgba(34,211,238,0.06)]">
        <textarea
          rows={2}
          placeholder="Ask anything · ⏎ to send · ⇧⏎ for newline"
          className="w-full resize-none bg-transparent px-3 py-2.5 text-[13px] text-fg placeholder:text-fg-dim focus:outline-none"
        />
        <div className="flex items-center gap-2 border-t border-line px-2.5 py-2">
          {/* mode toggle */}
          <div className="flex gap-0.5 rounded-md border border-line-strong bg-surface-2 p-[2px] font-mono text-[10px]">
            {[
              ["Generate rule", true],
              ["Generate query", false],
              ["Debug", false],
              ["Explain", false],
            ].map(([l, a]) => (
              <button
                key={l as string}
                className={`rounded px-1.5 py-0.5 ${
                  a ? "bg-cyan/[0.08] text-cyan" : "text-fg-muted hover:text-fg"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* attach */}
          <button
            className="rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-fg"
            title="Attach context"
          >
            ⊕ attach
          </button>

          {/* model selector */}
          <div className="flex items-center gap-1 rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px]">
            <span className="text-fg-dim">model</span>
            <select className="cursor-pointer appearance-none bg-transparent pr-1 text-fg focus:outline-none">
              <option>gpt-4</option>
              <option>claude-3.5-sonnet</option>
              <option>unkey-distilled</option>
            </select>
            <span className="text-fg-dim">▾</span>
          </div>

          {/* context */}
          <span className="hidden truncate font-mono text-[10px] text-fg-muted lg:inline">
            using your <span className="text-fg">firewall rules</span> + last{" "}
            <span className="text-fg">30d logs</span>
          </span>

          <span className="ml-auto font-mono text-[9px] text-fg-dim">
            <span className="mono-num">412</span> / 8,000 ctx tokens
          </span>

          <button className="rounded-md border border-cyan bg-cyan px-3 py-1 text-[11px] font-semibold text-canvas hover:bg-cyan/90">
            ↑ Send
          </button>
        </div>
      </div>
      <div className="mt-1.5 flex items-center justify-between font-mono text-[9.5px] text-fg-dim">
        <span>
          AI may be wrong. Destructive actions always require confirmation.
        </span>
        <span>shift+? for shortcuts</span>
      </div>
    </div>
  );
}

/* =========================================================================
   CONTEXT PANEL (right column)
   ========================================================================= */

function ContextPanel() {
  return (
    <aside className="space-y-4">
      <SuggestedPrompts />
      <PinnedContext />
      <Capabilities />
      <PrivacyNote />
      <CostMeter />
      <ConversationActions />
    </aside>
  );
}

function SuggestedPrompts() {
  const prompts = [
    { txt: "Find leaked keys on the public web", tag: "security", tone: "red" },
    { txt: "Why is my p99 latency rising?", tag: "debug", tone: "amber" },
    { txt: "Audit my firewall rules", tag: "audit", tone: "cyan" },
    { txt: "Optimize my database queries", tag: "perf", tone: "cyan" },
    { txt: "Generate keys with rate-limit tiers", tag: "rule", tone: "cyan" },
    { txt: "Explain this audit event", tag: "explain", tone: "muted" },
    { txt: "Migrate keys from a CSV", tag: "ops", tone: "muted" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-4 py-2.5">
        <div className="flex items-center justify-between">
          <h4 className="text-[12px] font-medium">Suggested prompts</h4>
          <span className="font-mono text-[10px] text-fg-dim">↻</span>
        </div>
        <div className="mt-0.5 font-mono text-[10px] text-fg-muted">tuned to your data</div>
      </div>
      <div className="divide-y divide-line">
        {prompts.map((p) => (
          <button
            key={p.txt}
            className="block w-full px-4 py-2 text-left hover:bg-surface-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[12px] text-fg">{p.txt}</span>
              <span
                className={`shrink-0 rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${
                  p.tone === "red"
                    ? "border-red/30 bg-red/[0.04] text-red"
                    : p.tone === "amber"
                    ? "border-amber/30 bg-amber/[0.04] text-amber"
                    : p.tone === "cyan"
                    ? "border-cyan/30 bg-cyan/[0.04] text-cyan"
                    : "border-line-strong bg-surface-2 text-fg-muted"
                }`}
              >
                {p.tag}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function PinnedContext() {
  const items = [
    { kind: "key", label: "key_4mPq7…2A", meta: "fireworks-ai · prod" },
    { kind: "identity", label: "identity_user_38112", meta: "cal.com · enterprise" },
    { kind: "deploy", label: "dpl_8x42j", meta: "shipped 3h ago · iad1" },
    { kind: "range", label: "last 24h", meta: "logs · gateway · audit" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <h4 className="text-[12px] font-medium">Pinned context</h4>
        <span className="font-mono text-[10px] text-fg-muted">
          <span className="mono-num text-fg">{items.length}</span> resources
        </span>
      </div>
      <div className="divide-y divide-line">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-2 px-3 py-1.5 hover:bg-surface-2">
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
              {it.kind}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate font-mono text-[11px] text-fg">{it.label}</div>
              <div className="truncate text-[10px] text-fg-muted">{it.meta}</div>
            </div>
            <button className="font-mono text-[12px] text-fg-dim hover:text-red" title="unpin">
              ✕
            </button>
          </div>
        ))}
      </div>
      <div className="border-t border-line px-3 py-1.5">
        <button className="w-full rounded border border-dashed border-line-strong px-2 py-1 font-mono text-[10px] text-fg-muted hover:border-cyan/40 hover:text-cyan">
          + pin resource
        </button>
      </div>
    </div>
  );
}

function Capabilities() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-4 py-2.5">
        <h4 className="text-[12px] font-medium">What I can do</h4>
      </div>
      <ul className="space-y-1.5 px-4 py-3 text-[11.5px] text-fg-muted">
        <li className="flex items-start gap-2">
          <span className="mt-1 size-1 shrink-0 rounded-full bg-green" />
          <span>Read your APIs, keys, identities, logs, audit, and rules</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="mt-1 size-1 shrink-0 rounded-full bg-green" />
          <span>Propose firewall rules, queries, retention policies</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="mt-1 size-1 shrink-0 rounded-full bg-green" />
          <span>Run dry-runs and replay against last 24h</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="mt-1 size-1 shrink-0 rounded-full bg-amber" />
          <span>Apply non-destructive changes (drafts, shadow rules)</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="mt-1 size-1 shrink-0 rounded-full bg-red" />
          <span>Never auto-apply destructive actions (delete key, revoke identity)</span>
        </li>
      </ul>
    </div>
  );
}

function PrivacyNote() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-cyan">⌬</span>
          <h4 className="text-[12px] font-medium">Privacy</h4>
        </div>
      </div>
      <div className="space-y-2 px-4 py-3 text-[11px] text-fg-muted">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-green">sent</span>
          <div className="mt-0.5">your prompt + retrieved metadata (rule names, ids, log shapes)</div>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-red">redacted</span>
          <div className="mt-0.5">
            key plaintext, secrets, customer PII, env values — replaced with{" "}
            <code className="font-mono text-[10px] text-fg">⟨redacted⟩</code> server-side
          </div>
        </div>
        <a href="#" className="block pt-1 font-mono text-[10px] text-cyan hover:underline">
          full privacy spec →
        </a>
      </div>
    </div>
  );
}

function CostMeter() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-4 py-2.5">
        <h4 className="text-[12px] font-medium">Token usage</h4>
      </div>
      <div className="px-4 py-3">
        <div className="flex items-end justify-between">
          <span className="mono-num text-[20px] font-semibold tracking-tighter text-fg">
            142,184
          </span>
          <span className="font-mono text-[10px] text-fg-dim">/ 1.5M monthly</span>
        </div>
        <div className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-surface-2">
          <span className="block bg-cyan" style={{ width: "9.5%" }} />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-muted">
          <span>today: <span className="mono-num text-fg">8,412</span></span>
          <span>~$0.84 today</span>
        </div>
      </div>
    </div>
  );
}

function ConversationActions() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-4 py-2.5">
        <h4 className="text-[12px] font-medium">This conversation</h4>
      </div>
      <div className="divide-y divide-line font-mono text-[11px]">
        <button className="flex w-full items-center gap-2 px-4 py-2 text-fg-muted hover:bg-surface-2 hover:text-fg">
          <span className="text-fg-dim">✎</span> Rename
        </button>
        <button className="flex w-full items-center gap-2 px-4 py-2 text-fg-muted hover:bg-surface-2 hover:text-fg">
          <span className="text-fg-dim">↗</span> Share read-only link
        </button>
        <button className="flex w-full items-center gap-2 px-4 py-2 text-fg-muted hover:bg-surface-2 hover:text-fg">
          <span className="text-fg-dim">⤓</span> Export as markdown
        </button>
        <button className="flex w-full items-center gap-2 px-4 py-2 text-fg-muted hover:bg-surface-2 hover:text-fg">
          <span className="text-fg-dim">☆</span> Pin to sidebar
        </button>
        <button className="flex w-full items-center gap-2 px-4 py-2 text-fg-muted hover:bg-surface-2 hover:text-red">
          <span className="text-fg-dim">⌫</span> Delete
        </button>
      </div>
    </div>
  );
}
