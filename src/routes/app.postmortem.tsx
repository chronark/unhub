import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/postmortem")({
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
    <>
      <Header />
      <MetadataBar />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_220px]">
        <article className="min-w-0">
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
        </article>
        <aside className="hidden lg:block">
          <Toc />
        </aside>
      </div>
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-3">
      <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
        <Link to="/app">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/app/incidents">Incidents</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">inc-2138 · postmortem</span>
      </div>
      <h1 className="mt-2 text-[32px] font-semibold leading-[1.05] tracking-tighter">
        prod-postgres-iad failover
      </h1>
      <p className="mt-2 text-[13.5px] text-fg-muted">
        Postmortem · how Unkey handled a 47-minute primary database failover that affected{" "}
        <strong className="text-fg">5,234 users</strong> across <strong className="text-fg">6 enterprise</strong> customers.
      </p>
    </section>
  );
}

/* =========================================================================
   METADATA BAR
   ========================================================================= */

function MetadataBar() {
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-6">
        <Meta lbl="Status" v={<span className="inline-flex items-center gap-1.5 rounded border border-green/40 bg-green/[0.06] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-green">
          <span className="size-1.5 rounded-full bg-green" /> Published
        </span>} />
        <Meta lbl="Severity" v={<span className="inline-flex items-center rounded border border-red/40 bg-red/[0.08] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-red">SEV0</span>} />
        <Meta lbl="Duration" v={<span className="mono-num text-fg">47 min</span>} />
        <Meta lbl="Impact" v={<><span className="text-red">Yes</span> · <span className="mono-num text-fg">5,234</span> <span className="text-fg-muted">users</span></>} />
        <Meta lbl="Authored by" v={
          <span className="inline-flex items-center gap-1.5">
            <img src={AV.perkinsjr} alt="perkinsjr" />
            <span className="text-fg">perkinsjr</span>
          </span>
        } />
        <Meta lbl="Reviewed by" v={
          <span className="inline-flex items-center gap-1.5">
            <img src={AV.chronark} alt="chronark" />
            <span className="text-fg">chronark</span>
          </span>
        } />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface-2/40 px-5 py-2.5 text-[11px] text-fg-muted">
        <div className="flex items-center gap-3 font-mono">
          <span>published <strong className="text-fg">11 days ago</strong></span>
          <span className="text-fg-dim">·</span>
          <span>last edited <strong className="text-fg">4 days ago</strong></span>
          <span className="text-fg-dim">·</span>
          <span>5 min read</span>
          <span className="text-fg-dim">·</span>
          <span>v3 (revisions)</span>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Edit</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Comment</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Subscribe</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⎙ Print</button>
        </div>
      </div>
    </section>
  );
}

function Meta({ lbl, v }: { lbl: string; v: React.ReactNode }) {
  return (
    <div className="bg-surface px-4 py-3">
      <div className="font-mono text-[9.5px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className="mt-1 text-[12.5px]">{v}</div>
    </div>
  );
}

/* =========================================================================
   TOC
   ========================================================================= */

