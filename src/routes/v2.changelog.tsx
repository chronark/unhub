import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/changelog")({
  component: ChangelogPage,
});

function ChangelogPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-2 pb-16">
      <Header />
      <Hero />
      <Releases />
      <Activity />
      <Roadmap />
      <Footer />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="pt-10 pb-12">
      <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <Link to="/v2" className="hover:text-fg">
          Workspace
        </Link>
        <span>/</span>
        <span className="text-fg-muted">Changelog</span>
      </div>
      <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">Changelog</h1>
      <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-fg-muted">
        What shipped at Unkey, and what's moved in your workspace.
      </p>
    </header>
  );
}

/* =========================================================================
   HERO — single, dominant, latest release
   ========================================================================= */

function Hero() {
  return (
    <section className="mb-20">
      <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>Just shipped</span>
        <span className="h-px flex-1 bg-line" />
        <span className="text-fg-muted">v2.0.132 · today, 14:32 UTC</span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <h2 className="text-[32px] font-semibold leading-[1.1] tracking-tight">
            Cross-region denial propagation
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-fg-muted">
            A block decision at one Unkey edge now propagates to every other edge in under{" "}
            <span className="text-fg">200ms</span>. When fireworks-ai blocks an abusive IP in iad1,
            the same key is blocked in lhr1, bom1, and gru1 before the attacker can retry.
          </p>
          <p className="mt-4 text-[14px] leading-relaxed text-fg-muted">
            Includes a new{" "}
            <code className="font-mono text-[13px] text-cyan">block.scope = global | region</code>{" "}
            field on firewall rules and a per-region drift dashboard. No action required —
            propagation is on by default for Pro and Enterprise.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px]">
            <a href="#" className="font-medium text-cyan hover:opacity-80">
              Read full notes &rarr;
            </a>
            <Link to="/v2/gateway" className="text-fg-muted hover:text-fg">
              Try in Gateway &rarr;
            </Link>
            <span className="ml-auto flex items-center gap-2 font-mono text-[11px] text-fg-muted">
              <Avatar name="chronark" />
              <span className="text-fg">chronark</span>
              <span className="text-fg-dim">+ 3</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line">
          <Stat label="Propagation p99" value="184" unit="ms" tone="cyan" />
          <Stat label="Edge regions" value="11" unit="" />
          <Stat label="Rules touched" value="0" unit="" sub="no migration" />
          <Stat label="Default for" value="Pro+" unit="" tone="green" />
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  unit,
  sub,
  tone,
}: {
  label: string;
  value: string;
  unit?: string;
  sub?: string;
  tone?: "cyan" | "green";
}) {
  const valueCls =
    tone === "cyan" ? "text-cyan" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="bg-surface px-5 py-6">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className={`mono-num text-[28px] font-semibold leading-none tracking-tight ${valueCls}`}>
          {value}
        </span>
        {unit && <span className="font-mono text-[13px] text-fg-muted">{unit}</span>}
      </div>
      {sub && <div className="mt-2 font-mono text-[11px] text-fg-muted">{sub}</div>}
    </div>
  );
}

/* =========================================================================
   RELEASE LIST
   ========================================================================= */

type Tag = "feature" | "fix" | "perf" | "internal" | "security" | "analytics";

