import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/statuspages")({
  component: StatusPagesPage,
});

function StatusPagesPage() {
  return (
    <div className="space-y-16 pb-24">
      <Header />
      <Headline />
      <PageMetadata />
      <ComponentsEditor />
      <MaintenanceBanner />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <ManualIncident />
        <SubscriberStats />
      </div>
      <RecentPublished />
      <AutoIncidentRules />
      <SubscribersTab />
      <FooterLinks />
    </div>
  );
}

/* =========================================================================
   EYEBROW
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
      {children}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-6 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Status pages</span>
      </div>
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">
            Status pages
          </h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Communicate uptime, incidents, and maintenance to customers from a
            single public page.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link
            to="/status"
            className="rounded-md border border-line-strong bg-surface px-4 py-2.5 text-[13px] font-medium hover:bg-surface-2"
          >
            Open status.unkey.com
          </Link>
          <button className="rounded-md border border-fg bg-fg px-4 py-2.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Post update
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HEADLINE INSIGHT + HERO STATS
   ========================================================================= */

function Headline() {
  return (
    <section>
      <Eyebrow>At a glance</Eyebrow>
      <div className="mt-4 flex items-baseline gap-3">
        <span className="size-3 self-center rounded-full bg-green" />
        <h2 className="text-[28px] font-semibold leading-tight tracking-tighter">
          All systems operational
        </h2>
      </div>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-fg-muted">
        One scheduled maintenance window is queued for Apr 30. The
        ap-south-1 region is currently degraded but customer impact is
        minimal.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-3">
        <HeroStat
          label="Subscribers"
          value="47,212"
          sub="across 6 channels"
        />
        <HeroStat
          label="Components live"
          value="13"
          sub="12 operational, 1 degraded"
          accent="green"
        />
        <HeroStat
          label="Email delivery"
          value="99.94%"
          sub="rolling 30 days"
        />
      </div>
    </section>
  );
}

function HeroStat({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  accent?: "green" | "amber" | "red" | "cyan";
}) {
  return (
    <div>
      <Eyebrow>{label}</Eyebrow>
      <div
        className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter"
        style={accent ? { color: `var(--color-${accent})` } : undefined}
      >
        {value}
      </div>
      <div className="mt-3 text-[13px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   PAGE METADATA
   ========================================================================= */

function PageMetadata() {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Page</Eyebrow>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
            Domain & branding
          </h2>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
          Edit
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        <Meta label="Domain" value="status.unkey.com" mono link />
        <Meta label="Language" value="English (en-US)" />
        <Meta label="Theme" value="Dark · default" />
        <Meta label="Branding" value="logo.svg · 24 KB" />
      </div>

      <p className="mt-10 text-[13px] text-fg-muted">
        SSL <span className="text-green">Let&apos;s Encrypt R3</span> is
        valid; certificate auto-rotates in 67 days. DNS{" "}
        <span className="font-mono text-fg">CNAME unkey-statuspage.vercel.app</span>.
      </p>
    </section>
  );
}

function Meta({
  label,
  value,
  mono,
  link,
}: {
  label: string;
  value: string;
  mono?: boolean;
  link?: boolean;
}) {
  return (
    <div>
      <Eyebrow>{label}</Eyebrow>
      <div
        className={`mt-2 text-[15px] ${mono ? "font-mono" : ""} ${link ? "text-cyan" : "text-fg"}`}
      >
        {value}
      </div>
    </div>
  );
}

/* =========================================================================
   COMPONENTS EDITOR
   ========================================================================= */

type CompStatus = "operational" | "degraded" | "down" | "maintenance";

const COMPS: Array<{
  name: string;
  group: "API" | "Dashboard" | "Regions" | "Storage";
  status: CompStatus;
  uptime: string;
  publicUptime: boolean;
  detail?: string;
}> = [
  { name: "API", group: "API", status: "operational", uptime: "99.97%", publicUptime: true, detail: "api.unkey.com" },
  { name: "Key verification", group: "API", status: "operational", uptime: "99.98%", publicUptime: true },
  { name: "Gateway / Firewall", group: "API", status: "operational", uptime: "99.99%", publicUptime: true },
  { name: "Webhook delivery", group: "API", status: "operational", uptime: "99.94%", publicUptime: true },
  { name: "Dashboard", group: "Dashboard", status: "operational", uptime: "100%", publicUptime: true, detail: "app.unkey.com" },
  { name: "Build / deploy infrastructure", group: "Dashboard", status: "operational", uptime: "99.96%", publicUptime: true },
  { name: "KV stores", group: "Storage", status: "operational", uptime: "99.99%", publicUptime: true },
  { name: "Databases", group: "Storage", status: "operational", uptime: "99.97%", publicUptime: true },
  { name: "Log drains", group: "Storage", status: "operational", uptime: "99.92%", publicUptime: true },
  { name: "Region · us-east-1 (iad1)", group: "Regions", status: "operational", uptime: "99.99%", publicUptime: true },
  { name: "Region · eu-west-1 (lhr1)", group: "Regions", status: "operational", uptime: "99.98%", publicUptime: true },
  { name: "Region · ap-south-1 (bom1)", group: "Regions", status: "degraded", uptime: "99.84%", publicUptime: true },
  { name: "Region · sa-east-1 (gru1)", group: "Regions", status: "operational", uptime: "99.97%", publicUptime: false },
];

function ComponentsEditor() {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Components</Eyebrow>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
            13 components in 4 groups
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            Drag to reorder, click a row to edit.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
            Add group
          </button>
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">
            Component
          </button>
        </div>
      </div>

      <div className="mt-8">
        <div className="grid grid-cols-[1fr_120px_140px_80px_80px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
          <span>Name</span>
          <span>Group</span>
          <span>Status</span>
          <span className="text-right">Uptime</span>
          <span className="text-right">Public</span>
        </div>
        {COMPS.map((c, i) => (
          <CompRow key={i} c={c} />
        ))}
      </div>
    </section>
  );
}

