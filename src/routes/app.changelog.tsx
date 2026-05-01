import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/changelog")({
  component: ChangelogPage,
});

function ChangelogPage() {
  return (
    <>
      <Header />
      <Tabs />
      <FeaturedRelease />
      <ReleaseList />
      <div className="mt-6 mb-6 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <WorkspaceActivity />
        <ComingSoon />
      </div>
      <Footer />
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
          <span className="text-fg">Changelog</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Changelog</h1>
        <div className="mt-2 text-xs text-fg-muted">
          Product updates from Unkey + your workspace's recent activity
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="rounded-full border border-green/30 bg-green/[0.04] px-2 py-1 font-mono text-[10px] text-green">
          new this week · 4
        </span>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          ↻ RSS
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          ✉ Subscribe to email
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   TABS
   ========================================================================= */

function Tabs() {
  const tabs = [
    { id: "product", label: "Product", desc: "Unkey-wide", count: 38 },
    { id: "workspace", label: "Workspace", desc: "Your workspace", count: 12 },
    { id: "both", label: "Both", desc: "Combined feed", count: 50, active: true },
  ];
  return (
    <div className="mb-4 flex items-center gap-1 rounded-xl border border-line bg-surface p-1">
      {tabs.map((t) => (
        <button
          key={t.id}
          className={`flex flex-1 items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition ${
            t.active ? "bg-surface-2 [box-shadow:inset_0_0_0_1px_rgba(255,255,255,0.04)]" : "hover:bg-surface-2/60"
          }`}
        >
          <div>
            <div className={`text-[13px] font-medium ${t.active ? "text-fg" : "text-fg-muted"}`}>
              {t.label}
            </div>
            <div className="font-mono text-[10px] text-fg-dim">{t.desc}</div>
          </div>
          <span
            className={`mono-num rounded-full px-2 py-px font-mono text-[10px] ${
              t.active
                ? "bg-cyan/[0.08] text-cyan"
                : "bg-surface-2 text-fg-dim"
            }`}
          >
            {t.count}
          </span>
        </button>
      ))}
    </div>
  );
}

/* =========================================================================
   FEATURED RELEASE
   ========================================================================= */

function FeaturedRelease() {
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-cyan/20 bg-cyan/[0.02]">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
        {/* text */}
        <div className="p-6 lg:p-7">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-cyan/30 bg-cyan/[0.05] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
              just shipped
            </span>
            <span className="rounded-full border border-line-strong bg-surface px-2 py-px font-mono text-[10px] text-fg-muted">
              today · 14:32 UTC
            </span>
            <span className="font-mono text-[10px] text-fg-dim">v2.0.132</span>
          </div>
          <h2 className="mt-3 text-[26px] font-semibold leading-[1.1] tracking-tighter">
            Cross-region denial propagation
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-fg-muted">
            Block decisions made at one Unkey edge now propagate to every other edge in under{" "}
            <span className="text-fg">200ms</span> via a MySQL-backed blocklist. When fireworks-ai
            blocks an abusive IP in iad1, the same key gets blocked in lhr1, bom1, and gru1 before
            the attacker has time to retry.
          </p>
          <p className="mt-3 text-[13.5px] leading-relaxed text-fg-muted">
            Includes a new{" "}
            <code className="font-mono text-[12px] text-cyan">block.scope = global | region</code>{" "}
            field in firewall rules and a per-region drift dashboard. No action required —
            propagation is enabled by default for Pro and Enterprise workspaces.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href="#"
              className="inline-flex items-center gap-1.5 rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5 text-[12px] font-medium text-cyan hover:bg-cyan/[0.1]"
            >
              Read full release notes →
            </a>
            <Link
              to="/app/gateway"
              className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg"
            >
              Try it in Gateway →
            </Link>
            <span className="ml-auto flex items-center gap-2 font-mono text-[10px] text-fg-muted">
              <Avatar name="chronark" />
              <span className="text-fg">chronark</span>
              <span className="text-fg-dim">+ 3 contributors</span>
            </span>
          </div>
        </div>

        {/* illustration */}
        <div className="relative min-h-[260px] border-t border-cyan/10 bg-canvas/60 p-6 lg:border-l lg:border-t-0">
          <div className="absolute inset-0 [background:radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.07),transparent_60%)]" />
          <div className="relative h-full">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
              cross-region propagation
            </div>
            <RegionDiagram />
            <div className="mt-2 flex items-center gap-2 font-mono text-[10px]">
              <span className="size-1.5 rounded-full bg-cyan" />
              <span className="text-fg-muted">block in iad1 · 0ms</span>
              <span className="text-fg-dim">→</span>
              <span className="text-fg-muted">propagated worldwide · 184ms p99</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RegionDiagram() {
  // simple SVG diagram: source IAD pulses out to other regions
  return (
    <svg className="mt-3 h-[180px] w-full" viewBox="0 0 480 180">
      {/* connection lines */}
      <g stroke="rgba(34,211,238,0.4)" strokeWidth="1" strokeDasharray="2 4">
        <line x1="80" y1="90" x2="200" y2="40" />
        <line x1="80" y1="90" x2="200" y2="90" />
        <line x1="80" y1="90" x2="200" y2="140" />
        <line x1="200" y1="40" x2="380" y2="50" />
        <line x1="200" y1="90" x2="380" y2="90" />
        <line x1="200" y1="140" x2="380" y2="130" />
      </g>

      {/* pulse rings on source */}
      <circle cx="80" cy="90" r="22" fill="none" stroke="rgba(34,211,238,0.4)" strokeWidth="1">
        <animate attributeName="r" values="22;36;22" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0;0.6" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle cx="80" cy="90" r="14" fill="rgba(34,211,238,0.18)" stroke="var(--color-cyan)" strokeWidth="1.4" />
      <text x="80" y="93" textAnchor="middle" className="fill-cyan font-mono" fontSize="9">iad1</text>
      <text x="80" y="120" textAnchor="middle" className="fill-fg-muted font-mono" fontSize="8">source</text>

      {/* hops */}
      {[
        { x: 200, y: 40, l: "lhr1", t: "62ms" },
        { x: 200, y: 90, l: "cdg1", t: "78ms" },
        { x: 200, y: 140, l: "gru1", t: "104ms" },
      ].map((p) => (
        <g key={p.l}>
          <circle cx={p.x} cy={p.y} r="11" fill="rgba(34,211,238,0.06)" stroke="var(--color-cyan)" strokeWidth="1" />
          <text x={p.x} y={p.y + 3} textAnchor="middle" className="fill-fg font-mono" fontSize="8">{p.l}</text>
          <text x={p.x} y={p.y + 22} textAnchor="middle" className="fill-fg-dim font-mono" fontSize="7">{p.t}</text>
        </g>
      ))}

      {/* tail nodes */}
      {[
        { x: 380, y: 50, l: "sin1" },
        { x: 380, y: 90, l: "bom1" },
        { x: 380, y: 130, l: "syd1" },
      ].map((p) => (
        <g key={p.l}>
          <circle cx={p.x} cy={p.y} r="9" fill="none" stroke="var(--color-line-strong)" strokeWidth="1" />
          <text x={p.x} y={p.y + 3} textAnchor="middle" className="fill-fg-muted font-mono" fontSize="7.5">{p.l}</text>
        </g>
      ))}
    </svg>
  );
}

/* =========================================================================
   RELEASE LIST
   ========================================================================= */

type Tag = "feature" | "fix" | "perf" | "internal" | "security" | "analytics";

const TAG_META: Record<Tag, { icon: string; label: string; cls: string }> = {
  feature:   { icon: "✦",  label: "Feature",   cls: "border-cyan/30 bg-cyan/[0.04] text-cyan" },
  fix:       { icon: "⚲",  label: "Fix",       cls: "border-amber/30 bg-amber/[0.04] text-amber" },
  perf:      { icon: "⚡", label: "Perf",      cls: "border-green/30 bg-green/[0.04] text-green" },
  internal:  { icon: "⚙",  label: "Internal",  cls: "border-line-strong bg-surface-2 text-fg-muted" },
  security:  { icon: "⛨",  label: "Security",  cls: "border-red/30 bg-red/[0.04] text-red" },
  analytics: { icon: "▤",  label: "Analytics", cls: "border-purple/30 bg-purple/[0.04] text-purple" },
};

const RELEASES: Array<{
  v: string;
  date: string;
  ago: string;
  title: string;
  desc: string;
  tag: Tag;
  author: string;
  cve?: string;
}> = [
  {
    v: "v2.0.131",
    date: "2026-04-30",
    ago: "yesterday",
    title: "Zero-downtime gateway reload",
    desc: "Policy reloads no longer require draining connections. Active TCP streams keep the old ruleset until they close; new connections pick up the new ruleset within 50ms.",
    tag: "feature",
    author: "perkinsjr",
  },
  {
    v: "v2.0.130",
    date: "2026-04-30",
    ago: "yesterday",
    title: "Bump grpc-go to v1.66",
    desc: "Tracks upstream security fixes and shaves ~3% off RPC latency. Internal only — no API surface change.",
    tag: "internal",
    author: "perkinsjr",
  },
  {
    v: "v2.0.129",
    date: "2026-04-29",
    ago: "2d",
    title: "Structured firewall log fields",
    desc: "Firewall decision logs now include rule_id, rule_revision, asn, and reputation_score as top-level fields. Query them directly in Logs without a JSON expand.",
    tag: "feature",
    author: "chronark",
  },
  {
    v: "v2.0.128",
    date: "2026-04-28",
    ago: "3d",
    title: "Inline cache hit path",
    desc: "Verification fast-path no longer allocates a context per call when the result is cached. p50 down from 0.42ms to 0.18ms; p99 down from 1.4ms to 0.6ms.",
    tag: "perf",
    author: "ogzhanolguncu",
  },
  {
    v: "v2.0.127",
    date: "2026-04-28",
    ago: "3d",
    title: "Correct cancellation propagation on upstream timeout",
    desc: "When a customer Lambda timed out mid-verify, the upstream context cancellation wasn't reaching the verification goroutine, leaking up to 200 in-flight goroutines per host. Fixed.",
    tag: "fix",
    author: "chronark",
  },
  {
    v: "v2.0.126",
    date: "2026-04-27",
    ago: "4d",
    title: "JWT confusion: alg=none reject",
    desc: "Tokens with header `alg: none` are now rejected at the parser level rather than at signature verification. Closes a misuse vector for self-hosted custom verifiers.",
    tag: "security",
    author: "imeyer",
    cve: "CVE-2026-3041",
  },
  {
    v: "v2.0.125",
    date: "2026-04-26",
    ago: "5d",
    title: "Custom domain DNS-01 challenge fallback",
    desc: "When HTTP-01 challenges fail (typical on customers behind Cloudflare proxy), Unkey now automatically falls back to DNS-01 if the domain has a delegated CNAME for `_acme-challenge`.",
    tag: "feature",
    author: "Flo4604",
  },
  {
    v: "v2.0.124",
    date: "2026-04-24",
    ago: "1w",
    title: "Audit-log retention configurable per plan",
    desc: "Pro workspaces can now choose between 30d, 90d, 365d retention. Enterprise workspaces can set custom retention up to 7 years. Older events are signed-and-archived to S3.",
    tag: "analytics",
    author: "chronark",
  },
  {
    v: "v2.0.123",
    date: "2026-04-24",
    ago: "1w",
    title: "KV ratelimit-state namespace template",
    desc: "New `ratelimit-state` namespace template in Unkey KV — pre-configured TTLs and partition keys so you can drop a sliding-window limiter into a Worker without writing the eviction logic yourself.",
    tag: "feature",
    author: "ogzhanolguncu",
  },
  {
    v: "v2.0.122",
    date: "2026-04-21",
    ago: "10d",
    title: "RPC trace IDs in audit log",
    desc: "Every audit event now carries a `trace_id` that joins to the originating verification request. One click from audit → logs → the exact RPC that mutated state.",
    tag: "analytics",
    author: "perkinsjr",
  },
  {
    v: "v2.0.121",
    date: "2026-04-19",
    ago: "12d",
    title: "h2 stream-reset DoS patch",
    desc: "Mitigates the rapid-reset HTTP/2 attack class. Edge servers now drop connections that issue more than 100 RST_STREAM frames in 5 seconds.",
    tag: "security",
    author: "imeyer",
    cve: "CVE-2026-2789",
  },
  {
    v: "v2.0.120",
    date: "2026-04-17",
    ago: "14d",
    title: "Bot detection score in verification response",
    desc: "Optional `bot_score` field (0–100) returned with every verify call. Built from JA4, ASN reputation, residential-proxy fingerprints, and request-pattern entropy.",
    tag: "feature",
    author: "chronark",
  },
  {
    v: "v2.0.119",
    date: "2026-04-15",
    ago: "16d",
    title: "Reduce CPU on identity hot-path",
    desc: "Replaced sync.Map with a bounded LRU on the identity-resolution path. ~12% lower edge CPU at peak.",
    tag: "perf",
    author: "ogzhanolguncu",
  },
];

function ReleaseList() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Releases</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            13 of 50 visible · filter by tag below
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {(Object.keys(TAG_META) as Tag[]).map((t) => (
            <button
              key={t}
              className={`rounded-full border px-2 py-px font-mono text-[10px] ${TAG_META[t].cls} hover:opacity-100 opacity-80`}
            >
              {TAG_META[t].icon} {TAG_META[t].label}
            </button>
          ))}
        </div>
      </div>

      {RELEASES.map((r) => (
        <ReleaseRow key={r.v} r={r} />
      ))}

      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>showing 13 of 50 releases · last 30d</span>
        <a href="#" className="hover:text-fg">load older →</a>
      </div>
    </section>
  );
}

function ReleaseRow({ r }: { r: (typeof RELEASES)[number] }) {
  const t = TAG_META[r.tag];
  return (
    <div className="grid grid-cols-[110px_1fr_180px] gap-4 border-t border-line px-5 py-4 hover:bg-surface-2/40">
      {/* version + date */}
      <div className="min-w-0">
        <div className="font-mono text-[12px] font-medium text-fg">{r.v}</div>
        <div className="mt-0.5 font-mono text-[10px] text-fg-muted">{r.ago}</div>
        <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{r.date}</div>
      </div>

      {/* title + desc */}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-2 py-px font-mono text-[10px] ${t.cls}`}>
            {t.icon} {t.label}
          </span>
          <h4 className="text-[14px] font-medium text-fg">{r.title}</h4>
          {r.cve && (
            <a
              href="#"
              className="rounded-full border border-red/30 bg-red/[0.04] px-2 py-px font-mono text-[9px] uppercase tracking-wider text-red hover:bg-red/[0.08]"
            >
              {r.cve}
            </a>
          )}
        </div>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-fg-muted">{r.desc}</p>
      </div>

      {/* author + actions */}
      <div className="flex flex-col items-end justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <Avatar name={r.author} />
          <span className="text-fg">{r.author}</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-fg-dim">
          <a href="#" className="rounded border border-line-strong bg-surface px-1.5 py-0.5 hover:text-fg">
            notes
          </a>
          <a href="#" className="rounded border border-line-strong bg-surface px-1.5 py-0.5 hover:text-fg">
            commit
          </a>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   AVATAR — reused
   ========================================================================= */

function Avatar({ name }: { name: string }) {
  // a colored square with initials. deterministic by name.
  const colors = [
    "bg-cyan/[0.15] text-cyan",
    "bg-green/[0.15] text-green",
    "bg-amber/[0.15] text-amber",
    "bg-red/[0.15] text-red",
    "bg-purple/[0.15] text-purple",
    "bg-blue/[0.15] text-blue",
  ];
  const seed = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const cls = colors[seed % colors.length];
  return (
    <span
      className={`inline-flex size-5 items-center justify-center rounded font-mono text-[9px] font-bold uppercase ${cls}`}
      title={name}
    >
      {name.slice(0, 2)}
    </span>
  );
}

/* =========================================================================
   WORKSPACE ACTIVITY FEED
   ========================================================================= */

const WS_EVENTS: Array<{
  ts: string;
  who: string;
  kind: "config" | "member" | "billing" | "policy" | "key" | "sso";
  msg: React.ReactNode;
}> = [
  {
    ts: "11m",
    who: "chronark",
    kind: "policy",
    msg: (
      <>
        Promoted <code className="font-mono text-[11px] text-fg">wf_auth_stuffing</code> to{" "}
        <span className="text-amber">shadow</span> via Assistant
      </>
    ),
  },
  {
    ts: "1h",
    who: "perkinsjr",
    kind: "config",
    msg: (
      <>
        Updated retention policy: audit log <span className="text-fg">90d → 365d</span>
      </>
    ),
  },
  {
    ts: "3h",
    who: "system",
    kind: "billing",
    msg: (
      <>
        Plan auto-renewed: <span className="text-fg">Pro</span> · invoice{" "}
        <code className="font-mono text-[11px] text-cyan">inv_8412</code>
      </>
    ),
  },
  {
    ts: "5h",
    who: "ogzhanolguncu",
    kind: "key",
    msg: (
      <>
        Rotated <code className="font-mono text-[11px] text-fg">api_root_prod</code> · 3 keys
        cycled
      </>
    ),
  },
  {
    ts: "yesterday",
    who: "chronark",
    kind: "member",
    msg: (
      <>
        Invited <span className="text-fg">imeyer@unkey.com</span> as{" "}
        <span className="text-cyan">Admin</span>
      </>
    ),
  },
  {
    ts: "yesterday",
    who: "imeyer",
    kind: "member",
    msg: <>Joined the workspace</>,
  },
  {
    ts: "2d",
    who: "chronark",
    kind: "policy",
    msg: (
      <>
        Created firewall rule{" "}
        <code className="font-mono text-[11px] text-fg">wf_03kx · burst on /v1/keys.*</code>
      </>
    ),
  },
  {
    ts: "3d",
    who: "Flo4604",
    kind: "config",
    msg: (
      <>
        Added custom domain <code className="font-mono text-[11px] text-fg">api.fireworks.ai</code>{" "}
        · DNS-01 verified
      </>
    ),
  },
  {
    ts: "4d",
    who: "perkinsjr",
    kind: "sso",
    msg: (
      <>
        Configured SSO via Okta · 14 group mappings synced
      </>
    ),
  },
  {
    ts: "5d",
    who: "system",
    kind: "billing",
    msg: (
      <>
        Usage notification: <span className="mono-num text-fg">82%</span> of monthly verify quota
      </>
    ),
  },
  {
    ts: "1w",
    who: "chronark",
    kind: "config",
    msg: <>Enabled IP allow-list on console (4 entries)</>,
  },
  {
    ts: "1w",
    who: "perkinsjr",
    kind: "key",
    msg: (
      <>
        Bulk-revoked <span className="mono-num text-red">42 keys</span> from compromised CSV import
      </>
    ),
  },
];

const KIND_DOT: Record<typeof WS_EVENTS[number]["kind"], string> = {
  config: "bg-cyan",
  member: "bg-green",
  billing: "bg-amber",
  policy: "bg-purple",
  key: "bg-red",
  sso: "bg-blue",
};

function WorkspaceActivity() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Workspace activity</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            chronark · last 12 events · config, members, plan, policy
          </div>
        </div>
        <Link to="/app/audit" className="font-mono text-[10px] text-fg-muted hover:text-fg">
          full audit log →
        </Link>
      </div>

      <div className="divide-y divide-line">
        {WS_EVENTS.map((e, i) => (
          <div key={i} className="flex items-start gap-3 px-5 py-2.5 hover:bg-surface-2/40">
            <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${KIND_DOT[e.kind]}`} />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2 text-[12.5px] text-fg">
                <span>{e.msg}</span>
              </div>
              <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] text-fg-dim">
                <span className="rounded border border-line-strong bg-surface-2 px-1 py-px uppercase tracking-wider">
                  {e.kind}
                </span>
                <Avatar name={e.who} />
                <span className="text-fg-muted">{e.who}</span>
                <span>·</span>
                <span>{e.ts} ago</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   COMING SOON
   ========================================================================= */

const ROADMAP: Array<{
  title: string;
  desc: string;
  status: "design" | "development" | "shipping";
  eta: string;
}> = [
  {
    title: "Mobile app",
    desc: "iOS/Android client for on-call: live decisions, replay, paging, on-the-go rule promotions.",
    status: "design",
    eta: "Q3 2026",
  },
  {
    title: "Workflow automation",
    desc: "Trigger → condition → action graphs over your audit/log/key data. Zapier for Unkey events.",
    status: "development",
    eta: "shipping next week",
  },
  {
    title: "Stripe integration",
    desc: "Auto-meter API usage straight into Stripe billing — one click from the API detail page.",
    status: "development",
    eta: "next month",
  },
  {
    title: "FedRAMP Moderate",
    desc: "Compliance package for federal customers. Already SOC2-T2 + ISO 27001 + HIPAA.",
    status: "design",
    eta: "Q4 2026",
  },
  {
    title: "Fine-grained API quotas",
    desc: "Per-identity, per-route quotas with rolling windows and burst overrides.",
    status: "development",
    eta: "this month",
  },
];

const STATUS_META: Record<typeof ROADMAP[number]["status"], { lbl: string; cls: string; pct: number }> = {
  design:      { lbl: "in design",      cls: "border-fg-dim/40 bg-surface-2 text-fg-muted", pct: 20 },
  development: { lbl: "in development", cls: "border-amber/30 bg-amber/[0.04] text-amber",  pct: 65 },
  shipping:    { lbl: "shipping next",  cls: "border-cyan/30 bg-cyan/[0.04] text-cyan",     pct: 95 },
};

function ComingSoon() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Coming soon</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            roadmap snapshot · vote on{" "}
            <a href="#" className="text-fg-muted hover:text-fg">unkey.com/roadmap</a>
          </div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">5 items</span>
      </div>

      <div className="divide-y divide-line">
        {ROADMAP.map((r) => {
          const s = STATUS_META[r.status];
          return (
            <div key={r.title} className="px-5 py-3 hover:bg-surface-2/40">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[13px] font-medium text-fg">{r.title}</h4>
                <span className={`rounded-full border px-2 py-px font-mono text-[9.5px] uppercase tracking-wider ${s.cls}`}>
                  {s.lbl}
                </span>
              </div>
              <p className="mt-1 text-[11.5px] leading-relaxed text-fg-muted">{r.desc}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                  <span
                    className={`block h-full ${
                      r.status === "shipping"
                        ? "bg-cyan"
                        : r.status === "development"
                        ? "bg-amber"
                        : "bg-fg-dim"
                    }`}
                    style={{ width: `${s.pct}%` }}
                  />
                </span>
                <span className="font-mono text-[10px] text-fg-dim">{r.eta}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-line bg-surface-2/40 px-5 py-2.5">
        <a
          href="#"
          className="flex items-center justify-between font-mono text-[11px] text-fg-muted hover:text-fg"
        >
          <span>+ Suggest a feature</span>
          <span className="text-fg-dim">→</span>
        </a>
      </div>
    </section>
  );
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function Footer() {
  return (
    <footer className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-[11px] text-fg-muted">
      <div className="flex items-center gap-3 font-mono">
        <a href="#" className="hover:text-fg">↻ RSS</a>
        <span className="text-fg-dim">·</span>
        <a href="#" className="hover:text-fg">𝕏 / @unkeydev</a>
        <span className="text-fg-dim">·</span>
        <a href="#" className="hover:text-fg">✉ mailing list</a>
        <span className="text-fg-dim">·</span>
        <a href="#" className="hover:text-fg">+ suggest a feature</a>
      </div>
      <div className="font-mono text-[10px] text-fg-dim">
        50 releases · 38 product · 12 workspace · last sync 2m ago
      </div>
    </footer>
  );
}
