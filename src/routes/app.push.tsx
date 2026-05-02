import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/push")({
  component: PushPage,
});

function PushPage() {
  return (
    <>
      <Header />
      <Stats />
      <AppsStrip />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <TemplatesTable />
        <CriticalAlertCard />
      </div>
      <SelectedTemplate />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
        <DeliverabilityStream />
        <FailedDeliveries />
      </div>
      <CrossLinks />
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
          <span className="text-fg">Push notifications</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Push notifications</h1>
        <div className="mt-1.5 text-xs text-fg-muted">
          APNs + FCM + Web Push · <strong className="text-fg mono-num">412k</strong> devices subscribed ·
          <strong className="text-fg mono-num"> 84k</strong> pushes/24h ·
          workspace <span className="font-mono text-fg">chronark</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">📱 Test device</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export deliveries</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New template</button>
      </div>
    </section>
  );
}

function Stats() {
  const k = [
    { lbl: "Subscribed devices", v: "412k", delta: "+842 last 24h", up: true, spark: "M0,18 L20,16 L40,15 L60,12 L80,9" },
    { lbl: "Pushes · 24h", v: "84k", delta: "↑ 6% vs prev 24h", up: true, spark: "M0,16 L20,14 L40,12 L60,10 L80,9" },
    { lbl: "Delivered", v: "97", unit: "%", delta: "81.5k delivered", spark: "M0,8 L20,7 L40,7 L60,8 L80,7" },
    { lbl: "Opened", v: "47", unit: "%", delta: "39.5k engaged", spark: "M0,12 L20,11 L40,10 L60,11 L80,10" },
    { lbl: "Failed · 24h", v: "412", delta: "0.49% failure", color: "amber" as const, spark: "M0,14 L20,12 L40,15 L60,11 L80,12" },
    { lbl: "Apps registered", v: "4", delta: "iOS · Android · Web · Watch", spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   APPS STRIP
   ========================================================================= */

const APPS = [
  { name: "Unkey iOS", platform: "APNs", env: "production", detail: "cert valid 47d", devices: "184k", icon: "", tone: "green" as const },
  { name: "Unkey Android", platform: "FCM", env: "production", detail: "credentials valid · sender 8412", devices: "192k", icon: "🤖", tone: "green" as const },
  { name: "Unkey Web Push", platform: "VAPID", env: "browser", detail: "VAPID keys generated · rotated 12d", devices: "32k", icon: "🌐", tone: "green" as const },
  { name: "Watch Companion", platform: "APNs", env: "watchOS", detail: "cert valid 47d · paired-device", devices: "4.2k", icon: "⌚", tone: "green" as const },
];

function AppsStrip() {
  return (
    <section className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {APPS.map((a) => (
        <div key={a.name} className="rounded-xl border border-line bg-surface p-4">
          <div className="flex items-center gap-2">
            <span className="text-[18px]">{a.icon}</span>
            <div className="flex-1">
              <div className="text-[13px] font-medium text-fg">{a.name}</div>
              <div className="font-mono text-[10px] text-fg-dim">{a.platform} · {a.env}</div>
            </div>
            <span className="size-1.5 rounded-full bg-green" />
          </div>
          <div className="mt-3 flex items-end justify-between border-t border-line pt-3">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">devices</div>
              <div className="mono-num text-[18px] font-semibold tracking-tighter">{a.devices}</div>
            </div>
            <div className="text-right">
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">credentials</div>
              <div className="font-mono text-[11px] text-green">{a.detail}</div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   TEMPLATES TABLE
   ========================================================================= */

type Template = {
  id: string;
  name: string;
  audience: string;
  lastSent: string;
  opens: number;
  dismisses: number;
  ctr: number;
  variant?: "A" | "B";
  selected?: boolean;
};

const TEMPLATES: Template[] = [
  { id: "tmpl_alert_p0", name: "Alert P0 page", audience: "primary-on-call · 4 devices", lastSent: "2m", opens: 100, dismisses: 0, ctr: 89, variant: "A", selected: true },
  { id: "tmpl_alert_p1", name: "Alert P1 page", audience: "secondary-on-call · 8 devices", lastSent: "14m", opens: 87, dismisses: 12, ctr: 71 },
  { id: "tmpl_inc_update", name: "Incident update", audience: "responders · 24 devices", lastSent: "8m", opens: 92, dismisses: 6, ctr: 64 },
  { id: "tmpl_cust_event", name: "Customer event", audience: "all-customers · 412k", lastSent: "1h", opens: 41, dismisses: 47, ctr: 18, variant: "B" },
  { id: "tmpl_build_failed", name: "Build failed", audience: "deploy-watchers · 84", lastSent: "22m", opens: 78, dismisses: 14, ctr: 62 },
  { id: "tmpl_daily_digest", name: "Daily digest", audience: "subscribed-customers · 84k", lastSent: "3h", opens: 32, dismisses: 51, ctr: 14 },
  { id: "tmpl_magic_link", name: "Magic link", audience: "auth-flow · per-event", lastSent: "11s", opens: 94, dismisses: 2, ctr: 92 },
  { id: "tmpl_2fa_prompt", name: "2FA prompt", audience: "auth-flow · per-event", lastSent: "47s", opens: 96, dismisses: 1, ctr: 93 },
  { id: "tmpl_quota_warn", name: "Quota warning", audience: "owners-near-limit · 1.2k", lastSent: "12m", opens: 67, dismisses: 22, ctr: 38 },
  { id: "tmpl_welcome", name: "Welcome", audience: "new-devices · 842", lastSent: "4m", opens: 81, dismisses: 8, ctr: 54 },
  { id: "tmpl_mention", name: "Comment mention", audience: "mentioned-user · per-event", lastSent: "32s", opens: 88, dismisses: 4, ctr: 72 },
  { id: "tmpl_renewal", name: "Renewal reminder", audience: "expiring-30d · 412", lastSent: "6h", opens: 52, dismisses: 31, ctr: 22 },
];

function TemplatesTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Templates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 templates · click to expand · A/B variants tracked separately</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Template</button>
      </div>
      <div className="grid grid-cols-[160px_1fr_70px_60px_70px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>template-id</span>
        <span>name · audience</span>
        <span className="text-right">last</span>
        <span className="text-right">opens</span>
        <span className="text-right">ctr</span>
        <span className="text-right">a/b</span>
      </div>
      {TEMPLATES.map((t) => (
        <div
          key={t.id}
          className={`grid grid-cols-[160px_1fr_70px_60px_70px_60px] items-center gap-3 border-t border-line px-4 py-2.5 text-[12px] hover:bg-surface-2 ${
            t.selected ? "bg-purple/[0.04]" : ""
          }`}
        >
          <span className="truncate font-mono text-[11px] text-fg">{t.id}</span>
          <div className="min-w-0">
            <div className="truncate text-fg">{t.name}</div>
            <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{t.audience}</div>
          </div>
          <span className="mono-num text-right text-[10px] text-fg-muted">{t.lastSent}</span>
          <span className={`mono-num text-right text-[11px] ${t.opens > 80 ? "text-green" : t.opens > 50 ? "text-fg-muted" : "text-amber"}`}>{t.opens}%</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{t.ctr}%</span>
          <span className="text-right">
            {t.variant ? (
              <span className={`inline-flex w-fit items-center gap-1 rounded border px-1.5 py-px font-mono text-[10px] ${
                t.variant === "A" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" : "border-purple/30 bg-purple/[0.06] text-purple"
              }`}>
                {t.variant}
              </span>
            ) : (
              <span className="font-mono text-[10px] text-fg-dim">—</span>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   CRITICAL ALERT CARD
   ========================================================================= */

function CriticalAlertCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-b from-purple/[0.06] to-surface">
      <div className="border-b border-purple/30 bg-purple/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-purple" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-purple">critical alerts · DND bypass</span>
        </div>
      </div>
      <div className="px-5 py-4 text-[12px]">
        <p className="text-fg">
          iOS critical alerts <strong>bypass DND and silent mode</strong> — used only for P0/P1 pages. Apple-approved entitlement.
        </p>
        <div className="mt-3 space-y-2.5">
          <Stat label="entitlement" value="com.apple.developer.usernotifications.critical-alerts" mono />
          <Stat label="approved by Apple" value="Mar 14, 2025" />
          <Stat label="user opt-in rate" value="84% of on-call devices" />
          <Stat label="used 24h" value="12 P0 pages · 31 P1 pages" />
          <Stat label="audit trail" value="every send logged" link="/app/audit" />
        </div>
        <div className="mt-3 rounded-md border border-purple/30 bg-purple/[0.04] p-3 font-mono text-[10px] text-purple">
          ⚠ Misuse of critical-alerts may result in App Store review. Restricted to <Link to="/app/oncall" className="underline">on-call rotations</Link>.
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, mono, link }: { label: string; value: string; mono?: boolean; link?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-line py-1.5 last:border-b-0">
      <span className="text-[11px] text-fg-muted">{label}</span>
      {link ? (
        <Link to={link} className={mono ? "font-mono text-[11px] text-cyan hover:underline" : "text-[12px] text-cyan hover:underline"}>{value}</Link>
      ) : (
        <span className={mono ? "truncate font-mono text-[11px] text-fg" : "text-[12px] text-fg"}>{value}</span>
      )}
    </div>
  );
}

/* =========================================================================
   SELECTED TEMPLATE — Alert P0 page
   ========================================================================= */

function SelectedTemplate() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">selected · expanded</span>
          <span className="font-mono text-[11px] text-fg">tmpl_alert_p0</span>
          <span className="text-[13px] font-medium text-fg">Alert P0 page</span>
          <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] text-cyan">variant A</span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">Send test</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">Duplicate</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 font-semibold text-canvas">Edit</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        <PhonePreview kind="ios" />
        <PhonePreview kind="android" />
        <PhonePreview kind="web" />
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.2fr_1fr]">
        <PayloadEditor />
        <TargetingPanel />
      </div>

      <RecentSends />
      <ABTest />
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
    <div className="bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{labels.title}</span>
        <span className="font-mono text-[10px] text-fg-dim">{labels.carrier}</span>
      </div>

      {kind === "web" ? (
        <div className="rounded-lg border border-line-strong bg-surface-2 p-3 shadow-lg">
          <div className="flex items-start gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded bg-fg font-mono text-[10px] font-bold text-canvas">U</div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-fg">app.unkey.com</span>
                <span className="font-mono text-[10px] text-fg-dim">{labels.time}</span>
              </div>
              <div className="mt-0.5 text-[12px] font-medium text-fg">P0 · Gateway error rate spiking</div>
              <div className="mt-0.5 text-[11px] text-fg-muted">us-east-1 · 12% errors · runbook attached. Acknowledge to take ownership.</div>
              <div className="mt-2 flex gap-1.5">
                <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-[10px] text-fg-muted">Ack</button>
                <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-[10px] text-fg-muted">Page someone</button>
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
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">payload · APNs</span>
        <button className="font-mono text-[10px] text-fg-muted hover:text-fg">copy</button>
      </div>
      <pre className="overflow-x-auto rounded-md border border-line-strong bg-canvas p-3 font-mono text-[11px] leading-[1.55]"><code>{`{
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
      <div className="mt-2 flex items-center gap-2 font-mono text-[10px] text-fg-dim">
        <span>14 lines · ~412 bytes</span>
        <span>· APNs limit 4kb</span>
        <span className="ml-auto text-green">✓ valid JSON</span>
      </div>
    </div>
  );
}

function TargetingPanel() {
  return (
    <div className="bg-surface px-5 py-4">
      <div className="space-y-3">
        <Block title="audience targeting">
          <Tag tone="cyan">members on rotation primary-on-call</Tag>
          <Tag tone="cyan">members in workspace chronark</Tag>
          <Tag tone="cyan">devices with incidents-enabled setting</Tag>
        </Block>
        <Block title="throttling">
          <div className="font-mono text-[11px] text-fg">max 1 push per device · per 30 sec</div>
          <div className="mt-1 font-mono text-[10px] text-fg-dim">quiet-hours respected (overrideable for critical)</div>
        </Block>
        <Block title="priority">
          <div className="flex items-center gap-1.5">
            <span className="rounded border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[10px] text-purple">time-critical</span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-dim">immediate</span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-dim">passive</span>
          </div>
        </Block>
        <Block title="retry policy">
          <div className="font-mono text-[11px] text-fg">3 attempts · exponential backoff</div>
          <div className="mt-1 font-mono text-[10px] text-fg-dim">fallback to <Link to="/app/sms" className="text-cyan hover:underline">SMS</Link> after final failure</div>
        </Block>
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">{title}</div>
      <div className="flex flex-wrap items-center gap-1.5">{children}</div>
    </div>
  );
}

function Tag({ children, tone }: { children: React.ReactNode; tone: "cyan" | "amber" }) {
  const map = { cyan: "border-cyan/30 bg-cyan/[0.06] text-cyan", amber: "border-amber/30 bg-amber/[0.06] text-amber" };
  return <span className={`rounded-full border px-2 py-px font-mono text-[10px] ${map[tone]}`}>{children}</span>;
}

/* =========================================================================
   RECENT SENDS
   ========================================================================= */

const SENDS = [
  { ts: "10:42:18", recipient: "andreas-iphone", token: "f8a2…41dc", platform: "iOS", result: "delivered", openedAt: "10:42:24", action: "ack" },
  { ts: "10:42:18", recipient: "tom-pixel-8", token: "9bd1…7a02", platform: "Android", result: "delivered", openedAt: "10:42:31", action: "view" },
  { ts: "10:42:18", recipient: "sara-macbook", token: "c4e0…8210", platform: "Web", result: "delivered", openedAt: "10:42:21", action: "ack" },
  { ts: "10:42:18", recipient: "marc-watch", token: "d712…1c44", platform: "watchOS", result: "delivered", openedAt: "10:42:19", action: "ack" },
  { ts: "10:38:02", recipient: "jay-iphone", token: "e7ff…0421", platform: "iOS", result: "delivered", openedAt: "—", action: "—" },
  { ts: "10:32:11", recipient: "owen-pixel-7", token: "112a…4499", platform: "Android", result: "delivered", openedAt: "10:32:18", action: "view" },
  { ts: "10:24:47", recipient: "lila-iphone", token: "8a2c…d7e1", platform: "iOS", result: "delivered", openedAt: "10:24:54", action: "ack" },
  { ts: "10:14:09", recipient: "andreas-mbp", token: "4d11…9f02", platform: "Web", result: "delivered", openedAt: "10:14:13", action: "page" },
  { ts: "09:58:21", recipient: "rohan-iphone", token: "ee01…2b3c", platform: "iOS", result: "delivered", openedAt: "09:58:34", action: "ack" },
  { ts: "09:42:18", recipient: "kris-pixel-fold", token: "7a8b…ccdd", platform: "Android", result: "failed", openedAt: "—", action: "—" },
  { ts: "09:31:02", recipient: "jules-watch", token: "bcde…ff11", platform: "watchOS", result: "delivered", openedAt: "09:31:04", action: "ack" },
  { ts: "09:14:47", recipient: "anya-iphone", token: "0011…7788", platform: "iOS", result: "delivered", openedAt: "—", action: "—" },
];

function RecentSends() {
  return (
    <div className="border-t border-line">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-2.5">
        <span className="text-[12px] font-medium">Recent sends · this template</span>
        <span className="font-mono text-[10px] text-fg-dim">12 of 84 last 24h</span>
      </div>
      <div className="grid grid-cols-[80px_1fr_140px_80px_90px_90px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>recipient</span>
        <span>device-token</span>
        <span>platform</span>
        <span>result</span>
        <span>opened</span>
        <span className="text-right">action</span>
      </div>
      {SENDS.map((s, i) => (
        <div key={i} className="grid grid-cols-[80px_1fr_140px_80px_90px_90px_70px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
          <span className="text-fg-dim">{s.ts}</span>
          <span className="truncate text-fg">{s.recipient}</span>
          <span className="truncate text-fg-muted">{s.token}</span>
          <span className="text-fg-muted">{s.platform}</span>
          <span className={s.result === "delivered" ? "text-green" : "text-red"}>{s.result}</span>
          <span className="text-fg-muted">{s.openedAt}</span>
          <span className="text-right text-fg-muted">{s.action}</span>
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
    <div className="border-t border-line bg-surface-2 px-5 py-3">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">a/b test active</span>
        <span className="text-[11px] text-fg-muted">"Ack to take ownership" vs "Tap to acknowledge"</span>
        <Link to="/app/experiments" className="ml-auto font-mono text-[10px] text-fg-muted hover:text-fg">Open experiment →</Link>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-3">
        <div className="rounded-md border border-cyan/30 bg-cyan/[0.04] px-3 py-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-cyan">variant A · "Ack to take ownership"</span>
            <span className="mono-num text-[14px] font-semibold text-fg">89.0%</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full bg-cyan" style={{ width: "89%" }} /></div>
          <div className="mt-1 font-mono text-[10px] text-fg-dim">2,412 sent · 2,147 ack · winning</div>
        </div>
        <div className="rounded-md border border-purple/30 bg-purple/[0.04] px-3 py-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-purple">variant B · "Tap to acknowledge"</span>
            <span className="mono-num text-[14px] font-semibold text-fg">82.4%</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full bg-purple" style={{ width: "82%" }} /></div>
          <div className="mt-1 font-mono text-[10px] text-fg-dim">2,401 sent · 1,978 ack · −6.6 pts</div>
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

function DeliverabilityStream() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="text-[13px] font-medium">Live deliverability stream</span>
        <span className="font-mono text-[11px] text-fg-muted">tail · 84k/24h</span>
        <Link to="/app/logs" className="ml-auto text-xs text-fg-muted hover:text-fg">Open logs →</Link>
      </div>
      <div className="grid grid-cols-[110px_140px_70px_90px_60px_1fr] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>template</span>
        <span>platform</span>
        <span>status</span>
        <span className="text-right">lat</span>
        <span>error</span>
      </div>
      {STREAM.map((s, i) => {
        const tone = s.status === "delivered" ? "text-fg-muted" : s.status === "rate-limited" ? "text-amber" : "text-red";
        return (
          <div key={i} className="grid grid-cols-[110px_140px_70px_90px_60px_1fr] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
            <span className="text-fg-dim">{s.ts}</span>
            <span className="truncate text-fg">{s.template}</span>
            <span className="text-fg-muted">{s.platform}</span>
            <span className={tone}>{s.status}</span>
            <span className="text-right text-fg-muted">{s.lat}</span>
            <span className={`truncate ${s.err ? "text-red" : "text-fg-dim"}`}>{s.err ?? ""}</span>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================================
   FAILED DELIVERIES
   ========================================================================= */

function FailedDeliveries() {
  const reasons = [
    { name: "token-invalid", count: 184, pct: 44, action: "auto-purge after 7d" },
    { name: "rate-limited", count: 92, pct: 22, action: "retry after window" },
    { name: "app-uninstalled", count: 71, pct: 17, action: "auto-unsubscribe" },
    { name: "payload too large", count: 32, pct: 8, action: "log + drop" },
    { name: "device unregistered", count: 22, pct: 5, action: "tombstone" },
    { name: "bad-credential", count: 11, pct: 3, action: "alert ops" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Failed deliveries · 24h</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">412 failures · 0.49% of all sends</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Bulk cleanup</button>
      </div>
      {reasons.map((r) => (
        <div key={r.name} className="grid grid-cols-[1fr_60px_50px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px]">
          <div>
            <div className="font-mono text-[12px] text-fg">{r.name}</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{r.action}</div>
          </div>
          <div>
            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <div className="h-full bg-amber" style={{ width: `${r.pct * 2}%` }} />
            </div>
            <div className="mt-0.5 mono-num text-[10px] text-fg-muted">{r.pct}%</div>
          </div>
          <span className="mono-num text-right text-[12px] text-fg">{r.count}</span>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] text-fg-dim">
        Token reclaim job · runs daily 03:00 UTC · removes invalid tokens older than 7 days
      </div>
    </div>
  );
}

/* =========================================================================
   CROSS-LINKS
   ========================================================================= */

function CrossLinks() {
  const links: Array<[string, string, string]> = [
    ["/app/audit", "Audit", "every push send logged"],
    ["/app/identity", "Identity", "device-to-user binding"],
    ["/app/customer", "Customer", "per-customer push prefs"],
    ["/app/incidents", "Incidents", "P0/P1 page templates fire here"],
    ["/app/runbooks", "Runbooks", "linked from payload"],
    ["/app/oncall", "On-call", "rotation drives audience"],
    ["/app/timeline", "Timeline", "push events appear chronologically"],
    ["/app/dns", "DNS", "VAPID host records"],
    ["/app/email", "Email", "fallback channel for digests"],
    ["/app/sms", "SMS", "fallback after push failure"],
    ["/app/threats", "Threats", "anomalous send patterns"],
    ["/app/statuspages", "Status pages", "subscribers receive push"],
    ["/app/postmortem", "Post-mortem", "push stats per incident"],
    ["/app/synthetics", "Synthetics", "delivery probes"],
  ];
  return (
    <section className="mb-4 rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">related</div>
      <div className="flex flex-wrap gap-1.5">
        {links.map(([to, label, sub]) => (
          <Link key={to} to={to} className="group rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5 hover:border-fg-muted">
            <div className="flex items-center gap-1.5">
              <span className="text-[12px] text-fg group-hover:text-fg">{label}</span>
              <span className="font-mono text-[10px] text-fg-dim">{to}</span>
            </div>
            <div className="text-[10px] text-fg-dim">{sub}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
