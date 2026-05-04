import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/assistant")({
  component: AssistantPage,
});

function AssistantPage() {
  return (
    <div className="space-y-12">
      <Header />
      <Hero />
      <ConversationSection />
      <ContextSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-2 text-[13px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">
          Workspace
        </Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Assistant</span>
      </div>

      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
            Assistant
          </h1>
          <p className="text-[17px] leading-relaxed text-fg-muted">
            Generate firewall rules, queries, and configs from natural language.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:text-fg">
            History
          </button>
          <button className="rounded-md bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New conversation
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — model + workspace status
   ========================================================================= */

function Hero() {
  return (
    <section className="space-y-5">
      <Eyebrow>Workspace</Eyebrow>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        <div className="bg-surface px-6 py-7">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-fg-dim">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
              <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
            </span>
            Connected
          </div>
          <div className="mono-num mt-3 text-[28px] font-semibold leading-none tracking-tighter text-fg">
            8,247
          </div>
          <div className="mt-2 text-[13px] text-fg-muted">
            documents indexed across APIs, keys, logs
          </div>
          <div className="mt-1 font-mono text-[11px] text-fg-dim">
            vector index synced 2m ago
          </div>
        </div>

        <div className="bg-surface px-6 py-7">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Active model
          </div>
          <div className="mt-3 text-[28px] font-semibold leading-none tracking-tighter text-fg">
            GPT-4
          </div>
          <div className="mt-2 text-[13px] text-fg-muted">
            <span className="text-purple">AI</span> responses use your firewall rules and last 30d logs
          </div>
          <div className="mt-1 font-mono text-[11px] text-fg-dim">
            read-only mode
          </div>
        </div>

        <div className="bg-surface px-6 py-7">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Tokens this month
          </div>
          <div className="mono-num mt-3 text-[28px] font-semibold leading-none tracking-tighter text-fg">
            142,184
          </div>
          <div className="mt-3 flex h-1 overflow-hidden rounded-full bg-surface-2">
            <span className="block bg-cyan" style={{ width: "9.5%" }} />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-muted">
            <span>9.5% of 1.5M</span>
            <span>~$0.84 today</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CONVERSATION SECTION
   ========================================================================= */

function ConversationSection() {
  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between">
        <div className="space-y-2">
          <Eyebrow>Active conversation</Eyebrow>
          <h2 className="text-[22px] font-semibold tracking-tight text-fg">
            Block credential stuffing
          </h2>
          <div className="font-mono text-[11px] text-fg-dim">
            8 messages · started 14m ago · context: 3 rules + 24h logs
          </div>
        </div>
        <span className="rounded-full border border-cyan/30 bg-cyan/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-cyan">
          firewall
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <ConversationsSidebar />
        <ChatColumn />
      </div>
    </section>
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
    <aside className="rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-4 py-4">
        <input
          placeholder="Search conversations"
          className="w-full bg-transparent font-mono text-[12px] text-fg placeholder:text-fg-dim focus:outline-none"
        />
      </div>

      <div className="max-h-[640px] overflow-y-auto py-2">
        <ConvGroup label="Today" items={CONVS_TODAY} />
        <ConvGroup label="Yesterday" items={CONVS_YESTERDAY} />
        <ConvGroup label="Last week" items={CONVS_LAST_WEEK} />
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-3 font-mono text-[11px] text-fg-muted">
        <span>23 conversations · last 30d</span>
        <a href="#" className="hover:text-fg">
          archive
        </a>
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
    <div className="mt-2 first:mt-0">
      <div className="px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        {label}
      </div>
      {items.map((c) => (
        <button
          key={c.id}
          className={`block w-full border-l-2 px-4 py-3 text-left transition hover:bg-surface-2 ${
            c.active ? "border-l-cyan bg-cyan/[0.04]" : "border-l-transparent"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`truncate text-[13px] font-medium ${
                c.active ? "text-cyan" : "text-fg"
              }`}
            >
              {c.title}
            </span>
            <span className="shrink-0 font-mono text-[11px] text-fg-dim">{c.ts}</span>
          </div>
          <div className="mt-1 truncate text-[12px] text-fg-muted">{c.preview}</div>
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
    <section className="flex min-h-[760px] flex-col rounded-xl border border-line bg-surface">
      <div className="flex-1 overflow-y-auto px-8 py-8">
        <Messages />
      </div>
      <Composer />
    </section>
  );
}

/* =========================================================================
   MESSAGES
   ========================================================================= */

function Messages() {
  return (
    <div className="space-y-10">
      <UserMessage>
        Help me write a firewall rule that blocks credential stuffing on{" "}
        <code className="font-mono text-[13px] text-cyan">/v1/auth</code>.
      </UserMessage>

      <AssistantMessage>
        <p>
          Credential stuffing is when attackers replay leaked username/password pairs against your
          login endpoint. The fingerprint is usually:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-fg-muted">
          <li>High failure rate from a small set of source IPs</li>
          <li>Distributed across many usernames (no single account targeted)</li>
          <li>Often from datacenter ASNs (DigitalOcean, OVH, residential proxies)</li>
        </ul>
        <p className="mt-4">
          Before I draft a rule, two questions: what's your acceptable failure threshold per IP, and
          do you want to <em>block</em>, <em>challenge</em>, or <em>ratelimit</em>?
        </p>
        <p className="mt-4 text-fg-muted">A starting draft you can edit:</p>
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
        <p className="mt-4 text-fg-muted">Inline preview in the visual policy editor:</p>
        <RulePreviewCard />
        <AssistantActions />
      </AssistantMessage>

      <UserMessage>Test it.</UserMessage>

      <AssistantMessage>
        <p>
          Replaying against the last 24h of{" "}
          <code className="font-mono text-[13px] text-cyan">/v1/auth/login</code> traffic (4.2M
          requests, 18,924 failures across 412 distinct source IPs):
        </p>
        <ReplayResultsCard />
        <p className="mt-4">
          The 3 borderline IPs all share{" "}
          <code className="font-mono text-[13px]">user-agent: cal.com webhook</code> — those are
          likely a legit retry loop on a stale token, not stuffing. Worth attaching an identity
          bypass before promoting.
        </p>
        <AssistantActions />
      </AssistantMessage>

      <UserMessage>Looks good. Promote to shadow first.</UserMessage>

      <AssistantMessage>
        <p>
          Promoting <code className="font-mono text-[13px]">wf_auth_stuffing</code> to shadow mode.
          It will evaluate every request and emit decisions to the audit log without enforcing.
          You'll see hits show up in the Gateway dashboard immediately.
        </p>
        <PromoteActionCard />
        <p className="mt-4 text-fg-muted">
          I've left the rule in shadow for 48h. I'll re-check the false-positive rate on Friday and
          message you if it stays under 0.5%, otherwise I'll suggest tightening the warm-up to 20.
        </p>
        <AssistantActions />
      </AssistantMessage>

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
      <div className="max-w-[78%] rounded-2xl rounded-br-md border border-line-strong bg-surface-2 px-5 py-3 text-[14px] leading-relaxed text-fg">
        {children}
      </div>
    </div>
  );
}

function AssistantMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-purple/40 bg-purple/[0.06]">
        <span className="font-mono text-[12px] font-bold text-purple">U</span>
      </div>
      <div className="min-w-0 flex-1 text-[14px] leading-relaxed text-fg">{children}</div>
    </div>
  );
}

function AssistantActions() {
  return (
    <div className="mt-4 flex items-center gap-3 font-mono text-[11px] text-fg-dim">
      <button className="hover:text-fg">copy</button>
      <span className="text-fg-dim">·</span>
      <button className="hover:text-fg">regenerate</button>
      <span className="ml-auto text-fg-dim">gpt-4 · 1,824 tokens · 3.4s</span>
    </div>
  );
}

/* =========================================================================
   CODE BLOCK
   ========================================================================= */

function CodeBlock({ lang, children }: { lang: string; children: string }) {
  return (
    <div className="mt-4 overflow-hidden rounded-md border border-line bg-canvas">
      <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-[11px] text-fg-dim">
        <span className="uppercase tracking-wider">{lang}</span>
        <button className="hover:text-fg">copy</button>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-relaxed text-fg">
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
            <span key={j} className="text-cyan">
              {part}
            </span>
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
   RULE PREVIEW CARD
   ========================================================================= */

function RulePreviewCard() {
  return (
    <div className="mt-4 overflow-hidden rounded-md border border-line bg-surface-2/40">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Policy preview
          </span>
          <code className="font-mono text-[11px] text-fg">wf_auth_stuffing</code>
          <span className="rounded border border-amber/30 bg-amber/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-amber">
            draft
          </span>
        </div>
        <span className="font-mono text-[11px] text-fg-dim">2s ago</span>
      </div>

      <div className="space-y-5 px-4 py-5">
        <div>
          <Eyebrow>Conditions · all of</Eyebrow>
          <div className="mt-2.5 space-y-1.5">
            <PolicyChip kind="when" left="match.path" op="==" right={"'/v1/auth/login'"} />
            <PolicyChip kind="and" left="request.fail_count" op=">" right="10" />
            <PolicyChip kind="and" left="fail_rate_per_ip" op=">" right="50/5min" hot />
          </div>
        </div>

        <div>
          <Eyebrow>Effects</Eyebrow>
          <div className="mt-2.5 space-y-1.5">
            <EffectChip label="action" value="block" tone="red" />
            <EffectChip label="ttl" value="ip-block: 15m" />
            <EffectChip label="emit" value="audit · slack#sec-alerts" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line bg-canvas/40 px-4 py-3">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">
          Test against last 24h
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">
          Save as draft
        </button>
        <button className="rounded-md border border-cyan/40 bg-cyan/[0.08] px-2.5 py-1 font-mono text-[11px] font-medium text-cyan hover:bg-cyan/[0.12]">
          Promote to shadow
        </button>
        <Link
          to="/v2/gateway"
          className="ml-auto font-mono text-[11px] text-fg-muted hover:text-fg"
        >
          Open in editor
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
      : { lbl: kind, cls: "border-line-strong bg-surface text-fg-muted" };
  return (
    <div
      className={`flex items-center gap-2.5 rounded-md border px-3 py-2 font-mono text-[12px] ${
        hot ? "border-red/30 bg-red/[0.04]" : "border-line bg-surface"
      }`}
    >
      <span
        className={`rounded border px-1.5 py-px text-[10px] uppercase tracking-wider ${k.cls}`}
      >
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
    <div className="flex items-center gap-2.5 rounded-md border border-line bg-surface px-3 py-2 font-mono text-[12px]">
      <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-[10px] uppercase tracking-wider text-fg-muted">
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
    <div className="mt-4 overflow-hidden rounded-md border border-line bg-surface-2/40">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          Replay · last 24h
        </span>
        <span className="font-mono text-[11px] text-fg-dim">
          4.2M requests · 412 IPs · 1.4s
        </span>
      </div>

      <div className="grid grid-cols-3 gap-px bg-line">
        <HeroStat label="Would block" value="412" tone="red" sub="attempts · 8 source IPs" />
        <HeroStat label="False positives" value="0" tone="green" sub="verified clean" />
        <HeroStat label="Borderline" value="3" tone="amber" sub="probably real users" />
      </div>

      <div>
        <div className="grid grid-cols-[140px_1fr_70px_90px] border-b border-line bg-canvas/40 px-5 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Source IP</span>
          <span>ASN / Geo</span>
          <span className="text-right">Fails</span>
          <span className="text-right">Verdict</span>
        </div>
        {[
          {
            ip: "147.182.231.4",
            asn: "AS14061 · DigitalOcean · iad1",
            fails: 832,
            verdict: "block",
            tone: "red",
          },
          {
            ip: "203.0.113.42",
            asn: "AS49981 · OVH · cdg1",
            fails: 412,
            verdict: "block",
            tone: "red",
          },
          {
            ip: "84.21.18.99",
            asn: "AS24940 · Hetzner · lhr1",
            fails: 314,
            verdict: "block",
            tone: "red",
          },
          {
            ip: "172.105.88.12",
            asn: "AS63949 · Linode · sin1",
            fails: 218,
            verdict: "block",
            tone: "red",
          },
          {
            ip: "73.42.18.221",
            asn: "AS7922 · Comcast · iad1",
            fails: 88,
            verdict: "borderline",
            tone: "amber",
          },
          {
            ip: "89.248.171.42",
            asn: "AS49981 · OVH · cdg1",
            fails: 76,
            verdict: "borderline",
            tone: "amber",
          },
          {
            ip: "194.32.99.41",
            asn: "AS208091 · resi-proxy · lhr1",
            fails: 64,
            verdict: "borderline",
            tone: "amber",
          },
        ].map((r) => (
          <div
            key={r.ip}
            className="grid grid-cols-[140px_1fr_70px_90px] items-center border-b border-line px-5 py-3 font-mono text-[12px] last:border-b-0 hover:bg-surface-2"
          >
            <span className="mono-num truncate text-fg">{r.ip}</span>
            <span className="truncate text-fg-muted">{r.asn}</span>
            <span className="mono-num text-right text-fg">{r.fails}</span>
            <span
              className={`text-right ${r.tone === "red" ? "text-red" : "text-amber"}`}
            >
              {r.verdict}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-3">
        <span className="font-mono text-[11px] text-fg-muted">
          7 of 11 IPs · 4 already blocked by other rules
        </span>
        <Link to="/v2/logs" className="font-mono text-[11px] text-cyan hover:underline">
          Open in logs
        </Link>
      </div>
    </div>
  );
}

function HeroStat({
  label,
  value,
  tone,
  sub,
}: {
  label: string;
  value: string;
  tone: "red" | "green" | "amber";
  sub: string;
}) {
  const cls = tone === "red" ? "text-red" : tone === "green" ? "text-green" : "text-amber";
  return (
    <div className="bg-surface px-5 py-5">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num mt-3 text-[32px] font-semibold leading-none tracking-tighter ${cls}`}>
        {value}
      </div>
      <div className="mt-2 font-mono text-[11px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   PROMOTE ACTION CARD
   ========================================================================= */

function PromoteActionCard() {
  return (
    <div className="mt-4 overflow-hidden rounded-md border border-green/30 bg-green/[0.04]">
      <div className="flex items-center gap-3 border-b border-green/20 px-4 py-3">
        <span className="size-1.5 rounded-full bg-green [box-shadow:0_0_6px_rgba(52,211,153,0.7)]" />
        <span className="font-mono text-[12px] font-medium text-green">
          Promoted to shadow
        </span>
        <span className="font-mono text-[11px] text-fg-dim">applied · 412ms</span>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">4 regions</span>
      </div>
      <div className="space-y-1.5 px-4 py-4 font-mono text-[12px] leading-relaxed text-fg-muted">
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
          <span className="text-cyan">audit_e_8412</span> emitted
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-green/20 bg-canvas/40 px-4 py-3">
        <span className="font-mono text-[11px] text-fg-muted">
          revision <code className="text-fg">r_413</code> · author{" "}
          <code className="text-fg">assistant (chronark)</code>
        </span>
        <div className="flex gap-3 font-mono text-[11px]">
          <Link to="/v2/audit" className="text-fg-muted hover:text-fg">
            audit log
          </Link>
          <Link to="/v2/gateway" className="text-cyan hover:underline">
            view rule
          </Link>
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
    <div className="flex gap-4 opacity-60">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-md border border-purple/40 bg-purple/[0.06]">
        <span className="font-mono text-[12px] font-bold text-purple">U</span>
      </div>
      <div className="flex items-center gap-2 text-[13px] text-fg-muted">
        <span>Assistant is thinking</span>
        <span className="flex items-center gap-1">
          <span className="block size-1 animate-pulse rounded-full bg-purple" />
          <span className="block size-1 animate-pulse rounded-full bg-purple [animation-delay:0.15s]" />
          <span className="block size-1 animate-pulse rounded-full bg-purple [animation-delay:0.3s]" />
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
    <div className="border-t border-line px-6 py-5">
      <div className="rounded-lg border border-line-strong bg-canvas focus-within:border-cyan/40">
        <textarea
          rows={2}
          placeholder="Ask anything · ⏎ to send · ⇧⏎ for newline"
          className="w-full resize-none bg-transparent px-4 py-3 text-[14px] text-fg placeholder:text-fg-dim focus:outline-none"
        />
        <div className="flex flex-wrap items-center gap-2 border-t border-line px-3 py-2.5">
          <div className="flex gap-0.5 rounded-md border border-line-strong bg-surface-2 p-[2px] font-mono text-[11px]">
            {[
              ["Generate rule", true],
              ["Generate query", false],
              ["Debug", false],
              ["Explain", false],
            ].map(([l, a]) => (
              <button
                key={l as string}
                className={`rounded px-2 py-1 ${
                  a ? "bg-cyan/[0.08] text-cyan" : "text-fg-muted hover:text-fg"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px]">
            <span className="text-fg-dim">model</span>
            <select className="cursor-pointer appearance-none bg-transparent pr-1 text-fg focus:outline-none">
              <option>gpt-4</option>
              <option>claude-3.5-sonnet</option>
              <option>unkey-distilled</option>
            </select>
          </div>

          <span className="ml-auto font-mono text-[11px] text-fg-dim">
            <span className="mono-num">412</span> / 8,000 tokens
          </span>

          <button className="rounded-md bg-cyan px-4 py-1.5 text-[12px] font-semibold text-canvas hover:bg-cyan/90">
            Send
          </button>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-fg-dim">
        <span>AI may be wrong. Destructive actions always require confirmation.</span>
        <span>shift+? for shortcuts</span>
      </div>
    </div>
  );
}

/* =========================================================================
   CONTEXT SECTION (below conversation)
   ========================================================================= */

function ContextSection() {
  return (
    <section className="space-y-5">
      <div className="space-y-2">
        <Eyebrow>Context &amp; capabilities</Eyebrow>
        <h2 className="text-[22px] font-semibold tracking-tight text-fg">
          What this assistant has access to
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SuggestedPrompts />
        <PinnedContext />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Capabilities />
        <PrivacyNote />
      </div>
    </section>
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
    <div className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h4 className="text-[15px] font-medium text-fg">Suggested prompts</h4>
        <span className="font-mono text-[11px] text-fg-muted">tuned to your data</span>
      </div>
      <div>
        {prompts.map((p) => (
          <button
            key={p.txt}
            className="block w-full border-b border-line px-5 py-3.5 text-left last:border-b-0 hover:bg-surface-2"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="truncate text-[13px] text-fg">{p.txt}</span>
              <span
                className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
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
    <div className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h4 className="text-[15px] font-medium text-fg">Pinned context</h4>
        <span className="font-mono text-[11px] text-fg-muted">
          <span className="mono-num text-fg">{items.length}</span> resources
        </span>
      </div>
      <div>
        {items.map((it) => (
          <div
            key={it.label}
            className="flex items-center gap-3 border-b border-line px-5 py-3.5 last:border-b-0 hover:bg-surface-2"
          >
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              {it.kind}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate font-mono text-[12px] text-fg">{it.label}</div>
              <div className="mt-0.5 truncate text-[12px] text-fg-muted">{it.meta}</div>
            </div>
            <button className="font-mono text-[12px] text-fg-dim hover:text-red" title="unpin">
              unpin
            </button>
          </div>
        ))}
      </div>
      <div className="border-t border-line px-5 py-3">
        <button className="w-full rounded-md border border-dashed border-line-strong px-3 py-1.5 font-mono text-[11px] text-fg-muted hover:border-cyan/40 hover:text-cyan">
          + pin resource
        </button>
      </div>
    </div>
  );
}

function Capabilities() {
  const items: Array<{ tone: "green" | "amber" | "red"; text: string }> = [
    { tone: "green", text: "Read your APIs, keys, identities, logs, audit, and rules" },
    { tone: "green", text: "Propose firewall rules, queries, retention policies" },
    { tone: "green", text: "Run dry-runs and replay against last 24h" },
    { tone: "amber", text: "Apply non-destructive changes (drafts, shadow rules)" },
    { tone: "red", text: "Never auto-apply destructive actions (delete key, revoke identity)" },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-4">
        <h4 className="text-[15px] font-medium text-fg">What I can do</h4>
      </div>
      <ul className="space-y-3 px-5 py-5 text-[13px] text-fg-muted">
        {items.map((it) => (
          <li key={it.text} className="flex items-start gap-3">
            <span
              className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                it.tone === "green" ? "bg-green" : it.tone === "amber" ? "bg-amber" : "bg-red"
              }`}
            />
            <span>{it.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PrivacyNote() {
  return (
    <div className="rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-4">
        <h4 className="text-[15px] font-medium text-fg">Privacy</h4>
      </div>
      <div className="space-y-5 px-5 py-5 text-[13px] text-fg-muted">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-green">Sent</span>
          <div className="mt-1.5">
            your prompt + retrieved metadata (rule names, ids, log shapes)
          </div>
        </div>
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-red">Redacted</span>
          <div className="mt-1.5">
            key plaintext, secrets, customer PII, env values — replaced with{" "}
            <code className="font-mono text-[12px] text-fg">⟨redacted⟩</code> server-side
          </div>
        </div>
        <a href="#" className="block font-mono text-[11px] text-cyan hover:underline">
          full privacy spec
        </a>
      </div>
    </div>
  );
}

/* =========================================================================
   ATOMS
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{children}</div>
  );
}