function CompRow({ c }: { c: (typeof COMPS)[number] }) {
  const m: Record<CompStatus, { lbl: string; cls: string; dot: string }> = {
    operational: { lbl: "Operational", cls: "text-green", dot: "bg-green" },
    degraded: { lbl: "Degraded", cls: "text-amber", dot: "bg-amber" },
    down: { lbl: "Outage", cls: "text-red", dot: "bg-red" },
    maintenance: { lbl: "Maintenance", cls: "text-amber", dot: "bg-amber" },
  };
  const s = m[c.status];
  return (
    <div className="grid grid-cols-[1fr_120px_140px_80px_80px] items-center gap-6 border-b border-line py-4 text-[14px] hover:bg-surface/40">
      <div className="min-w-0">
        <div className="truncate text-fg">{c.name}</div>
        {c.detail && (
          <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">
            {c.detail}
          </div>
        )}
      </div>
      <span className="font-mono text-[12px] text-fg-muted">{c.group}</span>
      <span className={`inline-flex items-center gap-2 text-[13px] ${s.cls}`}>
        <span className={`size-2 rounded-full ${s.dot}`} />
        {s.lbl}
      </span>
      <span className="mono-num text-right text-[13px] text-fg-muted">
        {c.uptime}
      </span>
      <span className="text-right">
        <span
          className={`relative inline-flex h-4 w-7 items-center rounded-full p-px ${
            c.publicUptime ? "bg-cyan" : "bg-line-strong"
          }`}
        >
          <span
            className={`block size-3 rounded-full bg-white transition-transform ${c.publicUptime ? "translate-x-3" : ""}`}
          />
        </span>
      </span>
    </div>
  );
}

/* =========================================================================
   MAINTENANCE BANNER
   ========================================================================= */

