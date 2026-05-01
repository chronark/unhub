import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/statuspages")({
  component: StatusPagesPage,
});

function StatusPagesPage() {
  return (
    <>
      <Header />
      <Tabs />
      <PageMetadata />
      <ComponentsEditor />
      <MaintenanceBanner />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <ManualIncident />
        <SubscriberStats />
      </div>
      <RecentPublished />
      <AutoIncidentRules />
      <SubscribersTab />
      <FooterLinks />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Status pages</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Status pages</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="size-2 rounded-full bg-green" />
          <span className="font-mono">
            <strong className="text-fg">1</strong>
            <span className="text-fg-dim"> active page · </span>
            <Link to="/status" className="text-cyan hover:underline">
              status.unkey.com
            </Link>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-fg mono-num">47k</span>
            <span className="text-fg-dim"> subscribers</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link
          to="/status"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          ↗ Open status.unkey.com
        </Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + Post update
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   TABS
   ========================================================================= */

function Tabs() {
  const tabs = ["Active page", "Subscribers", "Templates", "Themes"];
  return (
    <div className="mb-4 flex items-center gap-1 border-b border-line text-[12px]">
      {tabs.map((t, i) => (
        <a
          key={t}
          href="#"
          className={`-mb-px border-b-2 px-3.5 py-2 ${
            i === 0
              ? "border-fg text-fg"
              : "border-transparent text-fg-muted hover:text-fg"
          }`}
        >
          {t}
        </a>
      ))}
      <span className="ml-auto font-mono text-[10px] text-fg-dim">last updated · 2m ago</span>
    </div>
  );
}

/* =========================================================================
   PAGE METADATA
   ========================================================================= */

function PageMetadata() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Page metadata</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Domain, branding, theme</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Edit</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-4">
        <Meta label="domain" value="status.unkey.com" mono link />
        <Meta label="language" value="English (en-US)" />
        <Meta label="theme" value="Dark · default" />
        <Meta label="branding" value="logo.svg uploaded · 24 KB" />
      </div>
      <div className="border-t border-line px-5 py-3 text-[11px] text-fg-muted">
        SSL: <span className="text-green">Let's Encrypt R3 valid</span> · cert auto-rotates 67d ·
        DNS: <span className="font-mono text-fg">CNAME unkey-statuspage.vercel.app</span>
      </div>
    </section>
  );
}

function Meta({ label, value, mono, link }: { label: string; value: string; mono?: boolean; link?: boolean }) {
  return (
    <div className="bg-surface px-5 py-3.5">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className={`mt-1.5 text-[13px] ${mono ? "font-mono" : ""} ${link ? "text-cyan" : "text-fg"}`}>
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Components</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            13 components · 4 groups · drag to reorder · click to edit
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Add group</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">+ Component</button>
        </div>
      </div>
      <div className="grid grid-cols-[20px_1fr_120px_140px_60px_80px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span />
        <span>name</span>
        <span>group</span>
        <span>status</span>
        <span className="text-right">uptime</span>
        <span className="text-right">public</span>
        <span className="text-right">actions</span>
      </div>
      {COMPS.map((c, i) => (
        <CompRow key={i} c={c} />
      ))}
    </section>
  );
}

