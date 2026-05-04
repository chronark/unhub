import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/push")({
  component: PushPage,
});

function PushPage() {
  return (
    <div className="space-y-16 pb-16">
      <Header />
      <Hero />
      <Apps />
      <Templates />
      <SelectedTemplate />
      <Stream />
      <Failures />
      <Related />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Push notifications</span>
      </div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Push notifications</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Critical alerts and product messages across iOS, Android, Web Push and watchOS — delivered through APNs and FCM.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Test device</button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Export</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New template</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single primary insight
   ========================================================================= */

function Hero() {
  return (
    <section>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        <div className="bg-surface px-8 py-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Delivered · last 24h</div>
          <div className="mono-num mt-4 text-[36px] font-semibold leading-none tracking-tighter">
            97<span className="ml-1 text-[18px] font-normal text-fg-muted">%</span>
          </div>
          <div className="mt-3 text-[13px] text-fg-muted">
            <span className="mono-num text-fg">81.5k</span> of <span className="mono-num text-fg">84k</span> pushes reached their device.
          </div>
          <div className="mono-num mt-1 text-[13px] text-green">+6% vs previous 24h</div>
        </div>

        <div className="bg-surface px-8 py-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Subscribed devices</div>
          <div className="mono-num mt-4 text-[36px] font-semibold leading-none tracking-tighter">412k</div>
          <div className="mt-3 text-[13px] text-fg-muted">
            Across <span className="mono-num text-fg">4</span> apps · iOS · Android · Web · Watch.
          </div>
          <div className="mono-num mt-1 text-[13px] text-green">+842 in last 24h</div>
        </div>

        <div className="bg-surface px-8 py-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Failed · last 24h</div>
          <div className="mono-num mt-4 text-[36px] font-semibold leading-none tracking-tighter text-amber">412</div>
          <div className="mt-3 text-[13px] text-fg-muted">
            <span className="mono-num text-fg">0.49%</span> failure rate · open rate <span className="mono-num text-fg">47%</span> (39.5k engaged).
          </div>
          <div className="mono-num mt-1 text-[13px] text-amber">token-invalid leads</div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   APPS
   ========================================================================= */

const APPS = [
  { name: "Unkey iOS", platform: "APNs", env: "production", detail: "cert valid 47d", devices: "184k" },
  { name: "Unkey Android", platform: "FCM", env: "production", detail: "credentials valid · sender 8412", devices: "192k" },
  { name: "Unkey Web Push", platform: "VAPID", env: "browser", detail: "VAPID rotated 12d ago", devices: "32k" },
  { name: "Watch Companion", platform: "APNs", env: "watchOS", detail: "cert valid 47d · paired", devices: "4.2k" },
];

function Apps() {
  return (
    <section>
      <Eyebrow>Registered apps</Eyebrow>
      <h2 className="mt-2 text-[20px] font-semibold tracking-tight">Four channels, all healthy</h2>
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {APPS.map((a) => (
          <div key={a.name} className="bg-surface px-5 py-5">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green" />
              <span className="text-[14px] font-medium text-fg">{a.name}</span>
            </div>
            <div className="mt-1 font-mono text-[11px] text-fg-dim">{a.platform} · {a.env}</div>
            <div className="mono-num mt-6 text-[24px] font-semibold tracking-tighter">{a.devices}</div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">devices</div>
            <div className="mt-4 border-t border-line pt-3 font-mono text-[11px] text-green">{a.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   TEMPLATES — slimmed table + sidecar
   ========================================================================= */

type Template = {
  id: string;
  name: string;
  audience: string;
  lastSent: string;
  opens: number;
  ctr: number;
  variant?: "A" | "B";
  selected?: boolean;
};

const TEMPLATES: Template[] = [
  { id: "tmpl_alert_p0", name: "Alert P0 page", audience: "primary-on-call · 4 devices", lastSent: "2m", opens: 100, ctr: 89, variant: "A", selected: true },
  { id: "tmpl_alert_p1", name: "Alert P1 page", audience: "secondary-on-call · 8 devices", lastSent: "14m", opens: 87, ctr: 71 },
  { id: "tmpl_inc_update", name: "Incident update", audience: "responders · 24 devices", lastSent: "8m", opens: 92, ctr: 64 },
  { id: "tmpl_cust_event", name: "Customer event", audience: "all-customers · 412k", lastSent: "1h", opens: 41, ctr: 18, variant: "B" },
  { id: "tmpl_build_failed", name: "Build failed", audience: "deploy-watchers · 84", lastSent: "22m", opens: 78, ctr: 62 },
  { id: "tmpl_daily_digest", name: "Daily digest", audience: "subscribed-customers · 84k", lastSent: "3h", opens: 32, ctr: 14 },
  { id: "tmpl_magic_link", name: "Magic link", audience: "auth-flow · per-event", lastSent: "11s", opens: 94, ctr: 92 },
  { id: "tmpl_2fa_prompt", name: "2FA prompt", audience: "auth-flow · per-event", lastSent: "47s", opens: 96, ctr: 93 },
  { id: "tmpl_quota_warn", name: "Quota warning", audience: "owners-near-limit · 1.2k", lastSent: "12m", opens: 67, ctr: 38 },
  { id: "tmpl_welcome", name: "Welcome", audience: "new-devices · 842", lastSent: "4m", opens: 81, ctr: 54 },
  { id: "tmpl_mention", name: "Comment mention", audience: "mentioned-user · per-event", lastSent: "32s", opens: 88, ctr: 72 },
  { id: "tmpl_renewal", name: "Renewal reminder", audience: "expiring-30d · 412", lastSent: "6h", opens: 52, ctr: 22 },
];

function Templates() {
  return (
    <section>
      <Eyebrow>Templates</Eyebrow>
      <h2 className="mt-2 text-[20px] font-semibold tracking-tight">12 active templates</h2>
      <p className="mt-2 max-w-xl text-[14px] text-fg-muted">Click any row to expand. A/B variants are tracked separately.</p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="grid grid-cols-[180px_1fr_70px_70px] items-center gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
            <span>id</span>
            <span>name</span>
            <span className="text-right">opens</span>
            <span className="text-right">ctr</span>
          </div>
          {TEMPLATES.map((t) => (
            <div
              key={t.id}
              className={`grid grid-cols-[180px_1fr_70px_70px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2 ${
                t.selected ? "bg-purple/[0.04]" : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="truncate font-mono text-[12px] text-fg">{t.id}</span>
                {t.variant && (
                  <span
                    className={`inline-flex shrink-0 rounded border px-1.5 py-px font-mono text-[10px] ${
                      t.variant === "A" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" : "border-purple/30 bg-purple/[0.06] text-purple"
                    }`}
                  >
                    {t.variant}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div className="truncate text-fg">{t.name}</div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">{t.audience} · {t.lastSent} ago</div>
              </div>
              <span className={`mono-num text-right ${t.opens > 80 ? "text-green" : t.opens > 50 ? "text-fg-muted" : "text-amber"}`}>{t.opens}%</span>
              <span className="mono-num text-right text-fg-muted">{t.ctr}%</span>
            </div>
          ))}
        </div>

        <CriticalAlertCard />
      </div>
    </section>
  );
}

function CriticalAlertCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-purple/30 bg-purple/[0.03]">
      <div className="px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-purple" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-purple">Critical alerts · DND bypass</span>
        </div>
        <p className="mt-4 text-[14px] leading-relaxed text-fg">
          iOS critical alerts <strong className="text-fg">bypass DND and silent mode</strong>. Used only for P0/P1 pages, with an Apple-approved entitlement.
        </p>

        <dl className="mt-6 space-y-3 border-t border-purple/20 pt-5 text-[13px]">
          <Row label="entitlement" value="com.apple.developer.usernotifications.critical-alerts" mono />
          <Row label="approved" value="Mar 14, 2025" />
          <Row label="opt-in rate" value="84% of on-call devices" />
          <Row label="used 24h" value="12 P0 · 31 P1" />
          <Row label="audit trail" value="every send logged" link="/v2/audit" />
        </dl>

        <div className="mt-5 rounded-md border border-purple/30 bg-purple/[0.06] px-3.5 py-2.5 text-[12px] text-purple">
          Misuse may trigger App Store review. Restricted to <Link to="/v2/oncall" className="underline">on-call rotations</Link>.
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, mono, link }: { label: string; value: string; mono?: boolean; link?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-[12px] text-fg-muted">{label}</dt>
      <dd className={`min-w-0 truncate text-right ${mono ? "font-mono text-[12px]" : "text-[13px]"} ${link ? "text-cyan" : "text-fg"}`}>
        {link ? <Link to={link} className="hover:underline">{value}</Link> : value}
      </dd>
    </div>
  );
}

/* =========================================================================
   SELECTED TEMPLATE
   ========================================================================= */

function SelectedTemplate() {
  return (
    <section>
      <Eyebrow>Selected · expanded</Eyebrow>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className="text-[28px] font-semibold tracking-tighter">Alert P0 page</h2>
        <span className="font-mono text-[13px] text-fg-muted">tmpl_alert_p0</span>
        <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] text-cyan">variant A</span>
      </div>
      <div className="mt-4 flex items-center gap-2 text-[13px]">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-fg-muted hover:text-fg">Send test</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-fg-muted hover:text-fg">Duplicate</button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 font-semibold text-canvas hover:bg-fg/90">Edit</button>
      </div>

      <div className="mt-8 space-y-10">
        <div>
          <Eyebrow>Lockscreen previews</Eyebrow>
          <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
            <PhonePreview kind="ios" />
            <PhonePreview kind="android" />
            <PhonePreview kind="web" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Eyebrow>Payload</Eyebrow>
            <PayloadEditor />
          </div>
          <div>
            <Eyebrow>Targeting</Eyebrow>
            <TargetingPanel />
          </div>
        </div>

        <div>
          <Eyebrow>A/B test · active</Eyebrow>
          <ABTest />
        </div>

        <div>
          <Eyebrow>Recent sends · this template</Eyebrow>
          <RecentSends />
        </div>
      </div>
    </section>
  );
}

function PhonePreview({ kind }: { kind: "ios" | "android" | "web" }) {
  const labels = {
    ios: { title: "iOS · lockscreen", time: "10:42", carrier: "•••" },
    android: { title: "Android · lockscreen", time: "10:42", carrier: "Pixel 8" },
    web: { title: "Web Push · banner", time: "now", carrier: "Chrome · macOS" },
  }[kind];
  return (
    <div className="bg-surface px-6 py-6">
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">{labels.title}</span>
        <span className="font-mono text-[11px] text-fg-dim">{labels.carrier}</span>
      </div>

      {kind === "web" ? (
        <div className="rounded-lg border border-line-strong bg-surface-2 p-4 shadow-lg">
          <div className="flex items-start gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded bg-fg font-mono text-[11px] font-bold text-canvas">U</div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-fg">app.unkey.com</span>
                <span className="font-mono text-[10px] text-fg-dim">{labels.time}</span>
              </div>
              <div className="mt-1 text-[13px] font-medium text-fg">P0 · Gateway error rate spiking</div>
              <div className="mt-1 text-[12px] leading-snug text-fg-muted">us-east-1 · 12% errors · runbook attached. Acknowledge to take ownership.</div>
              <div className="mt-3 flex gap-1.5">
                <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-[11px] text-fg-muted">Ack</button>
                <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-[11px] text-fg-muted">Page someone</button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={`relative mx-auto aspect-[9/16] w-full max-w-[220px] overflow-hidden rounded-2xl border border-line-strong ${kind === "ios" ? "bg-gradient-to-b from-[#0a0a18] to-[#1a1a35]" : "bg-gradient-to-b from-[#101412] to-[#1a2a25]"}`}>
          <div className="px-4 pt-3">
            <div className="text-center font-mono text-[28px] font-light tracking-tighter text-white/95">{labels.time}</div>
            <div className="mt-0.5 text-center font-mono text-[10px] text-white/60">Tuesday, May 1</div>
          </div>
          <div className="mt-4 px-2.5">
            <div className={`rounded-xl px-3 py-2 backdrop-blur-md ${kind === "ios" ? "bg-white/10" : "bg-white/8 border border-white/10"}`}>
              <div className="flex items-center gap-1.5 text-[9px] text-white/70">
                <span className="size-2 rounded bg-purple" />
                UNKEY · CRITICAL
              </div>
              <div className="mt-1 text-[10px] font-semibold text-white">P0 · Gateway error rate spiking</div>
              <div className="text-[9px] text-white/80">us-east-1 · 12% errors · ack to take ownership</div>
              <div className="mt-2 grid grid-cols-2 gap-1">
                <div className="rounded bg-white/10 py-0.5 text-center text-[9px] text-white">Ack</div>
                <div className="rounded bg-white/10 py-0.5 text-center text-[9px] text-white">Page someone</div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-1.5 left-1/2 h-[3px] w-12 -translate-x-1/2 rounded-full bg-white/40" />
        </div>
      )}
    </div>
  );
}

function PayloadEditor() {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">APNs</span>
        <button className="font-mono text-[11px] text-fg-muted hover:text-fg">copy</button>
      </div>
      <pre className="overflow-x-auto bg-canvas p-5 font-mono text-[12px] leading-[1.6]"><code>{`{
  "aps": {
    "alert": {
      "title": "P0 · Gateway error rate spiking",
      "body":  "us-east-1 · 12% errors · ack to take ownership"
    },
    "sound":            "critical-alert.caf",
    "interruption-level": "critical",
    "relevance-score":  1.0,
    "category":         "INCIDENT_PAGE",
    "thread-id":        "{{incident.id}}"
  },
  "incident_id": "{{incident.id}}",
  "runbook_url": "https://app.unkey.com/runbook/{{runbook}}",
  "ack_token":   "{{ack_token}}"
}`}</code></pre>
      <div className="flex items-center gap-2 border-t border-line px-5 py-2.5 font-mono text-[11px] text-fg-dim">
        <span>14 lines · ~412 bytes · APNs limit 4kb</span>
        <span className="ml-auto text-green">valid JSON</span>
      </div>
    </div>
  );
}

function TargetingPanel() {
  return (
    <div className="mt-4 space-y-6 rounded-xl border border-line bg-surface px-6 py-6">
      <Block title="audience">
        <Tag>members on rotation primary-on-call</Tag>
        <Tag>members in workspace chronark</Tag>
        <Tag>devices with incidents-enabled setting</Tag>
      </Block>
      <div className="border-t border-line" />
      <Block title="throttling">
        <div className="font-mono text-[12px] text-fg">max 1 push per device · per 30 sec</div>
        <div className="mt-1 font-mono text-[11px] text-fg-dim">quiet-hours respected (overrideable for critical)</div>
      </Block>
      <div className="border-t border-line" />
      <Block title="priority">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[11px] text-purple">time-critical</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-dim">immediate</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-dim">passive</span>
        </div>
      </Block>
      <div className="border-t border-line" />
      <Block title="retry policy">
        <div className="font-mono text-[12px] text-fg">3 attempts · exponential backoff</div>
        <div className="mt-1 font-mono text-[11px] text-fg-dim">fallback to <Link to="/v2/sms" className="text-cyan hover:underline">SMS</Link> after final failure</div>
      </Block>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">{title}</div>
      <div className="flex flex-wrap items-center gap-1.5">{children}</div>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-cyan/30 bg-cyan/[0.06] px-2 py-0.5 font-mono text-[11px] text-cyan">{children}</span>;
}

/* =========================================================================
   RECENT SENDS
   ========================================================================= */

const SENDS = [
  { ts: "10:42:18", recipient: "andreas-iphone", platform: "iOS", result: "delivered", openedAt: "10:42:24", action: "ack" },
  { ts: "10:42:18", recipient: "tom-pixel-8", platform: "Android", result: "delivered", openedAt: "10:42:31", action: "view" },
  { ts: "10:42:18", recipient: "sara-macbook", platform: "Web", result: "delivered", openedAt: "10:42:21", action: "ack" },
  { ts: "10:42:18", recipient: "marc-watch", platform: "watchOS", result: "delivered", openedAt: "10:42:19", action: "ack" },
  { ts: "10:38:02", recipient: "jay-iphone", platform: "iOS", result: "delivered", openedAt: "—", action: "—" },
  { ts: "10:32:11", recipient: "owen-pixel-7", platform: "Android", result: "delivered", openedAt: "10:32:18", action: "view" },
  { ts: "10:24:47", recipient: "lila-iphone", platform: "iOS", result: "delivered", openedAt: "10:24:54", action: "ack" },
  { ts: "10:14:09", recipient: "andreas-mbp", platform: "Web", result: "delivered", openedAt: "10:14:13", action: "page" },
  { ts: "09:58:21", recipient: "rohan-iphone", platform: "iOS", result: "delivered", openedAt: "09:58:34", action: "ack" },
  { ts: "09:42:18", recipient: "kris-pixel-fold", platform: "Android", result: "failed", openedAt: "—", action: "—" },
  { ts: "09:31:02", recipient: "jules-watch", platform: "watchOS", result: "delivered", openedAt: "09:31:04", action: "ack" },
  { ts: "09:14:47", recipient: "anya-iphone", platform: "iOS", result: "delivered", openedAt: "—", action: "—" },
];

function RecentSends() {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">12 of 84 last 24h</span>
      </div>
      <div className="grid grid-cols-[90px_1fr_90px_100px_90px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
        <span>time</span>
        <span>recipient</span>
        <span>platform</span>
        <span>result</span>
        <span className="text-right">opened</span>
      </div>
      {SENDS.map((s, i) => (
        <div key={i} className="grid grid-cols-[90px_1fr_90px_100px_90px] items-center gap-4 border-t border-line px-6 py-3 font-mono text-[12px] hover:bg-surface-2">
          <span className="text-fg-dim">{s.ts}</span>
          <span className="truncate text-fg">{s.recipient}</span>
          <span className="text-fg-muted">{s.platform}</span>
          <span className={s.result === "delivered" ? "text-green" : "text-red"}>{s.result}</span>
          <span className="text-right text-fg-muted">{s.openedAt}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   A/B TEST
   ========================================================================= */

function ABTest() {
  return (
    <div className="mt-4 rounded-xl border border-line bg-surface px-6 py-5">
      <div className="flex items-center gap-2">
        <span className="text-[14px] text-fg-muted">"Ack to take ownership" vs "Tap to acknowledge"</span>
        <Link to="/v2/experiments" className="ml-auto text-[12px] text-fg-muted hover:text-fg">Open experiment →</Link>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-cyan/30 bg-cyan/[0.04] px-5 py-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[12px] text-cyan">variant A · "Ack to take ownership"</span>
            <span className="mono-num text-[18px] font-semibold tracking-tight text-fg">89.0%</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full bg-cyan" style={{ width: "89%" }} /></div>
          <div className="mt-2 font-mono text-[11px] text-fg-dim">2,412 sent · 2,147 ack · winning</div>
        </div>
        <div className="rounded-lg border border-purple/30 bg-purple/[0.04] px-5 py-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[12px] text-purple">variant B · "Tap to acknowledge"</span>
            <span className="mono-num text-[18px] font-semibold tracking-tight text-fg">82.4%</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full bg-purple" style={{ width: "82%" }} /></div>
          <div className="mt-2 font-mono text-[11px] text-fg-dim">2,401 sent · 1,978 ack · −6.6 pts</div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   LIVE DELIVERABILITY STREAM
   ========================================================================= */

const STREAM = [
  { ts: "10:42:18.412", template: "tmpl_alert_p0", platform: "iOS", status: "delivered", lat: "84ms" },
  { ts: "10:42:18.401", template: "tmpl_alert_p0", platform: "Android", status: "delivered", lat: "112ms" },
  { ts: "10:42:18.398", template: "tmpl_alert_p0", platform: "Web", status: "delivered", lat: "78ms" },
  { ts: "10:42:14.221", template: "tmpl_2fa_prompt", platform: "iOS", status: "delivered", lat: "92ms" },
  { ts: "10:42:11.117", template: "tmpl_magic_link", platform: "Android", status: "delivered", lat: "104ms" },
  { ts: "10:42:08.842", template: "tmpl_alert_p1", platform: "Web", status: "delivered", lat: "67ms" },
  { ts: "10:42:04.211", template: "tmpl_inc_update", platform: "iOS", status: "delivered", lat: "89ms" },
  { ts: "10:42:01.842", template: "tmpl_quota_warn", platform: "Android", status: "failed", lat: "—", err: "token-invalid" },
  { ts: "10:41:58.412", template: "tmpl_build_failed", platform: "Web", status: "delivered", lat: "82ms" },
  { ts: "10:41:54.117", template: "tmpl_mention", platform: "iOS", status: "delivered", lat: "94ms" },
  { ts: "10:41:51.221", template: "tmpl_2fa_prompt", platform: "Android", status: "delivered", lat: "107ms" },
  { ts: "10:41:48.118", template: "tmpl_cust_event", platform: "Web", status: "rate-limited", lat: "—", err: "throttled · 30s" },
  { ts: "10:41:42.221", template: "tmpl_inc_update", platform: "iOS", status: "delivered", lat: "88ms" },
  { ts: "10:41:38.412", template: "tmpl_welcome", platform: "Android", status: "delivered", lat: "131ms" },
  { ts: "10:41:34.117", template: "tmpl_alert_p0", platform: "watchOS", status: "delivered", lat: "62ms" },
  { ts: "10:41:31.221", template: "tmpl_renewal", platform: "iOS", status: "failed", lat: "—", err: "app-uninstalled" },
];

function Stream() {
  return (
    <section>
      <div className="flex items-baseline justify-between">
        <div>
          <Eyebrow>
            <span className="inline-flex items-center gap-2">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
              </span>
              Live stream
            </span>
          </Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">Deliverability tail</h2>
          <p className="mt-2 text-[14px] text-fg-muted">Tailing 84k events per 24h.</p>
        </div>
        <Link to="/v2/logs" className="text-[13px] text-fg-muted hover:text-fg">Open logs →</Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[120px_1fr_90px_110px_70px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
          <span>time</span>
          <span>template</span>
          <span>platform</span>
          <span>status</span>
          <span className="text-right">latency</span>
        </div>
        {STREAM.map((s, i) => {
          const tone = s.status === "delivered" ? "text-green" : s.status === "rate-limited" ? "text-amber" : "text-red";
          return (
            <div key={i} className="grid grid-cols-[120px_1fr_90px_110px_70px] items-center gap-4 border-t border-line px-6 py-3 font-mono text-[12px] hover:bg-surface-2">
              <span className="text-fg-dim">{s.ts}</span>
              <span className="truncate text-fg">{s.template}</span>
              <span className="text-fg-muted">{s.platform}</span>
              <span className={tone}>
                {s.status}
                {s.err && <span className="ml-2 text-fg-dim">{s.err}</span>}
              </span>
              <span className="text-right text-fg-muted">{s.lat}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   FAILED DELIVERIES
   ========================================================================= */

function Failures() {
  const reasons = [
    { name: "token-invalid", count: 184, pct: 44, action: "auto-purge after 7d" },
    { name: "rate-limited", count: 92, pct: 22, action: "retry after window" },
    { name: "app-uninstalled", count: 71, pct: 17, action: "auto-unsubscribe" },
    { name: "payload too large", count: 32, pct: 8, action: "log + drop" },
    { name: "device unregistered", count: 22, pct: 5, action: "tombstone" },
    { name: "bad-credential", count: 11, pct: 3, action: "alert ops" },
  ];
  return (
    <section>
      <div className="flex items-baseline justify-between">
        <div>
          <Eyebrow>Failures · 24h</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">412 failed sends · 0.49%</h2>
          <p className="mt-2 max-w-xl text-[14px] text-fg-muted">Token reclaim job runs daily at 03:00 UTC and removes invalid tokens older than 7 days.</p>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] hover:bg-surface-2">Bulk cleanup</button>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        {reasons.map((r) => (
          <div key={r.name} className="grid grid-cols-[1fr_140px_70px] items-center gap-6 border-b border-line px-6 py-4 last:border-b-0 text-[13px]">
            <div>
              <div className="font-mono text-[13px] text-fg">{r.name}</div>
              <div className="mt-1 font-mono text-[11px] text-fg-dim">{r.action}</div>
            </div>
            <div>
              <div className="h-1.5 overflow-hidden rounded-full bg-line">
                <div className="h-full bg-amber" style={{ width: `${r.pct * 2}%` }} />
              </div>
              <div className="mono-num mt-1.5 text-[11px] text-fg-muted">{r.pct}%</div>
            </div>
            <span className="mono-num text-right text-[18px] font-semibold tracking-tight text-fg">{r.count}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   RELATED
   ========================================================================= */

function Related() {
  const links: Array<[string, string, string]> = [
    ["/v2/audit", "Audit", "every push send logged"],
    ["/v2/identity", "Identity", "device-to-user binding"],
    ["/v2/customer", "Customer", "per-customer push prefs"],
    ["/v2/incidents", "Incidents", "P0/P1 page templates fire here"],
    ["/v2/runbooks", "Runbooks", "linked from payload"],
    ["/v2/oncall", "On-call", "rotation drives audience"],
    ["/v2/timeline", "Timeline", "push events appear chronologically"],
    ["/v2/dns", "DNS", "VAPID host records"],
    ["/v2/email", "Email", "fallback channel for digests"],
    ["/v2/sms", "SMS", "fallback after push failure"],
    ["/v2/threats", "Threats", "anomalous send patterns"],
    ["/v2/statuspages", "Status pages", "subscribers receive push"],
    ["/v2/postmortem", "Post-mortem", "push stats per incident"],
    ["/v2/synthetics", "Synthetics", "delivery probes"],
  ];
  return (
    <section>
      <Eyebrow>Related</Eyebrow>
      <h2 className="mt-2 text-[20px] font-semibold tracking-tight">Surfaces that touch push</h2>
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {links.map(([to, label, sub]) => (
          <Link key={to} to={to} className="group bg-surface px-5 py-4 hover:bg-surface-2">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[14px] font-medium text-fg">{label}</span>
              <span className="font-mono text-[11px] text-fg-dim">{to}</span>
            </div>
            <div className="mt-1 text-[13px] text-fg-muted">{sub}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">{children}</div>;
}