function MaintenanceBanner() {
  return (
    <section>
      <Eyebrow>Scheduled maintenance</Eyebrow>
      <div className="mt-4 flex items-baseline gap-3">
        <span className="size-2.5 self-center rounded-full bg-amber" />
        <h2 className="text-[24px] font-semibold tracking-tight">
          Database failover drill
        </h2>
        <span className="font-mono text-[13px] text-amber">
          Apr 30 · 02:00 UTC
        </span>
      </div>
      <p className="mt-3 max-w-2xl text-[14px] text-fg-muted">
        A 30-minute window. No customer impact expected.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="space-y-5">
          <Eyebrow>Window</Eyebrow>
          <Field
            label="Affected components"
            value="Databases · us-east-1 (iad1)"
          />
          <Field label="Window" value="Apr 30 02:00 → 02:30 UTC" mono />
          <Field label="Impact" value="No customer impact expected" />
          <Field label="Audience" value="Public + customer-tier email" />
          <div className="pt-4">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
              Edit window
            </button>
            <button className="ml-2 text-[12px] text-fg-muted hover:text-fg">
              Cancel
            </button>
          </div>
        </div>

        <div>
          <Eyebrow>Draft message</Eyebrow>
          <textarea
            className="mt-4 h-[160px] w-full resize-none rounded-md border border-line bg-surface px-4 py-3 font-mono text-[13px] leading-relaxed text-fg placeholder:text-fg-dim focus:border-line-strong focus:outline-none"
            defaultValue="We will perform a planned database failover drill on prod-postgres-iad. Traffic will be auto-routed to the standby. No customer impact is expected. Verification latency may be slightly elevated for ~2 minutes during the cutover."
          />
          <div className="mt-4 flex items-center gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
              Preview public
            </button>
            <button className="ml-auto rounded-md border border-fg bg-fg px-4 py-1.5 text-[12px] font-semibold text-canvas">
              Schedule
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
      <span className="text-[13px] text-fg-muted">{label}</span>
      <span className={mono ? "font-mono text-[13px] text-fg" : "text-[14px] text-fg"}>
        {value}
      </span>
    </div>
  );
}

/* =========================================================================
   MANUAL INCIDENT POSTING
   ========================================================================= */