function CompRow({ c }: { c: (typeof COMPS)[number] }) {
  const m: Record<CompStatus, { lbl: string; cls: string; dot: string }> = {
    operational: { lbl: "Operational", cls: "border-green/30 bg-green/[0.06] text-green", dot: "bg-green" },
    degraded: { lbl: "Degraded", cls: "border-amber/30 bg-amber/[0.06] text-amber", dot: "bg-amber" },
    down: { lbl: "Outage", cls: "border-red/30 bg-red/[0.06] text-red", dot: "bg-red" },
    maintenance: { lbl: "Maintenance", cls: "border-amber/30 bg-amber/[0.06] text-amber", dot: "bg-amber" },
  };
  const s = m[c.status];
  return (
    <div className="grid grid-cols-[20px_1fr_120px_140px_60px_80px_80px] items-center gap-3 border-t border-line px-4 py-2.5 text-[12px] hover:bg-surface-2">
      <span className="cursor-grab font-mono text-fg-dim">⋮⋮</span>
      <div className="min-w-0">
        <div className="truncate text-fg">{c.name}</div>
        {c.detail && <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{c.detail}</div>}
      </div>
      <span className="font-mono text-[11px] text-fg-muted">{c.group}</span>
      <span className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${s.cls}`}>
        <span className={`size-1.5 rounded-full ${s.dot}`} />
        {s.lbl}
      </span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{c.uptime}</span>
      <span className="text-right">
        <span
          className={`relative inline-flex h-3.5 w-7 items-center rounded-full p-px ${
            c.publicUptime ? "bg-cyan" : "bg-line-strong"
          }`}
        >
          <span
            className={`block size-2.5 rounded-full bg-white transition-transform ${c.publicUptime ? "translate-x-3.5" : ""}`}
          />
        </span>
      </span>
      <span className="flex justify-end gap-1.5 text-[10px]">
        <button className="text-fg-muted hover:text-fg">edit</button>
        <span className="text-fg-dim">·</span>
        <button className="text-fg-muted hover:text-fg">⋮</button>
      </span>
    </div>
  );
}

/* =========================================================================
   MAINTENANCE BANNER
   ========================================================================= */

function MaintenanceBanner() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-amber/30 bg-gradient-to-b from-amber/[0.04] to-surface">
      <div className="flex items-center justify-between border-b border-amber/30 bg-amber/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-amber" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-amber">scheduled · Apr 30 02:00 UTC</span>
          <span className="text-[12px] font-medium text-fg">Database failover drill — 30min window</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-amber/30 bg-amber/[0.08] px-2.5 py-1 text-[11px] font-medium text-amber hover:bg-amber/15">
            Edit window
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
            Cancel
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-2">
        <div className="bg-surface px-5 py-4">
          <SectionLbl>Schedule maintenance</SectionLbl>
          <div className="space-y-2.5 text-[12px]">
            <Field label="affected components" value="Databases · Region · us-east-1 (iad1)" />
            <Field label="window" value="Apr 30 02:00 → 02:30 UTC" mono />
            <Field label="impact" value="No customer impact expected" />
            <Field label="audience" value="Public + customer-tier email" />
          </div>
        </div>
        <div className="bg-surface px-5 py-4">
          <SectionLbl>Draft message</SectionLbl>
          <textarea
            className="h-[124px] w-full resize-none rounded-md border border-line-strong bg-surface-2 px-3 py-2 font-mono text-[11px] text-fg placeholder:text-fg-dim focus:border-fg-muted focus:outline-none"
            defaultValue="We will perform a planned database failover drill on prod-postgres-iad. Traffic will be auto-routed to the standby. No customer impact is expected. Verification latency may be slightly elevated for ~2 minutes during the cutover."
          />
          <div className="mt-3 flex items-center gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">
              Preview public
            </button>
            <button className="ml-auto rounded-md border border-fg bg-fg px-3 py-1 text-[11px] font-semibold text-canvas">
              Schedule
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-line py-1.5 last:border-b-0">
      <span className="text-fg-muted">{label}</span>
      <span className={mono ? "font-mono text-[11px] text-fg" : "text-fg"}>{value}</span>
    </div>
  );
}

function SectionLbl({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
      {children}
    </div>
  );
}

/* =========================================================================
   MANUAL INCIDENT POSTING
   ========================================================================= */

function ManualIncident() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Post manual incident</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Customer-facing update on the public page</div>
        </div>
      </div>
      <div className="px-5 py-4">
        <SectionLbl>Severity</SectionLbl>
        <div className="mb-3 grid grid-cols-4 gap-1 font-mono text-[10px]">
          {[
            ["P0 · Down", "red"],
            ["P1 · Major", "amber"],
            ["P2 · Minor", "amber"],
            ["P3 · Info", "muted"],
          ].map(([l, t], i) => (
            <button
              key={i}
              className={`rounded border px-2 py-1.5 text-center ${
                t === "red"
                  ? "border-red/30 bg-red/[0.06] text-red"
                  : t === "amber"
                  ? "border-amber/30 bg-amber/[0.06] text-amber"
                  : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
              } ${i === 1 ? "ring-1 ring-amber" : ""}`}
            >
              {l}
            </button>
          ))}
        </div>

        <SectionLbl>Affected components</SectionLbl>
        <div className="mb-3 flex flex-wrap gap-1.5">
          {["API", "Webhook delivery", "Region · iad1", "Databases"].map((c, i) => (
            <span
              key={c}
              className={`rounded-full border px-2 py-px font-mono text-[10px] ${
                i < 2
                  ? "border-amber/30 bg-amber/[0.06] text-amber"
                  : "border-line-strong bg-surface-2 text-fg-muted hover:bg-surface"
              }`}
            >
              {i < 2 ? "✓ " : "+ "}
              {c}
            </span>
          ))}
        </div>

        <SectionLbl>Message</SectionLbl>
        <textarea
          rows={4}
          placeholder="What happened, who is affected, what we're doing…"
          className="mb-3 w-full resize-none rounded-md border border-line-strong bg-surface-2 px-3 py-2 font-mono text-[11px] text-fg placeholder:text-fg-dim focus:border-fg-muted focus:outline-none"
        />

        <SectionLbl>Audience</SectionLbl>
        <div className="mb-3 flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
          {[
            ["public", true],
            ["internal", false],
            ["customer · enterprise", false],
            ["customer · all", false],
          ].map(([l, on], i) => (
            <button
              key={i}
              className={`flex-1 rounded px-2 py-1 ${on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l as string}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-line pt-3">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">
            Save draft
          </button>
          <span className="ml-auto text-[11px] text-fg-muted">also notify · 47,212 subscribers</span>
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[11px] font-semibold text-canvas">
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
    { lbl: "email", v: "47,212", color: "fg" },
    { lbl: "RSS / Atom", v: "8,217", color: "amber" },
    { lbl: "webhook", v: "412", color: "cyan" },
    { lbl: "SMS · Pro+", v: "12", color: "purple" },
    { lbl: "Slack apps", v: "184", color: "blue" },
    { lbl: "Microsoft Teams", v: "32", color: "blue" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Subscribers</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">By channel · last delivery 2m ago</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">
          Open →
        </a>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line">
        {items.map((it) => (
          <div key={it.lbl} className="bg-surface px-4 py-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{it.lbl}</div>
            <div
              className="mono-num mt-1 text-[20px] font-semibold tracking-tighter"
              style={{ color: it.color === "fg" ? undefined : `var(--color-${it.color})` }}
            >
              {it.v}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>
          <span className="text-fg">Email delivery</span> · 99.94% over 30d
        </span>
        <button className="text-fg-muted hover:text-fg">send test →</button>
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recently published incidents</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 30 days · public timeline</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">
          History →
        </a>
      </div>
      {RECENT.map((r) => (
        <div key={r.id} className="grid grid-cols-[1fr_70px_180px_60px_180px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2">
          <div className="min-w-0">
            <div className="truncate text-fg">{r.title}</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">
              {r.id} · {r.date}
            </div>
          </div>
          <span
            className={`inline-flex w-fit items-center justify-center rounded border px-1.5 py-px font-mono text-[10px] ${
              r.sev === "P0"
                ? "border-red/30 bg-red/[0.06] text-red"
                : r.sev === "P1"
                ? "border-amber/30 bg-amber/[0.06] text-amber"
                : "border-line-strong bg-surface-2 text-fg-muted"
            }`}
          >
            {r.sev}
          </span>
          <span className="font-mono text-[11px] text-green">{r.status}</span>
          <span className="font-mono text-[10px] text-fg-dim">{r.views} views</span>
          <div className="flex justify-end gap-2 text-[11px] text-fg-muted">
            <button className="hover:text-fg">edit</button>
            <span className="text-fg-dim">·</span>
            <button className="hover:text-fg">unpublish</button>
            <span className="text-fg-dim">·</span>
            <Link to="/status" className="hover:text-fg">view ↗</Link>
          </div>
        </div>
      ))}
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Auto-incident posting</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Auto-create public posts when matching alerts fire</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Rule</button>
      </div>
      {rules.map((r, i) => (
        <div key={i} className="grid grid-cols-[60px_1fr_70px_70px_60px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2">
          <span
            className={`inline-flex w-fit items-center justify-center rounded border px-1.5 py-px font-mono text-[10px] ${
              r.sev === "P0"
                ? "border-red/30 bg-red/[0.06] text-red"
                : r.sev === "P1"
                ? "border-amber/30 bg-amber/[0.06] text-amber"
                : "border-line-strong bg-surface-2 text-fg-muted"
            }`}
          >
            {r.sev}
          </span>
          <div className="min-w-0">
            <div className="truncate text-fg">{r.name}</div>
            <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">└ {r.template}</div>
          </div>
          <span className="mono-num text-right text-[10px] text-fg-muted">{r.fired} fired</span>
          <span className="font-mono text-[10px] text-fg-dim">7d</span>
          <span className="text-right">
            <span
              className={`relative inline-flex h-3.5 w-7 items-center rounded-full p-px ${
                r.on ? "bg-cyan" : "bg-line-strong"
              }`}
            >
              <span className={`block size-2.5 rounded-full bg-white transition-transform ${r.on ? "translate-x-3.5" : ""}`} />
            </span>
          </span>
        </div>
      ))}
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Subscribers</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 of 56,089 · all channels</div>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">⤓ Export CSV</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">Send test</button>
          <button className="rounded-md border border-red/30 bg-red/[0.06] px-2.5 py-1 text-red hover:bg-red/15">Unsubscribe all</button>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_90px_70px_120px_80px_90px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>contact</span>
        <span>type</span>
        <span className="text-right">comps</span>
        <span>subscribed</span>
        <span className="text-right">status</span>
        <span className="text-right">last delivery</span>
      </div>
      <div className="max-h-[460px] overflow-y-auto">
        {SUBS.map((s, i) => (
          <SubRow key={i} s={s} />
        ))}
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
    <div className="grid grid-cols-[1fr_90px_70px_120px_80px_90px] items-center gap-3 border-t border-line px-4 py-2 text-[11px] hover:bg-surface-2">
      <span className="truncate font-mono text-fg">{s.contact}</span>
      <span className={`font-mono text-[10px] uppercase tracking-wider ${typeMap[s.type]}`}>{s.type}</span>
      <span className="mono-num text-right text-[10px] text-fg-muted">{s.comps}</span>
      <span className="font-mono text-[10px] text-fg-muted">{s.subbed}</span>
      <span
        className={`text-right font-mono text-[10px] ${
          s.status === "active" ? "text-green" : s.status === "bouncing" ? "text-red" : "text-fg-dim"
        }`}
      >
        {s.status}
      </span>
      <span className="text-right font-mono text-[10px] text-fg-dim">{s.lastSent}</span>
    </div>
  );
}

/* =========================================================================
   FOOTER LINKS
   ========================================================================= */

function FooterLinks() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-5 py-3 font-mono text-[10px] text-fg-dim">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-green" />operational 12</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-amber" />degraded 1</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-red" />outage 0</span>
      </div>
      <Link to="/status" className="text-fg-muted hover:text-fg">
        Open status.unkey.com →
      </Link>
    </div>
  );
}
