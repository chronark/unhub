import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/email")({
  component: EmailPage,
});

function EmailPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <Domains />
      <TemplatesTable />
      <ExpandedTemplate />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <DeliverabilityStream />
        <SuppressionList />
      </div>
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ProviderRouting />
        <Reputation />
      </div>
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <WebhooksMini />
        <SpamAnalysis />
      </div>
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
          <span className="text-fg">Email</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Email</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="font-mono">
            transactional email
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-fg">412k</span>
            <span className="text-fg-dim"> sends/24h</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-green">99.7%</span>
            <span className="text-fg-dim"> deliverability</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-fg">14</span>
            <span className="text-fg-dim"> templates</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">+ Send test</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New template</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Sends · 24h", v: "412", unit: "k", delta: "↑ 8% vs prev", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Delivered", v: "99.7", unit: "%", delta: "411,164 of 412,400", spark: "M0,16 L20,15 L40,16 L60,15 L80,15", color: "green" as const },
    { lbl: "Bounced", v: "496", delta: "412 hard · 84 soft", spark: "M0,18 L20,17 L40,17 L60,16 L80,18" },
    { lbl: "Complaints", v: "4", delta: "abuse@ feedback loops", color: "amber" as const, spark: "M0,17 L20,17 L40,17 L60,17 L80,17" },
    { lbl: "Open rate", v: "47", unit: "%", delta: "↑ 2.1pp vs prev", up: true, spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "Click rate", v: "12", unit: "%", delta: "primary CTA · ↑ 1.4pp", up: true, spark: "M0,18 L20,17 L40,16 L60,14 L80,12" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg"}`}>
            {x.v}{x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"}
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   DOMAINS
   ========================================================================= */

const DOMAINS = [
  {
    domain: "unkey.com",
    role: "primary",
    selector: "unkey1._domainkey",
    sends: "284k",
    pct: 68,
    validated: "14d ago",
  },
  {
    domain: "mail.unkey.com",
    role: "marketing",
    selector: "mail2._domainkey",
    sends: "94k",
    pct: 23,
    validated: "14d ago",
  },
  {
    domain: "notifications.unkey.app",
    role: "alerts",
    selector: "alerts3._domainkey",
    sends: "34k",
    pct: 9,
    validated: "14d ago",
  },
];

function Domains() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Sending domains</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 verified · all SPF/DKIM/DMARC aligned · MX answering</div>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/app/dns" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">DNS records →</Link>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Add domain</button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        {DOMAINS.map((d) => (
          <div key={d.domain} className="bg-surface px-5 py-4">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
              <span className="font-mono text-[12px] font-medium text-fg">{d.domain}</span>
              <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">{d.role}</span>
              <span className="ml-auto mono-num text-[11px] text-fg-muted">{d.sends}<span className="ml-1 text-fg-dim">/24h</span></span>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 font-mono text-[10px]">
              <CheckRow label="SPF" detail="v=spf1 include:_spf.unkey.com -all" />
              <CheckRow label="DKIM" detail={`selector ${d.selector}`} />
              <CheckRow label="DMARC" detail="p=reject · rua=mailto:dmarc@" />
              <CheckRow label="MX" detail="mx1.unkey.com · mx2.unkey.com" />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
              <span>share <span className="mono-num text-fg">{d.pct}%</span></span>
              <span className="text-fg-dim">validated {d.validated}</span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-green/60" style={{ width: `${d.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CheckRow({ label, detail }: { label: string; detail: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded border border-line bg-surface-2/40 px-2 py-1.5">
      <span className="rounded border border-green/30 bg-green/[0.05] px-1 py-px text-[9px] uppercase tracking-wider text-green">✓ {label}</span>
      <span className="truncate text-fg-dim" title={detail}>{detail}</span>
    </div>
  );
}

/* =========================================================================
   TEMPLATES TABLE
   ========================================================================= */

type Template = {
  id: string;
  name: string;
  type: string;
  langs: string[];
  sends: string;
  open: string;
  click: string;
  edited: string;
  owner: { name: string; gh: string };
  status: "production" | "draft" | "archived";
  expanded?: boolean;
};

const TEMPLATES: Template[] = [
  { id: "tmpl_welcome", name: "Welcome — workspace created", type: "Welcome", langs: ["en", "de", "es", "fr"], sends: "12,418", open: "62%", click: "21%", edited: "2d ago", owner: { name: "chronark", gh: "18246773" }, status: "production", expanded: true },
  { id: "tmpl_receipt", name: "Receipt — invoice paid", type: "Receipt", langs: ["en", "de", "es", "fr"], sends: "8,124", open: "58%", click: "14%", edited: "11d ago", owner: { name: "chronark", gh: "18246773" }, status: "production" },
  { id: "tmpl_pwreset", name: "Password reset", type: "Password reset", langs: ["en", "de", "es", "fr"], sends: "412", open: "82%", click: "61%", edited: "8d ago", owner: { name: "perkinsjr", gh: "45409975" }, status: "production" },
  { id: "tmpl_quota_warn", name: "Quota warning · 80%", type: "Quota warning", langs: ["en", "de"], sends: "84", open: "44%", click: "18%", edited: "21d ago", owner: { name: "ogzhanolguncu", gh: "21091016" }, status: "production" },
  { id: "tmpl_incident", name: "Incident notification", type: "Incident notification", langs: ["en"], sends: "28", open: "84%", click: "31%", edited: "3d ago", owner: { name: "chronark", gh: "18246773" }, status: "production" },
  { id: "tmpl_2fa_code", name: "2FA verification code", type: "2FA code", langs: ["en", "de", "es", "fr"], sends: "184k", open: "91%", click: "—", edited: "44d ago", owner: { name: "Flo4604", gh: "53355483" }, status: "production" },
  { id: "tmpl_magic_link", name: "Magic sign-in link", type: "Magic link", langs: ["en", "de", "es", "fr"], sends: "84,212", open: "78%", click: "72%", edited: "12d ago", owner: { name: "Flo4604", gh: "53355483" }, status: "production" },
  { id: "tmpl_daily_digest", name: "Daily activity digest", type: "Daily digest", langs: ["en", "de"], sends: "12,084", open: "32%", click: "11%", edited: "8h ago", owner: { name: "perkinsjr", gh: "45409975" }, status: "production" },
  { id: "tmpl_invoice", name: "Invoice issued", type: "Invoice", langs: ["en", "de", "es", "fr"], sends: "1,842", open: "61%", click: "22%", edited: "1mo ago", owner: { name: "chronark", gh: "18246773" }, status: "production" },
  { id: "tmpl_renewal", name: "Renewal reminder · 7d", type: "Renewal reminder", langs: ["en", "de"], sends: "412", open: "54%", click: "19%", edited: "44d ago", owner: { name: "ogzhanolguncu", gh: "21091016" }, status: "production" },
  { id: "tmpl_team_invite", name: "Team invitation", type: "Invite", langs: ["en", "de", "es", "fr"], sends: "284", open: "88%", click: "64%", edited: "6d ago", owner: { name: "perkinsjr", gh: "45409975" }, status: "production" },
  { id: "tmpl_key_revoked", name: "Key revoked alert", type: "Security alert", langs: ["en"], sends: "84", open: "92%", click: "44%", edited: "16d ago", owner: { name: "Flo4604", gh: "53355483" }, status: "production" },
  { id: "tmpl_export_ready", name: "Export ready · download", type: "Notification", langs: ["en"], sends: "184", open: "71%", click: "66%", edited: "2d ago", owner: { name: "ogzhanolguncu", gh: "21091016" }, status: "draft" },
  { id: "tmpl_winback", name: "Winback · come back", type: "Marketing", langs: ["en", "de"], sends: "—", open: "—", click: "—", edited: "94d ago", owner: { name: "chronark", gh: "18246773" }, status: "archived" },
];

function TemplatesTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Templates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 templates · MJML source · click row to expand</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
            {[["all", "14", true], ["production", "12"], ["draft", "1"], ["archived", "1"]].map(([l, n, a]) => (
              <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                {l}<span className="text-fg-dim">{n}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[180px_1fr_140px_140px_72px_72px_72px_70px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span>
        <span>name</span>
        <span>type</span>
        <span>languages</span>
        <span className="text-right">sends</span>
        <span className="text-right">open</span>
        <span className="text-right">click</span>
        <span className="text-right">edited</span>
        <span className="text-right">status</span>
      </div>
      {TEMPLATES.map((t) => <TemplateRow key={t.id} t={t} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>14 templates · sorted by sends/24h</span>
        <span className="font-mono text-[11px] text-fg-dim">storage · 482 KB · 38 versions</span>
      </div>
    </section>
  );
}

function TemplateRow({ t }: { t: Template }) {
  const dim = t.status === "archived";
  const statusCls =
    t.status === "production" ? "text-green" :
    t.status === "draft" ? "text-amber" :
    "text-fg-dim";
  const statusDot =
    t.status === "production" ? "bg-green" :
    t.status === "draft" ? "bg-amber" :
    "bg-fg-dim";
  return (
    <div className={`grid grid-cols-[180px_1fr_140px_140px_72px_72px_72px_70px_80px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${t.expanded ? "bg-cyan/[0.03]" : ""} ${dim ? "opacity-60" : ""}`}>
      <span className="truncate font-mono text-[11px] text-fg">{t.id}</span>
      <span className="truncate text-fg">{t.name}</span>
      <span className="truncate text-fg-muted">{t.type}</span>
      <div className="flex flex-wrap items-center gap-1">
        {t.langs.map((l) => (
          <span key={l} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">{l}</span>
        ))}
      </div>
      <span className="mono-num text-right text-[11px] text-fg">{t.sends}</span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{t.open}</span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{t.click}</span>
      <span className="text-right font-mono text-[10px] text-fg-dim">{t.edited}</span>
      <span className="flex items-center justify-end gap-1.5">
        <img src={`https://avatars.githubusercontent.com/u/${t.owner.gh}?s=32`} alt={t.owner.name} />
        <span className={`inline-flex items-center justify-end gap-1 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
          <span className={`size-1 rounded-full ${statusDot}`} />
          {t.status === "production" ? "prod" : t.status}
        </span>
      </span>
    </div>
  );
}

/* =========================================================================
   EXPANDED TEMPLATE
   ========================================================================= */

function ExpandedTemplate() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
          <span className="font-mono text-[12px] font-medium">tmpl_welcome</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">production</span>
          <span className="font-mono text-[10px] text-fg-dim">Welcome — workspace created</span>
          <span className="rounded border border-cyan/30 bg-cyan/[0.04] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">A/B test active</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Diff</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Send test</button>
          <button className="rounded border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Save</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-2">
        <PreviewPane />
        <SourcePane />
      </div>

      <Variables />
      <ABTest />
      <RecentSends />

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-2">
        <SuppressionChecks />
        <Localization />
      </div>
    </section>
  );
}

function PreviewPane() {
  return (
    <div className="bg-surface p-5">
      <div className="mb-2 flex items-center justify-between">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">preview · rendered · variant A</div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[2px] font-mono text-[10px]">
          <span className="rounded bg-surface px-2 py-px text-fg">desktop</span>
          <span className="rounded px-2 py-px text-fg-muted">mobile</span>
          <span className="rounded px-2 py-px text-fg-muted">plain</span>
        </div>
      </div>
      <div className="overflow-hidden rounded-md border border-line bg-white text-[#18181b]">
        <div className="border-b border-zinc-200 px-5 py-3 text-[11px]">
          <div className="font-mono text-zinc-500">From <span className="text-zinc-800">Unkey &lt;hello@unkey.com&gt;</span></div>
          <div className="font-mono text-zinc-500">To <span className="text-zinc-800">{`{{customer_name}} <{{customer_email}}>`}</span></div>
          <div className="font-mono text-zinc-500">Subject <span className="font-semibold text-zinc-900">Welcome to Unkey, {`{{customer_name}}`}</span></div>
        </div>
        <div className="px-7 py-6">
          <div className="mb-3 inline-flex size-9 items-center justify-center rounded-md bg-zinc-900 font-mono text-[16px] font-bold text-white">U</div>
          <h2 className="text-[20px] font-semibold tracking-tight">Welcome aboard</h2>
          <p className="mt-2 text-[13px] leading-relaxed text-zinc-700">
            Hey <strong>{`{{customer_name}}`}</strong>, your workspace is ready. Your first API key has been issued and is waiting in your dashboard.
          </p>
          <div className="my-4 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2.5 font-mono text-[11px]">
            <div className="text-zinc-500">your first key</div>
            <div className="mt-0.5 text-zinc-900">{`{{api_key_preview}}`}</div>
          </div>
          <a className="mt-1 inline-block rounded-md bg-zinc-900 px-4 py-2 text-[12px] font-semibold text-white">
            Verify your email →
          </a>
          <p className="mt-5 text-[12px] leading-relaxed text-zinc-600">
            You're on the <strong>{`{{plan}}`}</strong> plan. Reply to this email if you need anything — we read every message.
          </p>
          <div className="mt-6 border-t border-zinc-200 pt-3 text-[10px] text-zinc-400">
            Unkey, Inc · 1 Market St, San Francisco · <a className="underline">unsubscribe</a>
          </div>
        </div>
      </div>
    </div>
  );
}

function SourcePane() {
  return (
    <div className="bg-surface-2/30 p-5">
      <div className="mb-2 flex items-center justify-between">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">source · mjml</div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px] font-mono text-[10px]">
          <span className="rounded bg-surface-2 px-2 py-px text-fg">mjml</span>
          <span className="rounded px-2 py-px text-fg-muted">html</span>
          <span className="rounded px-2 py-px text-fg-muted">jsx</span>
        </div>
      </div>
      <pre className="overflow-x-auto rounded-md border border-line bg-surface px-3 py-3 font-mono text-[11px] leading-relaxed">
{`<mjml>
  `}<span className="text-cyan">{`<mj-head>`}</span>{`
    `}<span className="text-fg-muted">{`<mj-title>`}</span>{`Welcome to Unkey`}<span className="text-fg-muted">{`</mj-title>`}</span>{`
    `}<span className="text-fg-muted">{`<mj-preview>`}</span>{`Your workspace is ready.`}<span className="text-fg-muted">{`</mj-preview>`}</span>{`
    `}<span className="text-fg-muted">{`<mj-attributes>`}</span>{`
      `}<span className="text-amber">{`<mj-all`}</span>{` font-family=`}<span className="text-green">{`"Inter, system-ui"`}</span>{` `}<span className="text-amber">{`/>`}</span>{`
    `}<span className="text-fg-muted">{`</mj-attributes>`}</span>{`
  `}<span className="text-cyan">{`</mj-head>`}</span>{`

  `}<span className="text-cyan">{`<mj-body`}</span>{` background-color=`}<span className="text-green">{`"#fafafa"`}</span>{`>
    `}<span className="text-amber">{`<mj-section`}</span>{` padding=`}<span className="text-green">{`"32px 0"`}</span>{`>
      `}<span className="text-amber">{`<mj-column>`}</span>{`
        `}<span className="text-amber">{`<mj-text`}</span>{` font-size=`}<span className="text-green">{`"20px"`}</span>{`>
          Welcome aboard
        `}<span className="text-amber">{`</mj-text>`}</span>{`
        `}<span className="text-amber">{`<mj-text>`}</span>{`
          Hey `}<span className="text-purple">{`{{customer_name}}`}</span>{`,
          your first key is ready:
          `}<span className="text-fg-muted">{`<code>`}</span>{`
            `}<span className="text-purple">{`{{api_key_preview}}`}</span>{`
          `}<span className="text-fg-muted">{`</code>`}</span>{`
        `}<span className="text-amber">{`</mj-text>`}</span>{`
        `}<span className="text-amber">{`<mj-button`}</span>{` href=`}<span className="text-green">{`"{{verify_url}}"`}</span>{`>
          Verify your email →
        `}<span className="text-amber">{`</mj-button>`}</span>{`
      `}<span className="text-amber">{`</mj-column>`}</span>{`
    `}<span className="text-amber">{`</mj-section>`}</span>{`
  `}<span className="text-cyan">{`</mj-body>`}</span>{`
</mjml>`}
      </pre>
      <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-fg-dim">
        <span>42 lines · 2.1 KB · MJML 4.15</span>
        <span>compiles to <span className="text-fg">412 lines</span> HTML · <span className="text-green">passes Litmus</span></span>
      </div>
    </div>
  );
}

function Variables() {
  const vars = [
    { name: "customer_name", type: "string", example: "Andreas Thomas", required: true },
    { name: "customer_email", type: "string", example: "andreas@unkey.com", required: true },
    { name: "api_key_preview", type: "string", example: "uk_live_abc...XyZ4", required: true },
    { name: "verify_url", type: "url", example: "https://unkey.com/verify?t=…", required: true },
    { name: "plan", type: "enum", example: "pro", required: false },
    { name: "workspace_name", type: "string", example: "chronark-main", required: false },
  ];
  return (
    <div className="border-t border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Variables</h4>
          <div className="font-mono text-[10px] text-fg-dim">6 required · 2 optional · validated at send-time</div>
        </div>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">+ Add variable</a>
      </div>
      <div className="grid grid-cols-[1fr_80px_1fr_80px] gap-3 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>name</span><span>type</span><span>example</span><span className="text-right">required</span>
      </div>
      {vars.map((v) => (
        <div key={v.name} className="grid grid-cols-[1fr_80px_1fr_80px] items-center gap-3 border-b border-line px-3 py-1.5 font-mono text-[11px] last:border-b-0">
          <span className="text-purple">{`{{${v.name}}}`}</span>
          <span className="text-fg-dim">{v.type}</span>
          <span className="truncate text-fg-muted">{v.example}</span>
          <span className={`text-right text-[10px] uppercase tracking-wider ${v.required ? "text-amber" : "text-fg-dim"}`}>
            {v.required ? "required" : "optional"}
          </span>
        </div>
      ))}
    </div>
  );
}

function ABTest() {
  return (
    <div className="border-t border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">A/B test · subject line</h4>
          <div className="font-mono text-[10px] text-fg-dim">50/50 split · 14d ago started · 6,184 / 6,234 sends</div>
        </div>
        <span className="rounded-full border border-cyan/30 bg-cyan/[0.04] px-2 py-px font-mono text-[10px] text-cyan">variant B leading +4.2%</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded border border-line bg-surface-2/40 px-3 py-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">variant A · control</span>
            <span className="font-mono text-[10px] text-fg-dim">50%</span>
          </div>
          <div className="mt-2 text-[12px] text-fg">"Welcome to Unkey, {`{{customer_name}}`}"</div>
          <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px]">
            <div><div className="text-fg-dim">sends</div><div className="mono-num text-fg">6,184</div></div>
            <div><div className="text-fg-dim">open</div><div className="mono-num text-fg">61.4%</div></div>
            <div><div className="text-fg-dim">click</div><div className="mono-num text-fg">19.2%</div></div>
          </div>
        </div>
        <div className="rounded border border-cyan/30 bg-cyan/[0.04] px-3 py-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">variant B · winning</span>
            <span className="font-mono text-[10px] text-fg-dim">50%</span>
          </div>
          <div className="mt-2 text-[12px] text-fg">"Your workspace is ready, {`{{customer_name}}`} →"</div>
          <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px]">
            <div><div className="text-fg-dim">sends</div><div className="mono-num text-fg">6,234</div></div>
            <div><div className="text-fg-dim">open</div><div className="mono-num text-cyan">63.8%</div></div>
            <div><div className="text-fg-dim">click</div><div className="mono-num text-cyan">23.4%</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecentSends() {
  const rows = [
    { to: "andreas@fireworks.ai", subj: "Your workspace is ready, Andreas →", status: "delivered", openedAt: "2m ago", clickedAt: "1m ago", uid: "u_4mKfJa" },
    { to: "ben@cal.com", subj: "Your workspace is ready, Ben →", status: "delivered", openedAt: "8m ago", clickedAt: "—", uid: "u_2pLwSm" },
    { to: "florian@dub.co", subj: "Welcome to Unkey, Florian", status: "delivered", openedAt: "11m ago", clickedAt: "10m ago", uid: "u_5xVnPl" },
    { to: "jonas@papermark.io", subj: "Your workspace is ready, Jonas →", status: "delivered", openedAt: "—", clickedAt: "—", uid: "u_8tBxKn" },
    { to: "han@mintlify.com", subj: "Welcome to Unkey, Han", status: "delivered", openedAt: "1h ago", clickedAt: "—", uid: "u_6qZf3t" },
    { to: "test+bounce@no-such-domain.dev", subj: "Welcome to Unkey, test", status: "bounced", openedAt: "—", clickedAt: "—", uid: "u_bnc_412" },
    { to: "alex@formbricks.com", subj: "Your workspace is ready, Alex →", status: "delivered", openedAt: "1h ago", clickedAt: "1h ago", uid: "u_9pLrKn" },
    { to: "ola@aws-customer.com", subj: "Welcome to Unkey, Ola", status: "spam-folder", openedAt: "—", clickedAt: "—", uid: "u_spm_184" },
    { to: "tim@midday.ai", subj: "Your workspace is ready, Tim →", status: "delivered", openedAt: "2h ago", clickedAt: "—", uid: "u_1jHsKn" },
    { to: "rohan@cal.com", subj: "Welcome to Unkey, Rohan", status: "delivered", openedAt: "3h ago", clickedAt: "2h ago", uid: "u_3kFq8nR" },
    { to: "sam@badactor.test", subj: "Welcome to Unkey, sam", status: "complained", openedAt: "4h ago", clickedAt: "—", uid: "u_cmp_004" },
    { to: "ines@formbricks.com", subj: "Your workspace is ready, Ines →", status: "delivered", openedAt: "5h ago", clickedAt: "5h ago", uid: "u_4xKfJa6" },
  ];
  return (
    <div className="border-t border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Recent sends · tmpl_welcome</h4>
          <div className="font-mono text-[10px] text-fg-dim">12 of 12,418 · last 6h</div>
        </div>
        <Link to="/app/logs" className="font-mono text-[10px] text-fg-muted hover:text-fg">tail logs →</Link>
      </div>
      <div className="grid grid-cols-[1fr_2fr_90px_90px_90px_90px] gap-3 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>to</span>
        <span>subject</span>
        <span className="text-right">status</span>
        <span className="text-right">opened</span>
        <span className="text-right">clicked</span>
        <span className="text-right">recipient</span>
      </div>
      {rows.map((r, i) => {
        const tone =
          r.status === "delivered" ? "text-green" :
          r.status === "bounced" ? "text-red" :
          r.status === "complained" ? "text-amber" :
          r.status === "spam-folder" ? "text-amber" : "text-fg-muted";
        const dot =
          r.status === "delivered" ? "bg-green" :
          r.status === "bounced" ? "bg-red" :
          r.status === "complained" ? "bg-amber" :
          r.status === "spam-folder" ? "bg-amber" : "bg-fg-muted";
        return (
          <div key={i} className="grid grid-cols-[1fr_2fr_90px_90px_90px_90px] items-center gap-3 border-b border-line px-3 py-1.5 font-mono text-[11px] last:border-b-0">
            <span className="truncate text-fg">{r.to}</span>
            <span className="truncate text-fg-muted">{r.subj}</span>
            <span className={`inline-flex items-center justify-end gap-1.5 text-[10px] ${tone}`}>
              <span className={`size-1 rounded-full ${dot}`} />
              {r.status}
            </span>
            <span className="text-right text-fg-muted">{r.openedAt}</span>
            <span className="text-right text-fg-muted">{r.clickedAt}</span>
            <Link to="/app/identity" className="text-right text-fg-dim hover:text-fg">{r.uid}</Link>
          </div>
        );
      })}
    </div>
  );
}

function SuppressionChecks() {
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Suppression checks</h4>
        <span className="rounded-full border border-green/30 bg-green/[0.04] px-2 py-px font-mono text-[10px] text-green">none for this template</span>
      </div>
      <div className="space-y-1.5 font-mono text-[11px]">
        <CheckLine label="hard-bounce list" status="clean" detail="0 recipients in the last 12,418 sends" />
        <CheckLine label="complaint list" status="clean" detail="0 abuse@ feedback events" />
        <CheckLine label="manual suppression" status="clean" detail="0 entries · workspace-scoped" />
        <CheckLine label="global blocklist" status="clean" detail="upstream: SES + SendGrid intersection" />
        <CheckLine label="role accounts" status="warn" detail="2 sends to noreply@ / postmaster@ skipped" />
      </div>
    </div>
  );
}

function CheckLine({ label, status, detail }: { label: string; status: "clean" | "warn" | "fail"; detail: string }) {
  const cls = status === "clean" ? "text-green" : status === "warn" ? "text-amber" : "text-red";
  const dot = status === "clean" ? "bg-green" : status === "warn" ? "bg-amber" : "bg-red";
  return (
    <div className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
      <span className={`size-1 rounded-full ${dot}`} />
      <span className="text-fg">{label}</span>
      <span className="ml-auto text-fg-dim">{detail}</span>
      <span className={`rounded border px-1.5 py-px text-[9px] uppercase tracking-wider ${cls === "text-green" ? "border-green/30 bg-green/[0.05] text-green" : cls === "text-amber" ? "border-amber/30 bg-amber/[0.06] text-amber" : "border-red/30 bg-red/[0.05] text-red"}`}>
        {status}
      </span>
    </div>
  );
}

function Localization() {
  const langs = [
    { code: "en", name: "English", coverage: 100, sends: "8,124", primary: true },
    { code: "de", name: "Deutsch", coverage: 100, sends: "2,418" },
    { code: "es", name: "Español", coverage: 96, sends: "1,184" },
    { code: "fr", name: "Français", coverage: 88, sends: "692" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Localization</h4>
          <div className="font-mono text-[10px] text-fg-dim">4 variants · auto-pick by user.locale</div>
        </div>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">+ language</a>
      </div>
      <div className="space-y-1.5">
        {langs.map((l) => (
          <div key={l.code} className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-2.5 py-2 font-mono text-[11px]">
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-muted">{l.code}</span>
            <span className="text-fg">{l.name}</span>
            {l.primary && <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px text-[9px] uppercase tracking-wider text-cyan">primary</span>}
            <span className="ml-auto text-fg-dim">{l.sends}/24h</span>
            <div className="h-1 w-20 overflow-hidden rounded bg-surface">
              <span className={`block h-full ${l.coverage === 100 ? "bg-green" : "bg-amber"}`} style={{ width: `${l.coverage}%` }} />
            </div>
            <span className={l.coverage === 100 ? "text-green" : "text-amber"}>{l.coverage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   DELIVERABILITY STREAM
   ========================================================================= */

const STREAM = [
  { ts: "10:42:18.412", tmpl: "tmpl_2fa_code", to: "andreas@fireworks.ai", uid: "u_4mKfJa", provider: "Resend", status: "delivered", reason: "—", esp: "Gmail · accepted · 84ms", live: true },
  { ts: "10:42:18.398", tmpl: "tmpl_magic_link", to: "ben@cal.com", uid: "u_2pLwSm", provider: "Resend", status: "delivered", reason: "—", esp: "Gmail · accepted · 92ms" },
  { ts: "10:42:18.371", tmpl: "tmpl_welcome", to: "florian@dub.co", uid: "u_5xVnPl", provider: "Postmark", status: "delivered", reason: "—", esp: "FastMail · accepted · 124ms" },
  { ts: "10:42:18.344", tmpl: "tmpl_2fa_code", to: "rohan@cal.com", uid: "u_3kFq8nR", provider: "Resend", status: "delivered", reason: "—", esp: "Gmail · accepted · 88ms" },
  { ts: "10:42:18.321", tmpl: "tmpl_receipt", to: "old@aol.com", uid: "u_aol_184", provider: "Resend", status: "bounced-hard", reason: "550 · mailbox does not exist", esp: "AOL · 5.1.1 · permanent" },
  { ts: "10:42:18.298", tmpl: "tmpl_daily_digest", to: "tim@midday.ai", uid: "u_1jHsKn", provider: "Resend", status: "delivered", reason: "—", esp: "Google Apps · accepted · 78ms" },
  { ts: "10:42:18.271", tmpl: "tmpl_pwreset", to: "alex@formbricks.com", uid: "u_9pLrKn", provider: "Resend", status: "delivered", reason: "—", esp: "Gmail · accepted · 91ms" },
  { ts: "10:42:18.244", tmpl: "tmpl_quota_warn", to: "ines@formbricks.com", uid: "u_4xKfJa6", provider: "SES", status: "deferred", reason: "421 · Outlook ratelimit · queued", esp: "Outlook · 4.7.0 · soft" },
  { ts: "10:42:18.218", tmpl: "tmpl_invoice", to: "billing@dub.co", uid: "u_inv_412", provider: "Postmark", status: "delivered", reason: "—", esp: "Google Apps · accepted · 102ms" },
  { ts: "10:42:18.198", tmpl: "tmpl_magic_link", to: "han@mintlify.com", uid: "u_6qZf3t", provider: "Resend", status: "delivered", reason: "—", esp: "Gmail · accepted · 94ms" },
  { ts: "10:42:18.171", tmpl: "tmpl_welcome", to: "test+spm@yahoo.com", uid: "u_spm_184", provider: "Resend", status: "spam-folder", reason: "Yahoo placed in junk", esp: "Yahoo · 250 OK · low-engagement" },
  { ts: "10:42:18.144", tmpl: "tmpl_2fa_code", to: "ola@aws-customer.com", uid: "u_aws_312", provider: "Resend", status: "delivered", reason: "—", esp: "Gmail · accepted · 81ms" },
  { ts: "10:42:18.118", tmpl: "tmpl_team_invite", to: "ade@stale-domain.io", uid: "u_inv_888", provider: "Resend", status: "complained", reason: "abuse@ feedback loop", esp: "AOL · 421 · suppression added" },
  { ts: "10:42:18.091", tmpl: "tmpl_renewal", to: "lou@papermark.io", uid: "u_renew_4", provider: "Postmark", status: "delivered", reason: "—", esp: "Google Apps · accepted · 84ms" },
  { ts: "10:42:18.064", tmpl: "tmpl_incident", to: "sam@unkey.com", uid: "u_inc_001", provider: "SES", status: "delivered", reason: "—", esp: "Google Apps · accepted · 102ms" },
  { ts: "10:42:18.041", tmpl: "tmpl_2fa_code", to: "jonas@papermark.io", uid: "u_8tBxKn", provider: "Resend", status: "delivered", reason: "—", esp: "Gmail · accepted · 88ms" },
];

function DeliverabilityStream() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="text-[13px] font-medium">Live deliverability stream</span>
        <span className="font-mono text-[11px] text-fg-muted">workspace · 412k/24h</span>
        <Link to="/app/logs" className="ml-auto font-mono text-[10px] text-fg-muted hover:text-fg">tail logs →</Link>
      </div>
      <div className="grid grid-cols-[120px_140px_1fr_90px_90px_90px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>template</span>
        <span>recipient · esp feedback</span>
        <span className="text-right">via</span>
        <span className="text-right">recipient</span>
        <span className="text-right">status</span>
      </div>
      <div className="max-h-[440px] overflow-y-auto">
        {STREAM.map((r, i) => {
          const tone =
            r.status === "delivered" ? "text-green" :
            r.status === "bounced-hard" ? "text-red" :
            r.status === "deferred" ? "text-amber" :
            r.status === "complained" ? "text-amber" :
            r.status === "spam-folder" ? "text-amber" : "text-fg-muted";
          const dot =
            r.status === "delivered" ? "bg-green" :
            r.status === "bounced-hard" ? "bg-red" :
            r.status === "deferred" ? "bg-amber" :
            r.status === "complained" ? "bg-amber" :
            r.status === "spam-folder" ? "bg-amber" : "bg-fg-muted";
          return (
            <div key={i} className={`grid grid-cols-[120px_140px_1fr_90px_90px_90px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2 ${i === 0 ? "bg-green/[0.02]" : ""}`}>
              <span className="text-fg-dim mono-num">
                {r.live && <span className="mr-1 inline-block size-1 -translate-y-px rounded-full bg-green align-middle" />}
                {r.ts}
              </span>
              <span className="truncate text-fg-muted">{r.tmpl}</span>
              <span className="min-w-0 truncate">
                <span className="text-fg">{r.to}</span>
                <span className="ml-2 text-fg-dim">· {r.esp}</span>
              </span>
              <span className="text-right text-fg-muted">{r.provider}</span>
              <Link to="/app/identity" className="truncate text-right text-fg-dim hover:text-fg">{r.uid}</Link>
              <span className={`inline-flex items-center justify-end gap-1.5 text-[10px] ${tone}`}>
                <span className={`size-1 rounded-full ${dot}`} />
                {r.status}
              </span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing 16 of <strong className="text-fg mono-num">412,184</strong> · last 24h</span>
        <span className="font-mono text-fg-dim">tail follow ON · ⏸ pause</span>
      </div>
    </div>
  );
}

/* =========================================================================
   SUPPRESSION LIST
   ========================================================================= */

const SUPPRESSED = [
  { addr: "old@aol.com", reason: "hard-bounce", added: "12d ago", by: "auto" },
  { addr: "test+bounce@no-such-domain.dev", reason: "hard-bounce", added: "8d ago", by: "auto" },
  { addr: "sam@badactor.test", reason: "complaint", added: "4h ago", by: "auto" },
  { addr: "ade@stale-domain.io", reason: "complaint", added: "1m ago", by: "auto" },
  { addr: "noreply@example.com", reason: "manual", added: "84d ago", by: "chronark" },
  { addr: "robots+abuse@gmail.com", reason: "complaint", added: "1d ago", by: "auto" },
  { addr: "test@no-mx.test", reason: "hard-bounce", added: "44d ago", by: "auto" },
  { addr: "inactive@aol.com", reason: "hard-bounce", added: "60d ago", by: "auto" },
  { addr: "eu-user@bounced.de", reason: "hard-bounce", added: "21d ago", by: "auto" },
  { addr: "jp-user@bounced.jp", reason: "hard-bounce", added: "18d ago", by: "auto" },
];

function SuppressionList() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Suppression list</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">412 addresses · 384 hard-bounce · 24 complaint · 4 manual</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Export</button>
      </div>
      <div className="flex flex-wrap gap-1.5 border-b border-line bg-surface-2 px-4 py-2">
        {[
          ["all", "412", true],
          ["hard-bounce", "384"],
          ["complaint", "24"],
          ["manual", "4"],
        ].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] ${a ? "border-fg-muted bg-surface text-fg" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>
            {l}<span className="text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="grid grid-cols-[1fr_110px_80px_70px_70px] gap-2 border-b border-line bg-surface px-4 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>address</span>
        <span>reason</span>
        <span>added</span>
        <span>by</span>
        <span className="text-right">action</span>
      </div>
      <div className="max-h-[440px] overflow-y-auto">
        {SUPPRESSED.map((s, i) => {
          const tone = s.reason === "hard-bounce" ? "text-red" : s.reason === "complaint" ? "text-amber" : "text-fg-muted";
          return (
            <div key={i} className="grid grid-cols-[1fr_110px_80px_70px_70px] items-center gap-2 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
              <span className="truncate text-fg">{s.addr}</span>
              <span className={tone}>{s.reason}</span>
              <span className="text-fg-dim">{s.added}</span>
              <span className="text-fg-muted">{s.by}</span>
              <button className="text-right text-[10px] text-fg-muted hover:text-fg">clear</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   PROVIDER ROUTING
   ========================================================================= */

function ProviderRouting() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Provider routing</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">multi-ESP failover · AI-gateway-style · per-message</div>
        </div>
        <Link to="/app/gateway" className="font-mono text-[10px] text-fg-muted hover:text-fg">routing rules →</Link>
      </div>
      <div className="grid grid-cols-[140px_1fr_120px_72px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>provider</span>
        <span>role · health</span>
        <span className="text-right">share · 24h</span>
        <span className="text-right">p99</span>
      </div>
      {[
        { name: "Resend", role: "primary", color: "green" as const, health: "healthy · 99.94%", share: 84, latency: "118ms" },
        { name: "Postmark", role: "fallback", color: "fg" as const, health: "healthy · 99.91%", share: 11, latency: "212ms" },
        { name: "AWS SES", role: "final", color: "fg-muted" as const, health: "healthy · 99.82%", share: 5, latency: "284ms" },
      ].map((p) => (
        <div key={p.name} className="grid grid-cols-[140px_1fr_120px_72px] items-center gap-3 border-t border-line px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className={`size-2 rounded-full ${p.color === "green" ? "bg-green ring-3 ring-green/15" : p.color === "fg" ? "bg-fg-muted" : "bg-fg-dim"}`} />
            <span className="font-mono text-[12px] font-medium text-fg">{p.name}</span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">{p.role}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[11px] text-fg-muted">{p.health}</span>
            <div className="h-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${p.color === "green" ? "bg-green" : "bg-fg-muted"}`} style={{ width: `${p.share}%` }} />
            </div>
          </div>
          <span className="mono-num text-right text-[11px] text-fg">{p.share}%</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{p.latency}</span>
        </div>
      ))}
      <div className="border-t border-line bg-amber/[0.02] px-5 py-3">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="size-1.5 rounded-full bg-amber ring-3 ring-amber/15" />
          <span className="text-amber">last failover · 3d ago</span>
          <span className="text-fg-muted">· Resend rate-limited (429) · 4,184 messages re-routed to Postmark · 0 lost</span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px]">
          <KV k="strategy" v="primary → fallback" />
          <KV k="failover trigger" v="2 fails in 30s OR 429" />
          <KV k="rebalance" v="every 5min" />
        </div>
      </div>
    </div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded border border-line bg-surface px-2 py-1.5">
      <div className="text-fg-dim">{k}</div>
      <div className="mt-0.5 truncate text-fg">{v}</div>
    </div>
  );
}

/* =========================================================================
   REPUTATION
   ========================================================================= */

function Reputation() {
  // 30 buckets per domain (sender score)
  const sUnkey = [78, 80, 81, 82, 83, 84, 85, 86, 86, 87, 88, 88, 89, 89, 90, 91, 91, 92, 92, 92, 93, 93, 94, 94, 94, 95, 95, 95, 96, 96];
  const sMail = [70, 71, 72, 72, 73, 74, 74, 75, 76, 76, 77, 78, 78, 79, 80, 80, 81, 81, 82, 83, 83, 84, 84, 85, 85, 86, 86, 87, 87, 88];
  const sNotif = [82, 82, 83, 83, 84, 85, 85, 85, 86, 86, 86, 87, 87, 87, 88, 88, 89, 89, 89, 90, 90, 90, 91, 91, 91, 92, 92, 92, 93, 93];
  const w = 480, h = 100;
  const mk = (vals: number[]) => `M${vals.map((v, i) => `${(i / (vals.length - 1)) * w},${h - ((v - 50) / 50) * h * 0.92}`).join(" L")}`;
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Reputation</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">per-domain sender-score · IP reputation · blocklists</div>
        </div>
        <span className="rounded-full border border-green/30 bg-green/[0.04] px-2 py-px font-mono text-[10px] text-green">listed on blocklists · 0 (clean)</span>
      </div>
      <div className="px-5 py-4">
        <div className="mb-2 flex items-center justify-between">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">sender-score · 30d</div>
          <div className="flex gap-3 font-mono text-[10px]">
            <span className="flex items-center gap-1.5 text-green"><span className="block h-px w-3 bg-green" />unkey.com</span>
            <span className="flex items-center gap-1.5 text-fg-muted"><span className="block h-px w-3 bg-fg-muted" />mail.unkey.com</span>
            <span className="flex items-center gap-1.5 text-cyan"><span className="block h-px w-3 bg-cyan" />notifications.unkey.app</span>
          </div>
        </div>
        <svg className="h-[100px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
          {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
          <path d={mk(sMail)} fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.4" />
          <path d={mk(sNotif)} fill="none" stroke="var(--color-cyan)" strokeWidth="1.4" />
          <path d={mk(sUnkey)} fill="none" stroke="var(--color-green)" strokeWidth="1.6" />
        </svg>
        <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
          {[
            { d: "unkey.com", v: "96", trend: "+3 in 30d", color: "green" as const },
            { d: "mail.unkey.com", v: "88", trend: "+8 in 30d", color: "fg" as const },
            { d: "notifications.unkey.app", v: "93", trend: "+1 in 30d", color: "cyan" as const },
          ].map((d) => (
            <div key={d.d} className="rounded border border-line bg-surface-2 px-2.5 py-1.5">
              <div className="text-fg-dim">{d.d}</div>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className={`mono-num text-[14px] font-semibold ${d.color === "green" ? "text-green" : d.color === "cyan" ? "text-cyan" : "text-fg"}`}>{d.v}</span>
                <span className="text-green">↑ {d.trend}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3 font-mono text-[10px]">
          <KV k="Spamhaus" v="not listed · clean" />
          <KV k="Spamcop" v="not listed · clean" />
          <KV k="Barracuda" v="not listed · clean" />
          <KV k="SURBL" v="not listed · clean" />
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   WEBHOOKS MINI + SPAM ANALYSIS
   ========================================================================= */

function WebhooksMini() {
  const hooks = [
    { name: "billing-sync", url: "api.fireworks.ai/.../webhooks", events: ["delivered", "bounced", "complained"], rate: "100%" },
    { name: "papermark-audit", url: "audit.papermark.io/...", events: ["delivered", "bounced", "complained", "clicked"], rate: "99.97%" },
    { name: "midday-slack", url: "hooks.slack.com/...", events: ["bounced", "complained"], rate: "92.1%", warn: true },
    { name: "internal-cdc", url: "internal.unkey.com/cdc", events: ["delivered", "opened", "clicked"], rate: "100%" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Webhook subscribers</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 endpoints subscribed to email events</div>
        </div>
        <Link to="/app/webhooks" className="font-mono text-[10px] text-fg-muted hover:text-fg">manage →</Link>
      </div>
      {hooks.map((h, i) => (
        <Link key={i} to="/app/webhook" className="grid grid-cols-[1fr_70px_60px] items-center gap-3 border-t border-line px-4 py-2 hover:bg-surface-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${h.warn ? "bg-amber" : "bg-green"}`} />
              <span className="text-[12px] font-medium">{h.name}</span>
            </div>
            <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{h.url}</div>
            <div className="mt-1 flex flex-wrap gap-1">
              {h.events.map((e) => (
                <span key={e} className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[9px] text-fg-muted">{e}</span>
              ))}
            </div>
          </div>
          <span className={`mono-num text-right text-[11px] ${h.warn ? "text-amber" : "text-fg-muted"}`}>{h.rate}</span>
          <span className="text-right text-fg-dim">→</span>
        </Link>
      ))}
    </div>
  );
}

function SpamAnalysis() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Spam analysis · tmpl_welcome</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">SpamAssassin · GMail Postmaster · Outlook SNDS</div>
        </div>
        <span className="rounded-full border border-green/30 bg-green/[0.04] px-2 py-px font-mono text-[10px] text-green">passes</span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-2">
        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">SpamAssassin</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="mono-num text-[28px] font-semibold tracking-tighter text-green">0.4</span>
            <span className="text-[11px] text-fg-muted">/ 5.0 threshold</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-green" style={{ width: `${(0.4 / 5) * 100}%` }} />
          </div>
          <div className="mt-3 space-y-1 font-mono text-[10px]">
            {[
              { label: "MISSING_HEADERS", v: "0.0", ok: true },
              { label: "HTML_MIME_NO_HTML_TAG", v: "0.0", ok: true },
              { label: "DKIM_VALID_AU", v: "-0.1", ok: true },
              { label: "URI_HEX_OBFUSCATE", v: "0.4", ok: true },
              { label: "RDNS_NONE", v: "0.0", ok: true },
            ].map((r) => (
              <div key={r.label} className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-2 py-1">
                <span className="text-fg-muted">{r.label}</span>
                <span className={r.ok ? "text-fg-dim" : "text-amber"}>{r.v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">GMail Postmaster</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-[16px] font-semibold text-green">HIGH</span>
            <span className="text-[11px] text-fg-muted">domain reputation</span>
          </div>
          <div className="mt-3 space-y-1.5">
            <Bar label="domain reputation" value="HIGH" pct={92} color="green" />
            <Bar label="IP reputation" value="HIGH" pct={88} color="green" />
            <Bar label="spam rate" value="0.04%" pct={2} color="green" />
            <Bar label="feedback loop" value="0.001%" pct={1} color="green" />
            <Bar label="auth (DMARC)" value="100%" pct={100} color="green" />
            <Bar label="encryption (TLS)" value="100%" pct={100} color="green" />
          </div>
          <div className="mt-3 border-t border-line pt-2.5 font-mono text-[10px] text-fg-dim">
            updated 1h ago · monitored 14d · sample size 184k
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar({ label, value, pct, color }: { label: string; value: string; pct: number; color: "green" | "amber" }) {
  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-fg-muted">{label}</span>
        <span className={color === "green" ? "text-green" : "text-amber"}>{value}</span>
      </div>
      <div className="mt-0.5 h-1 overflow-hidden rounded bg-surface-2">
        <span className={`block h-full ${color === "green" ? "bg-green" : "bg-amber"}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