function ManualIncident() {
  return (
    <div>
      <Eyebrow>New incident</Eyebrow>
      <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
        Post a manual update
      </h2>
      <p className="mt-2 text-[14px] text-fg-muted">
        Customer-facing update on the public page.
      </p>

      <div className="mt-8 space-y-8">
        <div>
          <Eyebrow>Severity</Eyebrow>
          <div className="mt-3 grid grid-cols-4 gap-2 font-mono text-[12px]">
            {[
              ["P0 · Down", "red"],
              ["P1 · Major", "amber"],
              ["P2 · Minor", "amber"],
              ["P3 · Info", "muted"],
            ].map(([l, t], i) => (
              <button
                key={i}
                className={`rounded-md border px-2.5 py-2 text-center ${
                  t === "red"
                    ? "border-red/30 text-red hover:bg-red/[0.06]"
                    : t === "amber"
                      ? "border-amber/30 text-amber hover:bg-amber/[0.06]"
                      : "border-line-strong text-fg-muted hover:bg-surface"
                } ${i === 1 ? "bg-amber/[0.08]" : ""}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div>
          <Eyebrow>Affected components</Eyebrow>
          <div className="mt-3 flex flex-wrap gap-2">
            {["API", "Webhook delivery", "Region · iad1", "Databases"].map(
              (c, i) => (
                <span
                  key={c}
                  className={`rounded-full border px-3 py-1 font-mono text-[12px] ${
                    i < 2
                      ? "border-amber/40 text-amber"
                      : "border-line text-fg-muted hover:border-line-strong"
                  }`}
                >
                  {i < 2 ? "✓ " : "+ "}
                  {c}
                </span>
              ),
            )}
          </div>
        </div>

        <div>
          <Eyebrow>Message</Eyebrow>
          <textarea
            rows={5}
            placeholder="What happened, who is affected, what we're doing…"
            className="mt-3 w-full resize-none rounded-md border border-line bg-surface px-4 py-3 font-mono text-[13px] leading-relaxed text-fg placeholder:text-fg-dim focus:border-line-strong focus:outline-none"
          />
        </div>

        <div>
          <Eyebrow>Audience</Eyebrow>
          <div className="mt-3 flex gap-1 rounded-md border border-line bg-surface p-1 font-mono text-[12px]">
            {[
              ["public", true],
              ["internal", false],
              ["customer · enterprise", false],
              ["customer · all", false],
            ].map(([l, on], i) => (
              <button
                key={i}
                className={`flex-1 rounded px-2 py-1.5 ${on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
              >
                {l as string}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-4">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">
            Save draft
          </button>
          <span className="ml-auto text-[12px] text-fg-muted">
            Notify <span className="mono-num text-fg">47,212</span> subscribers
          </span>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas">
            Post update
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SUBSCRIBER MINI-STATS
   ========================================================================= */

function SubscriberStats() {
  const items = [
    { lbl: "Email", v: "47,212", color: "fg" },
    { lbl: "RSS / Atom", v: "8,217", color: "amber" },
    { lbl: "Webhook", v: "412", color: "cyan" },
    { lbl: "SMS · Pro+", v: "12", color: "purple" },
    { lbl: "Slack apps", v: "184", color: "blue" },
    { lbl: "Microsoft Teams", v: "32", color: "blue" },
  ];
  return (
    <div>
      <Eyebrow>Channels</Eyebrow>
      <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
        Where subscribers listen
      </h2>
      <p className="mt-2 text-[14px] text-fg-muted">
        Last delivery 2 minutes ago.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-7">
        {items.map((it) => (
          <div key={it.lbl}>
            <Eyebrow>{it.lbl}</Eyebrow>
            <div
              className="mono-num mt-2 text-[24px] font-semibold tracking-tighter"
              style={{
                color:
                  it.color === "fg" ? undefined : `var(--color-${it.color})`,
              }}
            >
              {it.v}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-line pt-5 text-[13px] text-fg-muted">
        <span>
          Email delivery <span className="text-fg">99.94%</span> over 30d
        </span>
        <button className="text-fg-muted hover:text-fg">Send test</button>
      </div>
    </div>
  );
}

/* =========================================================================
   RECENT PUBLISHED INCIDENTS
   ========================================================================= */

const RECENT: Array<{ id: string; title: string; status: string; date: string; sev: "P0" | "P1" | "P2" | "P3"; views: string }> = [
  { id: "inc_2147", title: "Brief Gateway false-positive on /v1/keys.verify", status: "Resolved", date: "Apr 28 14:22 UTC", sev: "P2", views: "3.4k" },
  { id: "inc_2143", title: "Webhook delivery delayed for ~14 minutes", status: "Resolved", date: "Apr 22 08:24 UTC", sev: "P2", views: "2.8k" },
  { id: "inc_2138", title: "ap-south-1 region intermittent connectivity", status: "Resolved", date: "Apr 19 11:42 UTC", sev: "P1", views: "5.1k" },
  { id: "inc_2129", title: "Brief dashboard outage during deploy", status: "Resolved", date: "Apr 13 17:22 UTC", sev: "P3", views: "1.2k" },
  { id: "inc_2118", title: "Database failover · prod-postgres-iad to backup", status: "Resolved", date: "Apr 4 02:42 UTC", sev: "P1", views: "4.2k" },
];

function RecentPublished() {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>History</Eyebrow>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
            Recently published
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            Last 30 days on the public timeline.
          </p>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
          Full history
        </a>
      </div>

      <div className="mt-8">
        <div className="grid grid-cols-[60px_1fr_120px_80px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
          <span>Sev</span>
          <span>Incident</span>
          <span>Status</span>
          <span className="text-right">Views</span>
        </div>
        {RECENT.map((r) => (
          <div
            key={r.id}
            className="grid grid-cols-[60px_1fr_120px_80px] items-center gap-6 border-b border-line py-5 text-[14px] hover:bg-surface/40"
          >
            <span
              className={`font-mono text-[13px] ${
                r.sev === "P0"
                  ? "text-red"
                  : r.sev === "P1"
                    ? "text-amber"
                    : "text-fg-muted"
              }`}
            >
              {r.sev}
            </span>
            <div className="min-w-0">
              <Link to="/status" className="block truncate text-fg hover:underline">
                {r.title}
              </Link>
              <div className="mt-1 font-mono text-[11px] text-fg-dim">
                {r.id} · {r.date}
              </div>
            </div>
            <span className="text-[13px] text-green">{r.status}</span>
            <span className="mono-num text-right text-[12px] text-fg-muted">
              {r.views}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   AUTO-INCIDENT POSTING RULES
   ========================================================================= */

function AutoIncidentRules() {
  const rules = [
    { name: "P0 alert → public incident", sev: "P0", on: true, fired: 1, template: "We are investigating an issue with {{components}}." },
    { name: "Synthetic failure → public incident", sev: "P1", on: true, fired: 0, template: "We are seeing elevated error rates on {{component}}." },
    { name: "Webhook delivery SLO breach", sev: "P2", on: false, fired: 0, template: "Webhook delivery is experiencing delays." },
    { name: "Region failover engaged", sev: "P1", on: true, fired: 0, template: "Traffic for {{region}} has been auto-routed for resilience." },
  ];
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Automation</Eyebrow>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
            Auto-incident posting
          </h2>
          <p className="mt-2 max-w-xl text-[14px] text-fg-muted">
            Auto-create public posts when matching alerts fire.
          </p>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
          New rule
        </button>
      </div>

      <div className="mt-8">
        <div className="grid grid-cols-[60px_1fr_90px_60px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
          <span>Sev</span>
          <span>Rule</span>
          <span className="text-right">7d fires</span>
          <span className="text-right">On</span>
        </div>
        {rules.map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-[60px_1fr_90px_60px] items-center gap-6 border-b border-line py-5 text-[14px] hover:bg-surface/40"
          >
            <span
              className={`font-mono text-[13px] ${
                r.sev === "P0"
                  ? "text-red"
                  : r.sev === "P1"
                    ? "text-amber"
                    : "text-fg-muted"
              }`}
            >
              {r.sev}
            </span>
            <div className="min-w-0">
              <div className="truncate text-fg">{r.name}</div>
              <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">
                {r.template}
              </div>
            </div>
            <span className="mono-num text-right text-[13px] text-fg-muted">
              {r.fired}
            </span>
            <span className="text-right">
              <span
                className={`relative inline-flex h-4 w-7 items-center rounded-full p-px ${
                  r.on ? "bg-cyan" : "bg-line-strong"
                }`}
              >
                <span
                  className={`block size-3 rounded-full bg-white transition-transform ${r.on ? "translate-x-3" : ""}`}
                />
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   SUBSCRIBERS TAB (table)
   ========================================================================= */

const SUBS: Array<{ contact: string; type: "email" | "RSS" | "webhook" | "SMS" | "Slack"; comps: number; subbed: string; status: "active" | "bouncing" | "paused"; lastSent: string }> = [
  { contact: "andreas@unkey.com", type: "email", comps: 13, subbed: "Mar 12, 2025", status: "active", lastSent: "2m ago" },
  { contact: "ops@fireworks.ai", type: "email", comps: 7, subbed: "Aug 04, 2025", status: "active", lastSent: "2m ago" },
  { contact: "https://hooks.slack.com/services/T01…", type: "Slack", comps: 13, subbed: "Jan 18, 2025", status: "active", lastSent: "2m ago" },
  { contact: "https://api.cal.com/v1/webhooks/status", type: "webhook", comps: 13, subbed: "Sep 02, 2025", status: "active", lastSent: "12m ago" },
  { contact: "alerts@papermark.io", type: "email", comps: 4, subbed: "Oct 14, 2025", status: "active", lastSent: "2m ago" },
  { contact: "+1 (415) 555-0142", type: "SMS", comps: 13, subbed: "Feb 02, 2026", status: "active", lastSent: "2m ago" },
  { contact: "atom://fmts-feed", type: "RSS", comps: 13, subbed: "Dec 11, 2025", status: "active", lastSent: "—" },
  { contact: "https://hooks.dub.co/status", type: "webhook", comps: 4, subbed: "Mar 28, 2026", status: "active", lastSent: "12m ago" },
  { contact: "ssalas@midday.dev", type: "email", comps: 7, subbed: "Apr 01, 2026", status: "bouncing", lastSent: "44m ago" },
  { contact: "team@mintlify.com", type: "email", comps: 4, subbed: "Jul 22, 2025", status: "active", lastSent: "2m ago" },
  { contact: "+44 7711 555012", type: "SMS", comps: 13, subbed: "Sep 15, 2025", status: "paused", lastSent: "—" },
  { contact: "https://intercom.io/webhooks/inb_xx", type: "webhook", comps: 13, subbed: "Nov 20, 2025", status: "active", lastSent: "12m ago" },
  { contact: "platform@formbricks.com", type: "email", comps: 7, subbed: "Jan 02, 2026", status: "active", lastSent: "2m ago" },
  { contact: "https://hooks.slack.com/services/T02…", type: "Slack", comps: 13, subbed: "Apr 10, 2025", status: "active", lastSent: "2m ago" },
];

function SubscribersTab() {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Subscribers</Eyebrow>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
            Recent activity
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            Showing 14 of <span className="mono-num text-fg">56,089</span>{" "}
            across all channels.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[12px]">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-fg-muted hover:text-fg">
            Export CSV
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-fg-muted hover:text-fg">
            Send test
          </button>
        </div>
      </div>

      <div className="mt-8">
        <div className="grid grid-cols-[1fr_100px_120px_100px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
          <span>Contact</span>
          <span>Type</span>
          <span>Status</span>
          <span className="text-right">Last delivery</span>
        </div>
        <div className="max-h-[520px] overflow-y-auto">
          {SUBS.map((s, i) => (
            <SubRow key={i} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SubRow({ s }: { s: (typeof SUBS)[number] }) {
  const typeMap: Record<typeof s.type, string> = {
    email: "text-fg-muted",
    RSS: "text-amber",
    webhook: "text-cyan",
    SMS: "text-purple",
    Slack: "text-blue",
  };
  return (
    <div className="grid grid-cols-[1fr_100px_120px_100px] items-center gap-6 border-b border-line py-4 text-[13px] hover:bg-surface/40">
      <div className="min-w-0">
        <span className="block truncate font-mono text-fg">{s.contact}</span>
        <span className="mt-1 block font-mono text-[11px] text-fg-dim">
          subscribed {s.subbed} · {s.comps} components
        </span>
      </div>
      <span className={`font-mono text-[12px] ${typeMap[s.type]}`}>
        {s.type}
      </span>
      <span
        className={`text-[13px] ${
          s.status === "active"
            ? "text-green"
            : s.status === "bouncing"
              ? "text-red"
              : "text-fg-dim"
        }`}
      >
        {s.status}
      </span>
      <span className="text-right font-mono text-[12px] text-fg-dim">
        {s.lastSent}
      </span>
    </div>
  );
}

/* =========================================================================
   FOOTER LINKS
   ========================================================================= */

function FooterLinks() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[12px] text-fg-dim">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-green" />
          <span className="text-fg-muted">operational</span>
          <span className="mono-num text-fg">12</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-amber" />
          <span className="text-fg-muted">degraded</span>
          <span className="mono-num text-fg">1</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-red" />
          <span className="text-fg-muted">outage</span>
          <span className="mono-num text-fg">0</span>
        </span>
      </div>
      <Link to="/status" className="text-fg-muted hover:text-fg">
        Open status.unkey.com
      </Link>
    </div>
  );
}