const TAG_META: Record<Tag, { label: string; cls: string }> = {
  feature: { label: "Feature", cls: "text-cyan" },
  fix: { label: "Fix", cls: "text-amber" },
  perf: { label: "Perf", cls: "text-green" },
  internal: { label: "Internal", cls: "text-fg-muted" },
  security: { label: "Security", cls: "text-red" },
  analytics: { label: "Analytics", cls: "text-purple" },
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

function Releases() {
  return (
    <section className="mb-20">
      <SectionHead
        eyebrow="Releases"
        title="Recent shipping"
        meta="50 releases — 38 product, 12 workspace"
      />

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line pb-4">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          Filter
        </span>
        <button className="font-mono text-[12px] text-fg hover:opacity-80">All</button>
        {(Object.keys(TAG_META) as Tag[]).map((t) => (
          <button
            key={t}
            className={`font-mono text-[12px] hover:opacity-80 ${TAG_META[t].cls}`}
          >
            {TAG_META[t].label}
          </button>
        ))}
        <span className="ml-auto font-mono text-[11px] text-fg-muted">
          {RELEASES.length} of 50
        </span>
      </div>

      <div className="divide-y divide-line">
        {RELEASES.map((r) => (
          <ReleaseRow key={r.v} r={r} />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between font-mono text-[11px] text-fg-muted">
        <span>Showing 13 of 50 — last 30 days</span>
        <a href="#" className="text-fg-muted hover:text-fg">
          Load older &rarr;
        </a>
      </div>
    </section>
  );
}

function ReleaseRow({ r }: { r: (typeof RELEASES)[number] }) {
  const t = TAG_META[r.tag];
  return (
    <article className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-[140px_1fr_140px]">
      <div className="min-w-0">
        <div className={`font-mono text-[11px] uppercase tracking-wider ${t.cls}`}>
          {t.label}
        </div>
        <div className="mt-2 font-mono text-[13px] text-fg">{r.v}</div>
        <div className="mt-1 font-mono text-[11px] text-fg-dim">
          {r.ago} · {r.date}
        </div>
      </div>

      <div className="min-w-0">
        <h4 className="text-[18px] font-medium leading-snug tracking-tight text-fg">
          {r.title}
        </h4>
        <p className="mt-3 max-w-[640px] text-[14px] leading-relaxed text-fg-muted">
          {r.desc}
        </p>
        {r.cve && (
          <a
            href="#"
            className="mt-3 inline-block font-mono text-[11px] uppercase tracking-wider text-red hover:opacity-80"
          >
            {r.cve}
          </a>
        )}
      </div>

      <div className="flex items-start justify-start gap-2 lg:justify-end">
        <Avatar name={r.author} />
        <div className="flex flex-col gap-1 font-mono text-[11px]">
          <span className="text-fg">{r.author}</span>
          <div className="flex gap-3 text-fg-dim">
            <a href="#" className="hover:text-fg">
              notes
            </a>
            <a href="#" className="hover:text-fg">
              commit
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

/* =========================================================================
   SECTION HEAD
   ========================================================================= */

function SectionHead({
  eyebrow,
  title,
  meta,
  action,
}: {
  eyebrow: string;
  title: string;
  meta?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          {eyebrow}
        </div>
        <h3 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight">
          {title}
        </h3>
        {meta && <p className="mt-2 text-[13px] text-fg-muted">{meta}</p>}
      </div>
      {action}
    </div>
  );
}

/* =========================================================================
   AVATAR
   ========================================================================= */

function Avatar({ name }: { name: string }) {
  const colors = [
    "bg-cyan/[0.12] text-cyan",
    "bg-green/[0.12] text-green",
    "bg-amber/[0.12] text-amber",
    "bg-red/[0.12] text-red",
    "bg-purple/[0.12] text-purple",
    "bg-blue/[0.12] text-blue",
  ];
  const seed = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const cls = colors[seed % colors.length];
  return (
    <span
      className={`inline-flex size-6 shrink-0 items-center justify-center rounded font-mono text-[10px] font-bold uppercase ${cls}`}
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
        Promoted <code className="font-mono text-[13px] text-fg">wf_auth_stuffing</code> to{" "}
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
        <code className="font-mono text-[13px] text-cyan">inv_8412</code>
      </>
    ),
  },
  {
    ts: "5h",
    who: "ogzhanolguncu",
    kind: "key",
    msg: (
      <>
        Rotated <code className="font-mono text-[13px] text-fg">api_root_prod</code> · 3 keys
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
        <code className="font-mono text-[13px] text-fg">wf_03kx · burst on /v1/keys.*</code>
      </>
    ),
  },
  {
    ts: "3d",
    who: "Flo4604",
    kind: "config",
    msg: (
      <>
        Added custom domain{" "}
        <code className="font-mono text-[13px] text-fg">api.fireworks.ai</code> · DNS-01 verified
      </>
    ),
  },
  {
    ts: "4d",
    who: "perkinsjr",
    kind: "sso",
    msg: <>Configured SSO via Okta · 14 group mappings synced</>,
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

function Activity() {
  return (
    <section className="mb-20">
      <SectionHead
        eyebrow="Workspace"
        title="Recent activity"
        meta="Config, members, plan, and policy changes in chronark"
        action={
          <Link
            to="/v2/audit"
            className="font-mono text-[12px] text-fg-muted hover:text-fg"
          >
            Full audit log &rarr;
          </Link>
        }
      />

      <div className="divide-y divide-line border-y border-line">
        {WS_EVENTS.map((e, i) => (
          <div key={i} className="grid grid-cols-1 gap-4 py-5 lg:grid-cols-[120px_1fr_140px]">
            <div className="flex items-center gap-2">
              <span className={`size-1.5 shrink-0 rounded-full ${KIND_DOT[e.kind]}`} />
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
                {e.kind}
              </span>
            </div>

            <div className="text-[14px] leading-relaxed text-fg">{e.msg}</div>

            <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted lg:justify-end">
              <Avatar name={e.who} />
              <span className="text-fg">{e.who}</span>
              <span className="text-fg-dim">·</span>
              <span>{e.ts}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   ROADMAP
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

const STATUS_META: Record<
  typeof ROADMAP[number]["status"],
  { lbl: string; cls: string }
> = {
  design: { lbl: "Design", cls: "text-fg-muted" },
  development: { lbl: "In development", cls: "text-amber" },
  shipping: { lbl: "Shipping next", cls: "text-cyan" },
};

function Roadmap() {
  return (
    <section className="mb-20">
      <SectionHead
        eyebrow="Roadmap"
        title="Coming soon"
        meta="Five items in flight — vote at unkey.com/roadmap"
        action={
          <a
            href="#"
            className="font-mono text-[12px] text-fg-muted hover:text-fg"
          >
            Suggest a feature &rarr;
          </a>
        }
      />

      <div className="divide-y divide-line border-y border-line">
        {ROADMAP.map((r) => {
          const s = STATUS_META[r.status];
          return (
            <article
              key={r.title}
              className="grid grid-cols-1 gap-3 py-6 lg:grid-cols-[160px_1fr_160px]"
            >
              <div className={`font-mono text-[11px] uppercase tracking-wider ${s.cls}`}>
                {s.lbl}
              </div>
              <div>
                <h4 className="text-[16px] font-medium tracking-tight text-fg">{r.title}</h4>
                <p className="mt-2 max-w-[560px] text-[13px] leading-relaxed text-fg-muted">
                  {r.desc}
                </p>
              </div>
              <div className="font-mono text-[12px] text-fg-muted lg:text-right">{r.eta}</div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 font-mono text-[11px] text-fg-muted">
      <div className="flex items-center gap-4">
        <a href="#" className="hover:text-fg">
          RSS
        </a>
        <a href="#" className="hover:text-fg">
          @unkeydev
        </a>
        <a href="#" className="hover:text-fg">
          Mailing list
        </a>
      </div>
      <span className="text-fg-dim">Last sync 2m ago</span>
    </footer>
  );
}
