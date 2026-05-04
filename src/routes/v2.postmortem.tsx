import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/postmortem")({
  component: PostmortemPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  michael: "https://avatars.githubusercontent.com/u/148160799?v=4",
};

function PostmortemPage() {
  return (
    <div className="mx-auto max-w-[860px]">
      <Header />
      <Hero />
      <Summary />
      <CustomerImpact />
      <TimelineSection />
      <RootCause />
      <WhatWentWell />
      <WhatDidntGoWell />
      <LuckyUnlucky />
      <ActionItems />
      <Detection />
      <LessonsLearned />
      <Comments />
      <Footer />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-10">
      <div className="mb-6 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/incidents">Incidents</Link>
        <span className="text-fg-dim">/</span>
        <span className="font-mono text-fg">inc-2138</span>
      </div>
      <div className="mb-4 flex items-center gap-2">
        <span className="inline-flex items-center rounded border border-red/40 bg-red/[0.08] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-red">
          SEV0
        </span>
        <span className="inline-flex items-center gap-1.5 rounded border border-green/40 bg-green/[0.06] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-green">
          <span className="size-1.5 rounded-full bg-green" /> Published
        </span>
        <span className="font-mono text-[11px] text-fg-dim">v3 · 11 days ago</span>
      </div>
      <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">
        prod-postgres-iad failover
      </h1>
      <p className="mt-4 max-w-[640px] text-[17px] leading-relaxed text-fg-muted">
        How Unkey handled a 47-minute primary database failover that affected 5,234 users
        across 6 enterprise customers.
      </p>
    </section>
  );
}

/* =========================================================================
   HERO
   ========================================================================= */

function Hero() {
  return (
    <section className="mb-12 rounded-2xl border border-line bg-surface px-8 py-8">
      <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">
        Headline
      </div>
      <p className="mt-4 max-w-[680px] text-[22px] font-medium leading-snug tracking-tight text-fg">
        Auto-failover worked. Stale connection pools didn't — and turned a 38-second hardware
        fault into a 47-minute customer impact.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
        <Stat label="Duration" value="47" unit="min" tone="red" />
        <Stat label="Users affected" value="5,234" tone="amber" />
        <Stat label="Failed verifies" value="12,418" tone="amber" />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-[12px] text-fg-muted">
        <span>
          Authored by{" "}
          <span className="inline-flex items-center gap-1.5 align-middle">
            <img src={AV.perkinsjr} alt="" className="!size-4 rounded-full" />
            <span className="text-fg">perkinsjr</span>
          </span>
        </span>
        <span className="text-fg-dim">·</span>
        <span>
          Reviewed by{" "}
          <span className="inline-flex items-center gap-1.5 align-middle">
            <img src={AV.chronark} alt="" className="!size-4 rounded-full" />
            <span className="text-fg">chronark</span>
          </span>
        </span>
        <span className="text-fg-dim">·</span>
        <span>5 min read</span>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  unit,
  tone = "fg",
}: {
  label: string;
  value: string;
  unit?: string;
  tone?: "fg" | "red" | "amber" | "green" | "cyan";
}) {
  const toneCls =
    tone === "red"
      ? "text-red"
      : tone === "amber"
        ? "text-amber"
        : tone === "green"
          ? "text-green"
          : tone === "cyan"
            ? "text-cyan"
            : "text-fg";
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">
        {label}
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className={`mono-num text-[32px] font-semibold tracking-tighter ${toneCls}`}>
          {value}
        </span>
        {unit ? (
          <span className="text-[14px] text-fg-muted">{unit}</span>
        ) : null}
      </div>
    </div>
  );
}

/* =========================================================================
   SECTIONS
   ========================================================================= */

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mb-14 scroll-mt-6">
      <div className="mb-6">
        <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">
          {eyebrow}
        </div>
        <h2 className="mt-2 text-[24px] font-semibold tracking-tighter">{title}</h2>
      </div>
      <div className="text-[14px] leading-relaxed text-fg-muted">{children}</div>
    </section>
  );
}