function Toc() {
  const items = [
    ["summary", "Summary"],
    ["impact", "Customer impact"],
    ["timeline", "Timeline"],
    ["root-cause", "Root cause"],
    ["went-well", "What went well"],
    ["didnt-go-well", "What didn't go well"],
    ["lucky", "Lucky / unlucky"],
    ["actions", "Action items"],
    ["detection", "Detection"],
    ["lessons", "Lessons learned"],
  ];
  return (
    <div className="sticky top-6 rounded-xl border border-line bg-surface px-4 py-3">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Table of contents</div>
      <ul className="mt-2 space-y-1 text-[11.5px]">
        {items.map(([id, l]) => (
          <li key={id}>
            <a href={`#${id}`} className="block rounded px-1.5 py-1 text-fg-muted hover:bg-surface-2 hover:text-fg">
              {l}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-3 border-t border-line pt-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Reactions</div>
        <div className="mt-2 flex flex-wrap gap-1">
          {[
            { e: "🙏", n: 12 },
            { e: "💯", n: 8 },
            { e: "🔥", n: 5 },
            { e: "🧠", n: 4 },
          ].map((r) => (
            <button key={r.e} className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:bg-surface">
              <span>{r.e}</span>
              <span className="mono-num">{r.n}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SECTIONS
   ========================================================================= */

function Section({ id, title, n, children }: { id: string; title: string; n: number; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-8 scroll-mt-6">
      <div className="mb-3 flex items-baseline gap-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-fg-dim">{String(n).padStart(2, "0")}</span>
        <h2 className="text-[20px] font-semibold tracking-tighter">{title}</h2>
        <a href={`#${id}`} className="text-fg-dim hover:text-fg" title={`#${id}`}>#</a>
      </div>
      <div className="prose-incident text-[13.5px] leading-relaxed text-fg-muted">{children}</div>
    </section>
  );
}

function Summary() {
  return (
    <Section id="summary" title="Summary" n={1}>
      <p>
        On <strong className="text-fg">2026-04-17 at 14:18 UTC</strong>, the primary instance of our{" "}
        <code className="font-mono text-fg">prod-postgres-iad</code> cluster experienced a hardware
        fault on the underlying NVMe device. The cluster's automatic-failover controller detected the
        fault within <strong className="text-fg">38 seconds</strong> and promoted the synchronous
        replica to primary. Replication had been running ~1.4s behind, so the failover was
        functionally seamless — but the way our auth-api held connection pools to the old primary
        caused a 47-minute period of degraded reads as pools rotated.
      </p>
      <p className="mt-3">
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
    { name: "fireworks-ai", plan: "enterprise", failed: 1842, sla: "yes" },
    { name: "cal.com", plan: "enterprise", failed: 1218, sla: "yes" },
    { name: "midday", plan: "enterprise", failed: 842, sla: "no" },
    { name: "dub", plan: "pro", failed: 512, sla: "no" },
    { name: "papermark", plan: "enterprise", failed: 412, sla: "no" },
    { name: "trigger.dev", plan: "pro", failed: 408, sla: "no" },
  ];
  return (
    <Section id="impact" title="Customer impact" n={2}>
      <p>
        The incident produced <strong className="text-fg">12,418 failed verifications</strong>{" "}
        across the 47-minute window — concentrated on the <code className="font-mono text-fg">/v1/keys.verify</code>{" "}
        endpoint. <strong className="text-fg">fireworks-ai</strong> took the largest share of the
        impact and is the only customer whose monthly SLA was breached.
      </p>
      <p className="mt-2">
        Estimated SLA-credit cost: <strong className="mono-num text-amber">$4,184</strong>.
        Estimated revenue impact (lost verifies, knock-on rate limits, downstream lambda timeouts):{" "}
        <strong className="mono-num text-amber">$8,200</strong>.
      </p>

      <div className="mt-4 overflow-hidden rounded-md border border-line bg-surface">
        <div className="grid grid-cols-[1fr_120px_120px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>customer</span>
          <span>plan</span>
          <span className="text-right">failed verifies</span>
          <span className="text-right">sla hit</span>
        </div>
        {cs.map((c) => (
          <div key={c.name} className="grid grid-cols-[1fr_120px_120px_80px] items-center gap-3 border-t border-line px-4 py-2 text-[12px]">
            <span className="text-fg">{c.name}</span>
            <span className={`font-mono text-[10.5px] ${c.plan === "enterprise" ? "text-cyan" : "text-fg-muted"}`}>{c.plan}</span>
            <span className="mono-num text-right text-red">{c.failed.toLocaleString()}</span>
            <span className={`text-right font-mono text-[10.5px] ${c.sla === "yes" ? "text-red" : "text-fg-dim"}`}>{c.sla}</span>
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
    <Section id="timeline" title="Timeline" n={3}>
      <p>All times in UTC. <strong className="text-fg">Detection at 14:19:48</strong>, <strong className="text-fg">resolved at 15:05:42</strong>.</p>
      <div className="mt-4 overflow-hidden rounded-md border border-line bg-surface">
        <div className="grid grid-cols-[100px_1fr_140px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>time</span>
          <span>event</span>
          <span>who</span>
        </div>
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[100px_1fr_140px] items-baseline gap-3 border-t border-line px-4 py-2 text-[12px]">
            <span className="mono-num font-mono text-[11px] text-fg-dim">{r.t}</span>
            <span className="text-fg-muted">{r.ev}</span>
            <span className="font-mono text-[11px] text-fg">{r.who}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function RootCause() {
  return (
    <Section id="root-cause" title="Root cause" n={4}>
      <p>
        The hardware fault was the trigger, but it should not have produced a 47-minute customer
        impact. The actual root cause was a stale assumption in the auth-api's connection pool
        configuration: <strong className="text-fg">pools were configured with a 5-minute idle TTL</strong>{" "}
        and no health-check on borrow, so connections to the old primary continued to be handed out
        long after the new primary had been promoted.
      </p>
      <p className="mt-3">
        Additionally, an old SQL migration introduced 11 months ago added an <code className="font-mono text-fg">ON CONFLICT DO UPDATE</code>{" "}
        clause that takes a row-level lock — innocuous in normal operation, but during the post-failover
        replay it amplified the read pressure as the new primary was warming caches:
      </p>

      <pre className="mt-3 overflow-x-auto rounded-md border border-line bg-canvas/60 px-4 py-3 font-mono text-[11.5px] leading-relaxed text-fg">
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

      <p className="mt-3">
        With ~12k verifies/sec and a cold buffer pool, the cumulative lock pressure dragged the new
        primary's median write latency from 0.4ms → 14ms for the first 7 minutes after promotion. The
        connection pools amplified this: stale connections to the old primary returned timeouts; new
        connections to the warm primary saw elevated lock waits.
      </p>
      <p className="mt-3">
        The fix shipped within the same incident window was twofold: <strong className="text-fg">aggressive
        pool rotation</strong> (5min TTL → 30s, force health-check on borrow) and a runtime knob to
        skip the <code className="font-mono text-fg">ON CONFLICT</code> branch when the upstream
        signal "warming" is set on the database side.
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
    <Section id="went-well" title="What went well" n={5}>
      <ul className="mt-2 space-y-2">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2.5">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-green" />
            <span>{i}</span>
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
    <Section id="didnt-go-well" title="What didn't go well" n={6}>
      <ul className="mt-2 space-y-2">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2.5">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-red" />
            <span>{i}</span>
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
    <Section id="lucky" title="Lucky / unlucky" n={7}>
      <div className="mt-2 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-md border border-green/25 bg-green/[0.03] px-4 py-3">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-green">lucky</div>
          <ul className="space-y-2 text-[12.5px]">
            {lucky.map((i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-green" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-md border border-amber/25 bg-amber/[0.03] px-4 py-3">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-amber">unlucky</div>
          <ul className="space-y-2 text-[12.5px]">
            {unlucky.map((i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-amber" />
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
    <Section id="actions" title="Action items" n={8}>
      <p>
        10 actions opened from this postmortem · <strong className="text-green">3 done</strong> ·{" "}
        <strong className="text-amber">4 in progress</strong> · <strong className="text-fg-muted">3 to do</strong>
      </p>
      <div className="mt-4 overflow-hidden rounded-md border border-line bg-surface">
        <div className="grid grid-cols-[1fr_140px_100px_120px_120px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>action</span>
          <span>owner</span>
          <span>status</span>
          <span>due</span>
          <span>link</span>
        </div>
        {rows.map((r, i) => {
          const stCls =
            r.status === "done" ? "text-green border-green/30 bg-green/[0.04]" :
            r.status === "in-progress" ? "text-amber border-amber/30 bg-amber/[0.04]" :
            "text-fg-muted border-line-strong bg-surface-2";
          return (
            <div key={i} className="grid grid-cols-[1fr_140px_100px_120px_120px] items-center gap-3 border-t border-line px-4 py-2 text-[12px]">
              <span className="text-fg">{r.title}</span>
              <span className="flex items-center gap-1.5">
                <img src={r.av} alt={r.owner} />
                <span className="text-fg-muted">{r.owner}</span>
              </span>
              <span className={`inline-flex w-fit items-center rounded border px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider ${stCls}`}>
                {r.status}
              </span>
              <span className="font-mono text-[11px] text-fg-muted">{r.due}</span>
              <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-cyan">{r.linkLabel} ↗</a>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Detection() {
  return (
    <Section id="detection" title="Detection" n={9}>
      <p>
        The fault was caught by our standing alert <code className="font-mono text-fg">auth-api · 5xx-rate {">"} 2%</code>.
        First customer-facing failure landed in our log pipeline at <strong className="text-fg">14:19:42</strong>;
        the alert evaluated the next 5-second window and fired at <strong className="text-fg">14:19:48</strong>.
      </p>
      <p className="mt-3">
        Time-to-detect: <strong className="mono-num text-fg">4m 12s</strong> from the underlying disk fault.
        Median TTD for SEV0 incidents in Q1 was 6m 18s · this incident landed below median because the
        5xx rate alert is well-tuned. The slower part of detection was identifying the pool exhaustion
        as the proximate cause — that took an additional 2m 56s after the page.
      </p>
    </Section>
  );
}

function LessonsLearned() {
  return (
    <Section id="lessons" title="Lessons learned" n={10}>
      <p>
        <strong className="text-fg">Connection pools are stateful infrastructure.</strong> We treat
        them like cattle, but each pool is a small piece of routing state that has to converge after
        a topology change. A 5-minute TTL was fine when our deploys rotated pools every 30 minutes;
        with stable, long-lived deploys, we'd inadvertently increased our failover blast radius by
        10×. The default has changed to 30s with mandatory health-check-on-borrow.
      </p>
      <p className="mt-3">
        <strong className="text-fg">Replica lag thresholds drift with traffic.</strong> Our 5s
        threshold was a conservative number we set when traffic was a tenth of today's. Lag-aware
        alerts should be a function of traffic, not a static number. We're rolling out adaptive
        thresholds for the top 10 SLO-bearing alerts.
      </p>
      <p className="mt-3">
        <strong className="text-fg">Runbooks rot silently.</strong> A runbook that hasn't been
        executed in a year is a liability. We're scheduling quarterly fire-drills for our 5
        highest-impact runbooks (failover, rollback, KV namespace flush, cert renewal, key leak),
        each one signed off by a different on-call engineer.
      </p>
      <p className="mt-3">
        <strong className="text-fg">Customer comms templates are code.</strong> They need code review,
        a living style guide, and an automated check that the comms template referenced by an active
        incident matches the incident's current state. We're adding a Storybook-style preview of every
        template against synthetic incident states.
      </p>
    </Section>
  );
}

function Comments() {
  const cs = [
    {
      who: "chronark", av: AV.chronark, ts: "10 days ago",
      body: <>Great write-up. The buffer-pool warmth gate is the right long-term fix — until we have it, can we add a runtime warning that paging is rate-limited at the Twilio side? I want our oncall to *know* if a backup is in play.</>,
    },
    {
      who: "ogzhanolguncu", av: AV.ogzhan, ts: "10 days ago",
      body: <>Confirming the runbook update is merged (<a href="#" className="text-cyan hover:underline">PR #4226</a>). Ran through it end-to-end with imeyer last Friday — worked first try. Will book the Q3 fire-drill at the next ops sync.</>,
    },
    {
      who: "Flo4604", av: AV.flo, ts: "8 days ago",
      body: <>One thing not in the doc: the new primary spent ~4 minutes refilling its TLS session cache after promotion. Not on the critical path here, but it's an artifact we should keep an eye on. Filed <a href="#" className="text-cyan hover:underline">SUP-2218</a>.</>,
    },
    {
      who: "perkinsjr", av: AV.perkinsjr, ts: "4 days ago",
      body: <>Updating the post: action #6 (Twilio overflow) shifts to in-progress because Andreas has the backup-paging spec drafted. ETA Friday. Tagging the doc as v3.</>,
    },
  ];
  return (
    <section className="mb-8 mt-10">
      <div className="mb-3 flex items-baseline gap-3">
        <h2 className="text-[18px] font-semibold tracking-tighter">Comments</h2>
        <span className="font-mono text-[11px] text-fg-dim">{cs.length} threaded</span>
      </div>
      <div className="space-y-3">
        {cs.map((c, i) => (
          <div key={i} className="flex gap-3">
            <img src={c.av} alt={c.who} className="!size-7" />
            <div className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-4 py-3">
              <div className="flex items-baseline gap-2">
                <span className="text-[12.5px] font-medium text-fg">{c.who}</span>
                <span className="font-mono text-[10px] text-fg-dim">{c.ts}</span>
              </div>
              <div className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">{c.body}</div>
              <div className="mt-2 flex items-center gap-1 font-mono text-[10px] text-fg-dim">
                <button className="rounded px-1.5 py-0.5 hover:bg-surface-2 hover:text-fg">↩ reply</button>
                <button className="rounded px-1.5 py-0.5 hover:bg-surface-2 hover:text-fg">▲ 4</button>
                <button className="rounded px-1.5 py-0.5 hover:bg-surface-2 hover:text-fg">… resolve</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-line bg-surface px-4 py-3">
        <div className="flex items-center gap-2">
          <img src={AV.michael} alt="me" className="!size-6" />
          <span className="text-[12px] text-fg-muted">comment as <strong className="text-fg">imeyer</strong></span>
        </div>
        <textarea
          rows={3}
          placeholder="Write a comment · supports markdown · @mentions · :emoji:"
          className="mt-2 w-full resize-none rounded-md border border-line-strong bg-surface-2/40 px-3 py-2 text-[12.5px] text-fg placeholder:text-fg-dim focus:border-cyan/40 focus:outline-none"
        />
        <div className="mt-2 flex items-center gap-2">
          <button className="font-mono text-[10px] text-fg-dim hover:text-fg">B</button>
          <button className="font-mono text-[10px] italic text-fg-dim hover:text-fg">I</button>
          <button className="font-mono text-[10px] text-fg-dim hover:text-fg">code</button>
          <button className="font-mono text-[10px] text-fg-dim hover:text-fg">@</button>
          <button className="ml-auto rounded-md border border-cyan bg-cyan px-3 py-1 text-[11px] font-semibold text-canvas hover:bg-cyan/90">
            Comment
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
      <div className="flex flex-wrap items-center gap-2">
        <button className="rounded-md border border-green/40 bg-green/[0.04] px-3 py-1.5 text-[12px] font-semibold text-green hover:bg-green/[0.08]">
          ✓ Mark as reviewed
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
          Schedule retro
        </button>
        <Link to="/app/incidents" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
          ← All incidents
        </Link>
      </div>
      <div className="flex items-center gap-2 font-mono text-[10px] text-fg-muted">
        <span>👍 28</span>
        <span>·</span>
        <span>🙏 12</span>
        <span>·</span>
        <span>🔥 5</span>
        <span className="text-fg-dim">·</span>
        <span>last viewed 4m ago by 3 people</span>
      </div>
    </footer>
  );
}