function Summary() {
  return (
    <Section id="summary" eyebrow="01 — Summary" title="What happened">
      <p>
        On <strong className="text-fg">2026-04-17 at 14:18 UTC</strong>, the primary instance of
        our <code className="font-mono text-fg">prod-postgres-iad</code> cluster experienced a
        hardware fault on the underlying NVMe device. The cluster's automatic-failover controller
        detected the fault within <strong className="text-fg">38 seconds</strong> and promoted the
        synchronous replica to primary. Replication had been running ~1.4s behind, so the failover
        was functionally seamless — but the way our auth-api held connection pools to the old
        primary caused a 47-minute period of degraded reads as pools rotated.
      </p>
      <p className="mt-4">
        During this window, <strong className="text-fg">5,234 unique users</strong> across{" "}
        <strong className="text-fg">6 enterprise customers</strong> saw at least one failed
        verification. The auth-api recovered cleanly without a manual rollback, but the connection
        churn made the recovery slower than it should have been. Action items focus on tightening
        connection-pool TTLs, alerting on replica lag earlier, and updating the failover runbook
        which had not been touched in 11 months.
      </p>
    </Section>
  );
}

function CustomerImpact() {
  const cs = [
    { name: "fireworks-ai", plan: "enterprise", failed: 1842, sla: true },
    { name: "cal.com", plan: "enterprise", failed: 1218, sla: true },
    { name: "midday", plan: "enterprise", failed: 842, sla: false },
    { name: "dub", plan: "pro", failed: 512, sla: false },
    { name: "papermark", plan: "enterprise", failed: 412, sla: false },
    { name: "trigger.dev", plan: "pro", failed: 408, sla: false },
  ];
  return (
    <Section id="impact" eyebrow="02 — Impact" title="Customer impact">
      <p>
        The incident produced <strong className="text-fg">12,418 failed verifications</strong>{" "}
        across the 47-minute window — concentrated on the{" "}
        <code className="font-mono text-fg">/v1/keys.verify</code> endpoint.{" "}
        <strong className="text-fg">fireworks-ai</strong> took the largest share of the impact and
        is the only customer whose monthly SLA was breached.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-6 border-y border-line py-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">
            SLA-credit cost
          </div>
          <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter text-amber">
            $4,184
          </div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">
            Revenue impact
          </div>
          <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter text-amber">
            $8,200
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-3 grid grid-cols-[1fr_140px_60px] gap-4 font-mono text-[11px] uppercase tracking-widest text-fg-dim">
          <span>Customer</span>
          <span className="text-right">Failed verifies</span>
          <span className="text-right">SLA</span>
        </div>
        {cs.map((c) => (
          <div
            key={c.name}
            className="grid grid-cols-[1fr_140px_60px] items-center gap-4 border-t border-line py-4 text-[14px]"
          >
            <div>
              <div className="text-fg">{c.name}</div>
              <div
                className={`mt-0.5 font-mono text-[11px] ${c.plan === "enterprise" ? "text-cyan" : "text-fg-dim"}`}
              >
                {c.plan}
              </div>
            </div>
            <span className="mono-num text-right text-fg">
              {c.failed.toLocaleString()}
            </span>
            <span
              className={`text-right font-mono text-[11px] uppercase tracking-wider ${c.sla ? "text-red" : "text-fg-dim"}`}
            >
              {c.sla ? "hit" : "—"}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function TimelineSection() {
  const rows = [
    { t: "14:18:42", ev: "Primary postgres NVMe disk fault detected by hw-monitor", who: "auto · postgres" },
    { t: "14:19:20", ev: "Auto-failover controller promotes synchronous replica · 38s detection", who: "auto · pg-cluster" },
    { t: "14:19:42", ev: "First failed verification observed on /v1/keys.verify", who: "auto · sentry" },
    { t: "14:19:48", ev: "Alert fired · 5xx rate > 2% on auth-api · iad1", who: "auto · sentry" },
    { t: "14:19:58", ev: "perkinsjr paged via PagerDuty (SMS + voice)", who: "auto · pagerduty" },
    { t: "14:21:14", ev: "perkinsjr ack · joined as commander", who: "perkinsjr" },
    { t: "14:22:42", ev: "Connection pool exhaustion identified as proximate cause", who: "Flo4604" },
    { t: "14:23:12", ev: "First public status update posted · investigating", who: "chronark" },
    { t: "14:24:48", ev: "Customer comms sent to 6 enterprise tenants · ~2 min after detection", who: "chronark" },
    { t: "14:28:12", ev: "Pool rotation begins · TTL forced from 5min → 30s on auth-api", who: "Flo4604" },
    { t: "14:38:42", ev: "Error rate drops below 1% in iad1 · still elevated in lhr1 (replicated)", who: "auto · sentry" },
    { t: "14:52:18", ev: "Pool rotation complete across all 4 regions", who: "Flo4604" },
    { t: "14:58:42", ev: "Status changed to monitoring · public status update posted", who: "chronark" },
    { t: "15:05:42", ev: "Verified clean for 7 consecutive minutes · marked resolved", who: "perkinsjr" },
    { t: "15:08:42", ev: "Resolved comms sent to enterprise tenants · 47m total duration", who: "chronark" },
  ];
  return (
    <Section id="timeline" eyebrow="03 — Timeline" title="What we did, minute by minute">
      <p>
        All times in UTC. <strong className="text-fg">Detection at 14:19:48</strong>,{" "}
        <strong className="text-fg">resolved at 15:05:42</strong>.
      </p>
      <div className="mt-8">
        {rows.map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-[88px_1fr] items-baseline gap-6 border-t border-line py-4 first:border-t-0"
          >
            <span className="mono-num font-mono text-[12px] text-fg-dim">{r.t}</span>
            <div>
              <div className="text-[14px] text-fg">{r.ev}</div>
              <div className="mt-1 font-mono text-[11px] text-fg-dim">{r.who}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function RootCause() {
  return (
    <Section id="root-cause" eyebrow="04 — Root cause" title="Stale pools, cold buffers">
      <p>
        The hardware fault was the trigger, but it should not have produced a 47-minute customer
        impact. The actual root cause was a stale assumption in the auth-api's connection pool
        configuration:{" "}
        <strong className="text-fg">pools were configured with a 5-minute idle TTL</strong> and no
        health-check on borrow, so connections to the old primary continued to be handed out long
        after the new primary had been promoted.
      </p>
      <p className="mt-4">
        Additionally, an old SQL migration introduced 11 months ago added an{" "}
        <code className="font-mono text-fg">ON CONFLICT DO UPDATE</code> clause that takes a
        row-level lock — innocuous in normal operation, but during the post-failover replay it
        amplified the read pressure as the new primary was warming caches:
      </p>

      <pre className="mt-6 overflow-x-auto rounded-lg border border-line bg-canvas/60 px-5 py-4 font-mono text-[12px] leading-relaxed text-fg">
{`-- migrations/2025_05_18_keys_seen_at.sql
INSERT INTO keys_seen
  (key_id, last_seen_at, region)
VALUES ($1, now(), $2)
ON CONFLICT (key_id, region)
DO UPDATE SET
  last_seen_at = EXCLUDED.last_seen_at;
-- ^^ taken once per /v1/keys.verify call.
-- Holds row lock for ~80μs in steady state;
-- 6–12ms when the buffer pool is cold.`}
      </pre>

      <p className="mt-4">
        With ~12k verifies/sec and a cold buffer pool, the cumulative lock pressure dragged the
        new primary's median write latency from 0.4ms → 14ms for the first 7 minutes after
        promotion. The connection pools amplified this: stale connections to the old primary
        returned timeouts; new connections to the warm primary saw elevated lock waits.
      </p>
      <p className="mt-4">
        The fix shipped within the same incident window was twofold:{" "}
        <strong className="text-fg">aggressive pool rotation</strong> (5min TTL → 30s, force
        health-check on borrow) and a runtime knob to skip the{" "}
        <code className="font-mono text-fg">ON CONFLICT</code> branch when the upstream signal
        "warming" is set on the database side.
      </p>
    </Section>
  );
}

function WhatWentWell() {
  const items = [
    "Auto-failover controller detected the disk fault and promoted the replica in 38s — well under our 60s budget",
    "Customer comms went out 2 minutes after detection, including a per-tenant Slack DM with affected verify counts",
    "Public status page was updated 5min after first detection · all 6 enterprise customers acknowledged within 12min",
    "perkinsjr ack'd the page in 1m 28s and never had to escalate",
    "Pool rotation playbook (just the 30s TTL knob) recovered the system without a code deploy or rollback",
    "Error budget was nowhere near exhaustion — burned 18% of monthly, still 4 days of slip remaining",
    "Audit trail of every action was captured in #inc-2138 and Linear SUP-2138 with zero gaps",
  ];
  return (
    <Section id="went-well" eyebrow="05 — Wins" title="What went well">
      <ul className="mt-2 space-y-4">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-green" />
            <span className="text-fg">{i}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function WhatDidntGoWell() {
  const items = [
    "Replica lag was 1.4s but never alerted — our threshold of 5s was set in 2024 when traffic was 10x lower",
    "Failover runbook was last touched 11 months ago and referenced an old pool-rotation script that no longer exists",
    "Manual rollback of pool TTL required SSHing into a bastion — should be a one-click operation",
    "First customer comms template still said 'investigating' even after we had identified pool exhaustion",
    "We had no automated test for warm-vs-cold buffer pool latency — the ON CONFLICT amplification was a complete surprise",
    "Slack /pager command was rate-limited (Twilio quota) during the burst of escalation pages — only 4 of 5 went through immediately",
    "Status page took ~12s to load during the incident due to a CDN miss; investors of incident.io reach out about this",
  ];
  return (
    <Section id="didnt-go-well" eyebrow="06 — Gaps" title="What didn't go well">
      <ul className="mt-2 space-y-4">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-red" />
            <span className="text-fg">{i}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function LuckyUnlucky() {
  const lucky = [
    "Disk fault happened during business hours UTC — full team available within 90 seconds",
    "Synchronous replica was caught up to within 1.4s when the fault hit",
    "fireworks-ai was the only customer to breach SLA — they're our largest tenant but also the most understanding",
    "Error budget had 4 days of slip going in",
  ];
  const unlucky = [
    "Buffer pool was cold because we'd just done a routine vacuum 4 hours earlier",
    "Twilio quota burst limit was the same week we'd shipped 2 other paging-heavy automations",
    "Runbook update PR has been sitting in review for 3 months",
    "Same NVMe model has had 2 other faults in our fleet in the last 6 weeks — should have been on our radar",
  ];
  return (
    <Section id="lucky" eyebrow="07 — Counterfactuals" title="Lucky / unlucky">
      <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <div className="mb-4 font-mono text-[11px] uppercase tracking-widest text-green">
            Lucky
          </div>
          <ul className="space-y-3 text-[14px]">
            {lucky.map((i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-green" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-4 font-mono text-[11px] uppercase tracking-widest text-amber">
            Unlucky
          </div>
          <ul className="space-y-3 text-[14px]">
            {unlucky.map((i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-amber" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function ActionItems() {
  const rows = [
    { title: "Tighten connection-pool TTL on auth-api · 5min → 30s with health-check on borrow", owner: "Flo4604", av: AV.flo, status: "done", due: "shipped 4d ago", linkLabel: "PR #4218" },
    { title: "Alert on replica lag > 1s (currently 5s) · per-region", owner: "perkinsjr", av: AV.perkinsjr, status: "done", due: "shipped 6d ago", linkLabel: "PR #4221" },
    { title: "Update failover runbook · removing references to deprecated pool-rotation script", owner: "ogzhanolguncu", av: AV.ogzhan, status: "done", due: "shipped 8d ago", linkLabel: "Runbook v3" },
    { title: "Build one-click pool TTL knob in dashboard (currently SSH bastion)", owner: "perkinsjr", av: AV.perkinsjr, status: "in-progress", due: "in 3d", linkLabel: "SUP-2204" },
    { title: "Synthetic test for warm-vs-cold buffer pool ON CONFLICT amplification", owner: "Flo4604", av: AV.flo, status: "in-progress", due: "in 5d", linkLabel: "SUP-2206" },
    { title: "Audit Twilio burst-quota and add overflow plan for paging spikes", owner: "chronark", av: AV.chronark, status: "in-progress", due: "in 2d", linkLabel: "SUP-2208" },
    { title: "Rewrite first customer comms template · don't say 'investigating' once we know more", owner: "chronark", av: AV.chronark, status: "todo", due: "in 1w", linkLabel: "SUP-2210" },
    { title: "Replace NVMe model in iad1 fleet · proactive on the 3 known-bad units", owner: "imeyer", av: AV.michael, status: "in-progress", due: "in 9d", linkLabel: "OPS-118" },
    { title: "Add buffer-pool warmth check to post-failover health gate", owner: "Flo4604", av: AV.flo, status: "todo", due: "in 2w", linkLabel: "SUP-2214" },
    { title: "Quarterly fire-drill for primary-failover · book Q3 date", owner: "perkinsjr", av: AV.perkinsjr, status: "todo", due: "Q3 2026", linkLabel: "OPS-122" },
  ];
  return (
    <Section id="actions" eyebrow="08 — Follow-ups" title="Action items">
      <div className="mb-8 grid grid-cols-3 gap-6 border-y border-line py-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">Done</div>
          <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter text-green">
            3
          </div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">
            In progress
          </div>
          <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter text-amber">
            4
          </div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">To do</div>
          <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter text-fg">3</div>
        </div>
      </div>

      <div>
        {rows.map((r, i) => {
          const dot =
            r.status === "done"
              ? "bg-green"
              : r.status === "in-progress"
                ? "bg-amber"
                : "bg-fg-dim";
          return (
            <div
              key={i}
              className="grid grid-cols-[1fr_180px] items-start gap-6 border-t border-line py-5 first:border-t-0"
            >
              <div>
                <div className="flex items-start gap-3">
                  <span className={`mt-2 size-1.5 shrink-0 rounded-full ${dot}`} />
                  <div>
                    <div className="text-[14px] text-fg">{r.title}</div>
                    <div className="mt-2 flex items-center gap-2 font-mono text-[11px] text-fg-dim">
                      <img src={r.av} alt="" className="!size-4 rounded-full" />
                      <span>{r.owner}</span>
                      <span>·</span>
                      <a href="#" className="hover:text-cyan">
                        {r.linkLabel}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">
                  {r.status === "done" ? "Done" : r.status === "in-progress" ? "In progress" : "To do"}
                </div>
                <div className="mt-1 font-mono text-[12px] text-fg-muted">{r.due}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Detection() {
  return (
    <Section id="detection" eyebrow="09 — Detection" title="How we found out">
      <p>
        The fault was caught by our standing alert{" "}
        <code className="font-mono text-fg">auth-api · 5xx-rate {">"} 2%</code>. First
        customer-facing failure landed in our log pipeline at{" "}
        <strong className="text-fg">14:19:42</strong>; the alert evaluated the next 5-second
        window and fired at <strong className="text-fg">14:19:48</strong>.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-6 border-y border-line py-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">
            Time to detect
          </div>
          <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter text-fg">
            4m 12s
          </div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">
            Q1 SEV0 median
          </div>
          <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter text-fg-muted">
            6m 18s
          </div>
        </div>
      </div>

      <p className="mt-6">
        This incident landed below median because the 5xx rate alert is well-tuned. The slower
        part of detection was identifying the pool exhaustion as the proximate cause — that took
        an additional 2m 56s after the page.
      </p>
    </Section>
  );
}

function LessonsLearned() {
  const lessons = [
    {
      title: "Connection pools are stateful infrastructure.",
      body:
        "We treat them like cattle, but each pool is a small piece of routing state that has to converge after a topology change. A 5-minute TTL was fine when our deploys rotated pools every 30 minutes; with stable, long-lived deploys, we'd inadvertently increased our failover blast radius by 10×. The default has changed to 30s with mandatory health-check-on-borrow.",
    },
    {
      title: "Replica lag thresholds drift with traffic.",
      body:
        "Our 5s threshold was a conservative number we set when traffic was a tenth of today's. Lag-aware alerts should be a function of traffic, not a static number. We're rolling out adaptive thresholds for the top 10 SLO-bearing alerts.",
    },
    {
      title: "Runbooks rot silently.",
      body:
        "A runbook that hasn't been executed in a year is a liability. We're scheduling quarterly fire-drills for our 5 highest-impact runbooks (failover, rollback, KV namespace flush, cert renewal, key leak), each one signed off by a different on-call engineer.",
    },
    {
      title: "Customer comms templates are code.",
      body:
        "They need code review, a living style guide, and an automated check that the comms template referenced by an active incident matches the incident's current state. We're adding a Storybook-style preview of every template against synthetic incident states.",
    },
  ];
  return (
    <Section id="lessons" eyebrow="10 — Lessons" title="What we're taking away">
      <div className="mt-2 space-y-8">
        {lessons.map((l) => (
          <div key={l.title}>
            <h3 className="text-[16px] font-semibold tracking-tight text-fg">{l.title}</h3>
            <p className="mt-3">{l.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Comments() {
  const cs = [
    {
      who: "chronark",
      av: AV.chronark,
      ts: "10 days ago",
      body: (
        <>
          Great write-up. The buffer-pool warmth gate is the right long-term fix — until we have
          it, can we add a runtime warning that paging is rate-limited at the Twilio side? I want
          our oncall to *know* if a backup is in play.
        </>
      ),
    },
    {
      who: "ogzhanolguncu",
      av: AV.ogzhan,
      ts: "10 days ago",
      body: (
        <>
          Confirming the runbook update is merged (
          <a href="#" className="text-cyan hover:underline">
            PR #4226
          </a>
          ). Ran through it end-to-end with imeyer last Friday — worked first try. Will book the
          Q3 fire-drill at the next ops sync.
        </>
      ),
    },
    {
      who: "Flo4604",
      av: AV.flo,
      ts: "8 days ago",
      body: (
        <>
          One thing not in the doc: the new primary spent ~4 minutes refilling its TLS session
          cache after promotion. Not on the critical path here, but it's an artifact we should
          keep an eye on. Filed{" "}
          <a href="#" className="text-cyan hover:underline">
            SUP-2218
          </a>
          .
        </>
      ),
    },
    {
      who: "perkinsjr",
      av: AV.perkinsjr,
      ts: "4 days ago",
      body: (
        <>
          Updating the post: action #6 (Twilio overflow) shifts to in-progress because Andreas has
          the backup-paging spec drafted. ETA Friday. Tagging the doc as v3.
        </>
      ),
    },
  ];
  return (
    <section className="mb-14 mt-16">
      <div className="mb-8">
        <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">
          Discussion
        </div>
        <h2 className="mt-2 text-[24px] font-semibold tracking-tighter">
          Comments
          <span className="ml-3 font-mono text-[12px] font-normal text-fg-dim">
            {cs.length} threaded
          </span>
        </h2>
      </div>

      <div className="space-y-6">
        {cs.map((c, i) => (
          <div key={i} className="flex gap-4 border-t border-line pt-6 first:border-t-0 first:pt-0">
            <img src={c.av} alt={c.who} className="!size-8 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <span className="text-[14px] font-medium text-fg">{c.who}</span>
                <span className="font-mono text-[11px] text-fg-dim">{c.ts}</span>
              </div>
              <div className="mt-2 text-[14px] leading-relaxed text-fg-muted">{c.body}</div>
              <div className="mt-3 flex items-center gap-3 font-mono text-[11px] text-fg-dim">
                <button className="hover:text-fg">Reply</button>
                <span>·</span>
                <button className="hover:text-fg">Upvote (4)</button>
                <span>·</span>
                <button className="hover:text-fg">Resolve</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t border-line pt-6">
        <div className="flex items-center gap-3">
          <img src={AV.michael} alt="me" className="!size-7 rounded-full" />
          <span className="text-[13px] text-fg-muted">
            Comment as <strong className="text-fg">imeyer</strong>
          </span>
        </div>
        <textarea
          rows={3}
          placeholder="Write a comment · supports markdown · @mentions"
          className="mt-3 w-full resize-none rounded-lg border border-line-strong bg-surface px-4 py-3 text-[14px] text-fg placeholder:text-fg-dim focus:border-cyan/40 focus:outline-none"
        />
        <div className="mt-3 flex items-center justify-end">
          <button className="rounded-md border border-cyan bg-cyan px-4 py-1.5 text-[13px] font-semibold text-canvas hover:bg-cyan/90">
            Comment
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
      <div className="flex flex-wrap items-center gap-3">
        <button className="rounded-md border border-green/40 bg-green/[0.04] px-4 py-2 text-[13px] font-semibold text-green hover:bg-green/[0.08]">
          Mark as reviewed
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] hover:bg-surface-2">
          Schedule retro
        </button>
        <Link
          to="/v2/incidents"
          className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] hover:bg-surface-2"
        >
          All incidents
        </Link>
      </div>
      <div className="font-mono text-[11px] text-fg-dim">
        Last viewed 4m ago by 3 people
      </div>
    </footer>
  );
}
