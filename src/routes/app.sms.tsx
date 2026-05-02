import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/sms")({
  component: SmsPage,
});

function SmsPage() {
  return (
    <>
      <Header />
      <Stats />
      <SendersCard />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.4fr]">
        <TemplatesMini />
        <SelectedTemplate />
      </div>
      <CountryPricing />
      <RecentSendsTable />
      <FraudCard />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <VerificationFlows />
        <VoiceCard />
        <CostForecast />
      </div>
      <CarrierComplaints />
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
          <span className="text-fg">SMS &amp; voice</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">SMS &amp; voice</h1>
        <div className="mt-1.5 text-xs text-fg-muted">
          <strong className="text-fg mono-num">412k</strong> SMS ·
          <strong className="text-fg mono-num"> 4.2k</strong> verification codes ·
          <strong className="text-fg mono-num"> 84</strong> voice calls 24h ·
          <strong className="text-fg mono-num"> 8</strong> senders ·
          workspace <span className="font-mono text-fg">chronark</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↻ Test SMS</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export deliveries</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New template</button>
      </div>
    </section>
  );
}

function Stats() {
  const k = [
    { lbl: "SMS sent · 24h", v: "412k", delta: "↑ 4% vs prev 24h", up: true, spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "Verification codes", v: "4.2k", delta: "OTP + magic-link", spark: "M0,14 L20,12 L40,11 L60,10 L80,9" },
    { lbl: "Voice calls", v: "84", delta: "P0/P1 escalations", spark: "M0,18 L20,17 L40,16 L60,15 L80,14" },
    { lbl: "Delivery rate", v: "98.4", unit: "%", delta: "vs 99.1% target", color: "amber" as const, spark: "M0,8 L20,9 L40,10 L60,11 L80,11" },
    { lbl: "Avg cost", v: "$0.0084", delta: "blended /SMS", spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
    { lbl: "Failed · 24h", v: "412", delta: "1.6% failed", color: "amber" as const, spark: "M0,14 L20,12 L40,15 L60,11 L80,12" },
    { lbl: "Countries", v: "47", delta: "served last 24h", spark: "M0,10 L20,10 L40,10 L60,10 L80,10" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-4 py-3.5">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1 text-[22px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3 h-5 w-12" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   SENDERS / NUMBERS
   ========================================================================= */

type Sender = {
  id: string;
  number: string;
  type: "long-code" | "short-code" | "alpha" | "shared-pool";
  region: string;
  throughput: string;
  optOut: string;
  status: string;
};

const SENDERS: Sender[] = [
  { id: "snd_us_main", number: "+1-415-555-0102", type: "long-code", region: "US · 10DLC registered", throughput: "100 msg/sec", optOut: "0.4%", status: "registered" },
  { id: "snd_us_otp", number: "UNKEY-67890", type: "short-code", region: "US · CTIA approved", throughput: "500 msg/sec", optOut: "0.2%", status: "approved" },
  { id: "snd_uk_main", number: "+44-7700-900-512", type: "long-code", region: "UK · Ofcom registered", throughput: "60 msg/sec", optOut: "0.6%", status: "active" },
  { id: "snd_de_alpha", number: "UnkeyOTP", type: "alpha", region: "DE · BNetzA filed", throughput: "30 msg/sec", optOut: "0.1%", status: "active" },
  { id: "snd_eu_otp", number: "447700900184", type: "long-code", region: "EU · multi-country", throughput: "40 msg/sec", optOut: "0.5%", status: "active" },
  { id: "snd_au_alpha", number: "Unkey", type: "alpha", region: "AU · ACMA registered", throughput: "20 msg/sec", optOut: "0.3%", status: "active" },
  { id: "snd_in_dlt", number: "+91-9876-5XX-XXX", type: "long-code", region: "IN · DLT template", throughput: "10 msg/sec", optOut: "0.8%", status: "active" },
  { id: "snd_pool_fallback", number: "shared-pool", type: "shared-pool", region: "fallback · 47 countries", throughput: "best-effort", optOut: "—", status: "fallback" },
];

function SendersCard() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Senders &amp; numbers</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 active senders · long-codes, short-codes, alpha-IDs, shared pool fallback</div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Buy number</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Register short-code</button>
        </div>
      </div>
      <div className="grid grid-cols-[180px_1fr_120px_110px_80px_90px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>number / id</span>
        <span>region · regulatory</span>
        <span>type</span>
        <span className="text-right">throughput</span>
        <span className="text-right">opt-out</span>
        <span className="text-right">status</span>
      </div>
      {SENDERS.map((s) => (
        <div key={s.id} className="grid grid-cols-[180px_1fr_120px_110px_80px_90px] items-center gap-3 border-t border-line px-4 py-2.5 text-[12px] hover:bg-surface-2">
          <div>
            <div className="font-mono text-[12px] text-fg">{s.number}</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{s.id}</div>
          </div>
          <span className="truncate font-mono text-[11px] text-fg-muted">{s.region}</span>
          <span className={`inline-flex w-fit items-center rounded border px-1.5 py-px font-mono text-[10px] ${
            s.type === "long-code" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" :
            s.type === "short-code" ? "border-purple/30 bg-purple/[0.06] text-purple" :
            s.type === "alpha" ? "border-amber/30 bg-amber/[0.06] text-amber" :
            "border-line-strong bg-surface-2 text-fg-muted"
          }`}>{s.type}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{s.throughput}</span>
          <span className={`mono-num text-right text-[11px] ${
            s.optOut === "—" ? "text-fg-dim" :
            parseFloat(s.optOut) < 0.5 ? "text-green" :
            parseFloat(s.optOut) < 1.5 ? "text-fg-muted" : "text-amber"
          }`}>{s.optOut}</span>
          <span className={`text-right font-mono text-[10px] uppercase tracking-wider ${
            s.status === "fallback" ? "text-fg-dim" : "text-green"
          }`}>{s.status}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   TEMPLATES MINI
   ========================================================================= */

const SMS_TEMPLATES = [
  { id: "sms_otp_verify", name: "SMS-OTP-verify", lastSent: "12s", optOut: "0.1%", selected: true },
  { id: "sms_magic_link", name: "SMS-magic-link", lastSent: "47s", optOut: "0.2%" },
  { id: "sms_inc_page", name: "SMS-incident-page", lastSent: "12m", optOut: "—" },
  { id: "sms_quota_alert", name: "SMS-quota-alert", lastSent: "1h", optOut: "0.4%" },
  { id: "sms_payment_failed", name: "SMS-payment-failed", lastSent: "22m", optOut: "0.3%" },
  { id: "sms_cust_2fa", name: "SMS-customer-2fa", lastSent: "8s", optOut: "0.2%" },
  { id: "sms_friend_invite", name: "SMS-friend-invite", lastSent: "4h", optOut: "0.7%" },
  { id: "sms_renewal", name: "SMS-renewal-reminder", lastSent: "6h", optOut: "0.5%" },
];

function TemplatesMini() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Templates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 templates · click to expand</div>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_70px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>name</span>
        <span className="text-right">last</span>
        <span className="text-right">opt-out</span>
      </div>
      {SMS_TEMPLATES.map((t) => (
        <div key={t.id} className={`grid grid-cols-[1fr_70px_70px] items-center gap-3 border-t border-line px-4 py-2.5 text-[12px] hover:bg-surface-2 ${t.selected ? "bg-purple/[0.04]" : ""}`}>
          <div>
            <div className="text-fg">{t.name}</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{t.id}</div>
          </div>
          <span className="mono-num text-right text-[10px] text-fg-muted">{t.lastSent}</span>
          <span className={`mono-num text-right text-[11px] ${
            t.optOut === "—" ? "text-fg-dim" :
            parseFloat(t.optOut) < 0.3 ? "text-green" :
            parseFloat(t.optOut) < 0.6 ? "text-fg-muted" : "text-amber"
          }`}>{t.optOut}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   SELECTED TEMPLATE — SMS-OTP-verify
   ========================================================================= */

function SelectedTemplate() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">selected</span>
          <span className="font-mono text-[11px] text-fg">sms_otp_verify</span>
          <span className="text-[13px] font-medium text-fg">SMS-OTP-verify</span>
        </div>
        <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Edit</button>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_1.1fr]">
        {/* iPhone Messages preview */}
        <div className="bg-surface px-5 py-4">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">preview · iPhone Messages</div>
          <div className="rounded-2xl border border-line-strong bg-gradient-to-b from-[#0a0a0e] to-[#1a1a20] px-4 py-4">
            <div className="mb-2 text-center font-mono text-[10px] text-white/50">UnkeyOTP · now</div>
            <div className="flex justify-start">
              <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-[#2a2a35] px-3.5 py-2 text-[12px] text-white">
                Your Unkey verification code is <span className="font-mono font-semibold">412908</span>. Valid for 5 minutes. Don't share.
              </div>
            </div>
            <div className="mt-2 text-left font-mono text-[9px] text-white/40">delivered · 84ms · Twilio · US</div>
          </div>
          <div className="mt-3 space-y-1.5 text-[11px]">
            <div className="flex justify-between border-b border-line py-1.5">
              <span className="text-fg-muted">variables</span>
              <span className="font-mono text-fg">{`{{code}}`} · {`{{minutes_valid}}`}</span>
            </div>
            <div className="flex justify-between border-b border-line py-1.5">
              <span className="text-fg-muted">length</span>
              <span className="font-mono text-fg">88 chars · 1 segment</span>
            </div>
            <div className="flex justify-between border-b border-line py-1.5">
              <span className="text-fg-muted">encoding</span>
              <span className="font-mono text-fg">GSM-7</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-fg-muted">link-shortener</span>
              <span className="font-mono text-amber">avoided · US carrier policy</span>
            </div>
          </div>
        </div>

        {/* Provider routing + compliance */}
        <div className="bg-surface px-5 py-4">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">provider routing</div>
          <div className="space-y-2">
            <ProviderRow name="Twilio" tier="primary" share="78%" delivery="98.6%" lat="184ms" />
            <ProviderRow name="Vonage" tier="fallback" share="18%" delivery="97.8%" lat="247ms" />
            <ProviderRow name="MessageBird" tier="tertiary" share="4%" delivery="96.4%" lat="412ms" />
          </div>
          <div className="mt-3 rounded-md border border-line bg-surface-2 p-3 font-mono text-[10px] text-fg-muted">
            failover stats · last 24h: 412 messages re-routed to Vonage · 84 to MessageBird · 0 fully failed
          </div>

          <div className="mt-4 mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">compliance</div>
          <div className="space-y-1.5 text-[11px]">
            <ComplianceRow ok label="STOP keyword" value="auto-handled · UNSUBSCRIBE/STOP" />
            <ComplianceRow ok label="HELP keyword" value="responds with sender info" />
            <ComplianceRow ok label="sender-ID registered" value="10DLC US · DLT IN · CTIA approved" />
            <ComplianceRow ok label="opt-in proof tracked" value="recorded at signup · stored 4y" />
            <ComplianceRow ok={false} label="link-shortener" value="avoided · US carriers block bit.ly" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProviderRow({ name, tier, share, delivery, lat }: { name: string; tier: string; share: string; delivery: string; lat: string }) {
  return (
    <div className="rounded-md border border-line bg-surface-2 px-3 py-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-medium text-fg">{name}</span>
          <span className={`rounded border px-1.5 py-px font-mono text-[10px] ${
            tier === "primary" ? "border-green/30 bg-green/[0.06] text-green" :
            tier === "fallback" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" :
            "border-line-strong bg-surface text-fg-muted"
          }`}>{tier}</span>
        </div>
        <span className="mono-num text-[12px] text-fg">{share}</span>
      </div>
      <div className="mt-1.5 grid grid-cols-2 gap-2 font-mono text-[10px] text-fg-muted">
        <span>delivery {delivery}</span>
        <span>lat {lat}</span>
      </div>
    </div>
  );
}

function ComplianceRow({ ok, label, value }: { ok: boolean; label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-line py-1.5 last:border-b-0">
      <span className="flex items-center gap-1.5 text-fg-muted">
        <span className={ok ? "text-green" : "text-amber"}>{ok ? "✓" : "⚠"}</span>
        {label}
      </span>
      <span className="font-mono text-[10px] text-fg">{value}</span>
    </div>
  );
}

/* =========================================================================
   COUNTRY PRICING
   ========================================================================= */

const PRICING = [
  { country: "US", flag: "🇺🇸", cost: "$0.0083", delivery: "99.2%", lat: "184ms" },
  { country: "UK", flag: "🇬🇧", cost: "$0.041", delivery: "98.8%", lat: "212ms" },
  { country: "DE", flag: "🇩🇪", cost: "$0.087", delivery: "98.4%", lat: "247ms" },
  { country: "IN", flag: "🇮🇳", cost: "$0.0061", delivery: "94.2%", lat: "412ms" },
  { country: "BR", flag: "🇧🇷", cost: "$0.012", delivery: "96.8%", lat: "388ms" },
  { country: "AU", flag: "🇦🇺", cost: "$0.052", delivery: "98.1%", lat: "311ms" },
  { country: "MX", flag: "🇲🇽", cost: "$0.034", delivery: "95.4%", lat: "421ms" },
  { country: "JP", flag: "🇯🇵", cost: "$0.061", delivery: "99.4%", lat: "227ms" },
  { country: "SA", flag: "🇸🇦", cost: "$0.041", delivery: "97.2%", lat: "344ms" },
  { country: "ZA", flag: "🇿🇦", cost: "$0.024", delivery: "92.8%", lat: "488ms" },
];

function CountryPricing() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Country pricing &amp; deliverability</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">10 of 47 served countries · per-SMS cost includes carrier fees</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Show all 47</button>
      </div>
      <div className="grid grid-cols-[60px_1fr_100px_100px_100px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span></span>
        <span>country</span>
        <span className="text-right">cost / SMS</span>
        <span className="text-right">delivery</span>
        <span className="text-right">avg latency</span>
      </div>
      {PRICING.map((p) => (
        <div key={p.country} className="grid grid-cols-[60px_1fr_100px_100px_100px] items-center gap-3 border-t border-line px-4 py-2 text-[12px] hover:bg-surface-2">
          <span className="text-[18px]">{p.flag}</span>
          <span className="font-mono text-fg">{p.country}</span>
          <span className="mono-num text-right text-fg-muted">{p.cost}</span>
          <span className={`mono-num text-right ${
            parseFloat(p.delivery) >= 98 ? "text-green" :
            parseFloat(p.delivery) >= 95 ? "text-fg-muted" : "text-amber"
          }`}>{p.delivery}</span>
          <span className="mono-num text-right text-fg-muted">{p.lat}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   RECENT SENDS WITH MASKED PHONES
   ========================================================================= */

const RECENT_SMS = [
  { ts: "10:42:18", template: "sms_otp_verify", phone: "+1 (415) ••• •0142", country: "US", provider: "Twilio", status: "delivered", lat: "84ms" },
  { ts: "10:42:14", template: "sms_cust_2fa", phone: "+44 7•• •••• •218", country: "UK", provider: "Twilio", status: "delivered", lat: "211ms" },
  { ts: "10:42:11", template: "sms_otp_verify", phone: "+91 9••• ••• •847", country: "IN", provider: "Twilio", status: "delivered", lat: "412ms" },
  { ts: "10:42:08", template: "sms_magic_link", phone: "+49 1•• ••• •0921", country: "DE", provider: "Vonage", status: "delivered", lat: "247ms" },
  { ts: "10:42:04", template: "sms_otp_verify", phone: "+1 (212) ••• •8421", country: "US", provider: "Twilio", status: "delivered", lat: "78ms" },
  { ts: "10:42:01", template: "sms_quota_alert", phone: "+33 6•• ••• •412", country: "FR", provider: "Vonage", status: "delivered", lat: "298ms" },
  { ts: "10:41:58", template: "sms_otp_verify", phone: "+55 11 •••• •0184", country: "BR", provider: "Twilio", status: "delivered", lat: "388ms" },
  { ts: "10:41:54", template: "sms_otp_verify", phone: "+1 (415) ••• •0102", country: "US", provider: "Twilio", status: "failed", lat: "—", err: "carrier-rejected" },
  { ts: "10:41:51", template: "sms_payment_failed", phone: "+61 4•• ••• •211", country: "AU", provider: "MessageBird", status: "delivered", lat: "311ms" },
  { ts: "10:41:48", template: "sms_inc_page", phone: "+1 (628) ••• •8412", country: "US", provider: "Twilio", status: "delivered", lat: "94ms" },
  { ts: "10:41:42", template: "sms_otp_verify", phone: "+1 (212) ••• •0024", country: "US", provider: "Twilio", status: "delivered", lat: "84ms" },
  { ts: "10:41:38", template: "sms_renewal", phone: "+27 8•• ••• •441", country: "ZA", provider: "Vonage", status: "delivered", lat: "488ms" },
];

function RecentSendsTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="text-[13px] font-medium">Recent SMS · live</span>
        <span className="font-mono text-[11px] text-fg-muted">tail · phones masked · last-4 visible</span>
        <Link to="/app/logs" className="ml-auto text-xs text-fg-muted hover:text-fg">Open logs →</Link>
      </div>
      <div className="grid grid-cols-[80px_140px_180px_50px_110px_90px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>template</span>
        <span>phone</span>
        <span>cc</span>
        <span>provider</span>
        <span>status</span>
        <span className="text-right">lat</span>
      </div>
      {RECENT_SMS.map((r, i) => {
        const tone = r.status === "delivered" ? "text-green" : r.status === "failed" ? "text-red" : "text-amber";
        return (
          <div key={i} className="grid grid-cols-[80px_140px_180px_50px_110px_90px_60px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
            <span className="text-fg-dim">{r.ts}</span>
            <span className="truncate text-fg">{r.template}</span>
            <span className="truncate text-fg">{r.phone}</span>
            <span className="text-fg-muted">{r.country}</span>
            <span className="text-fg-muted">{r.provider}</span>
            <span className={tone}>{r.status}{r.err && <span className="ml-1 text-fg-dim">· {r.err}</span>}</span>
            <span className="text-right text-fg-muted">{r.lat}</span>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   FRAUD CARD
   ========================================================================= */

function FraudCard() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-red/30 bg-gradient-to-b from-red/[0.04] to-surface">
      <div className="flex items-center justify-between border-b border-red/30 bg-red/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-red" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-red">code anti-fraud · auto-blocked</span>
          <span className="text-[12px] font-medium text-fg">Detected pattern · 12 OTPs sent to same number in 5 min</span>
        </div>
        <Link to="/app/threats" className="text-[11px] text-red hover:underline">View threats →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        <FraudStat label="target phone" value="+1 (415) ••• •0142" mono />
        <FraudStat label="reason" value="Likely sim-swap attempt" />
        <FraudStat label="action" value="auto-blocked · 1h cooldown" />
        <FraudStat label="codes blocked · 24h" value="412" />
        <FraudStat label="false-positive rate" value="0.8%" />
        <FraudStat label="reviewed by" value="threat-detection-job" mono />
      </div>
      <div className="border-t border-line bg-surface-2 px-5 py-3 text-[11px] text-fg-muted">
        Fraud rules tunable in <Link to="/app/threats" className="text-cyan hover:underline">Threats</Link> ·
        anomalous-velocity, sim-swap, and verified-IP heuristics applied per <Link to="/app/identity" className="text-cyan hover:underline">identity</Link>.
      </div>
    </section>
  );
}

function FraudStat({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="bg-surface px-5 py-3">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className={`mt-1 text-[13px] ${mono ? "font-mono text-fg" : "text-fg"}`}>{value}</div>
    </div>
  );
}

/* =========================================================================
   VERIFICATION FLOWS
   ========================================================================= */

function VerificationFlows() {
  const flows = [
    { name: "Phone signup verify", success: 98.4, attempts: "4.2k/24h", icon: "📱" },
    { name: "2FA challenge", success: 97.1, attempts: "847/24h", icon: "🔐" },
    { name: "Sensitive-action confirm", success: 99.2, attempts: "112/24h", icon: "🛡" },
    { name: "Customer-id verify", success: 96.8, attempts: "84/24h", icon: "🪪" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Verification flows</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">4 flows · OTP success rate</div>
      </div>
      {flows.map((f, i) => (
        <div key={i} className="border-t border-line px-5 py-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[14px]">{f.icon}</span>
              <span className="text-[12px] text-fg">{f.name}</span>
            </div>
            <span className={`mono-num text-[12px] ${f.success >= 98 ? "text-green" : f.success >= 95 ? "text-fg-muted" : "text-amber"}`}>{f.success}%</span>
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-line">
              <div className="h-full bg-green" style={{ width: `${f.success}%` }} />
            </div>
            <span className="font-mono text-[10px] text-fg-dim">{f.attempts}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   VOICE CARD
   ========================================================================= */

function VoiceCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Voice calls</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">84 calls 24h · mostly emergency on-call</div>
      </div>
      <div className="px-5 py-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">total · 24h</div>
            <div className="mono-num mt-0.5 text-[24px] font-semibold tracking-tighter">84</div>
            <div className="font-mono text-[10px] text-fg-dim">avg duration 47s</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">answered</div>
            <div className="mono-num mt-0.5 text-[24px] font-semibold tracking-tighter text-green">81</div>
            <div className="font-mono text-[10px] text-fg-dim">96.4% answer rate</div>
          </div>
        </div>
        <div className="mt-3 space-y-1.5 border-t border-line pt-3 text-[11px]">
          <div className="flex justify-between">
            <span className="text-fg-muted">TTS engine</span>
            <span className="font-mono text-fg">Twilio Polly · Joanna-Neural</span>
          </div>
          <div className="flex justify-between">
            <span className="text-fg-muted">call recording</span>
            <span className="font-mono text-amber">opt-in · none enabled</span>
          </div>
          <div className="flex justify-between">
            <span className="text-fg-muted">voicemail</span>
            <span className="font-mono text-fg">left for 12 unanswered</span>
          </div>
          <div className="flex justify-between">
            <span className="text-fg-muted">forwards to</span>
            <Link to="/app/oncall" className="font-mono text-cyan hover:underline">/app/oncall</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   COST FORECAST
   ========================================================================= */

function CostForecast() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Cost forecast · May</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Projected from current run-rate</div>
      </div>
      <div className="px-5 py-4">
        <div className="flex items-baseline gap-2">
          <span className="mono-num text-[28px] font-semibold tracking-tighter">$3,442</span>
          <span className="font-mono text-[11px] text-fg-muted">projected</span>
        </div>
        <div className="mt-1 mono-num text-[11px] text-amber">↑ 12% vs April · $3,072 actual</div>
        <svg className="mt-3 h-12 w-full" viewBox="0 0 200 48" preserveAspectRatio="none">
          <path d="M0,38 L20,36 L40,32 L60,30 L80,28 L100,24 L120,22 L140,20 L160,18 L180,14 L200,10" fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" />
          <path d="M0,38 L20,36 L40,32 L60,30 L80,28 L100,24 L120,22 L140,20 L160,18 L180,14 L200,10 L200,48 L0,48 Z" fill="var(--color-fg-dim)" fillOpacity="0.1" />
        </svg>
        <div className="mt-3 space-y-1 text-[11px]">
          <div className="flex justify-between">
            <span className="text-fg-muted">SMS cost</span>
            <span className="mono-num text-fg">$2,884</span>
          </div>
          <div className="flex justify-between">
            <span className="text-fg-muted">Voice cost</span>
            <span className="mono-num text-fg">$84</span>
          </div>
          <div className="flex justify-between">
            <span className="text-fg-muted">Number rentals</span>
            <span className="mono-num text-fg">$474</span>
          </div>
        </div>
        <Link to="/app/cost" className="mt-3 inline-block font-mono text-[10px] text-fg-muted hover:text-fg">Open cost →</Link>
      </div>
    </div>
  );
}

/* =========================================================================
   CARRIER COMPLAINTS
   ========================================================================= */

function CarrierComplaints() {
  const complaints = [
    { carrier: "T-Mobile US", reason: "Excessive opt-out rate · sms_friend_invite", since: "Apr 22", status: "investigating", action: "Throttle reduced 50%" },
    { carrier: "Verizon", reason: "Content flagged · link in promotional SMS", since: "Apr 27", status: "resolved", action: "Removed shortener · Apr 28" },
    { carrier: "AT&T", reason: "10DLC campaign re-verification needed", since: "Apr 30", status: "pending", action: "Re-submitted · awaiting review" },
    { carrier: "Telekom DE", reason: "Sender-ID UnkeyOTP unrecognized in 1 region", since: "May 1", status: "investigating", action: "Filing additional registration" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-amber/30 bg-gradient-to-b from-amber/[0.04] to-surface">
      <div className="flex items-center justify-between border-b border-amber/30 bg-amber/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-amber" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-amber">carrier complaints · 4 open</span>
        </div>
        <button className="rounded-md border border-amber/30 bg-amber/[0.08] px-2.5 py-1 text-[11px] font-medium text-amber hover:bg-amber/15">Review all</button>
      </div>
      <div className="grid grid-cols-[140px_1fr_90px_100px_1fr] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>carrier</span>
        <span>reason</span>
        <span>since</span>
        <span>status</span>
        <span>action taken</span>
      </div>
      {complaints.map((c, i) => (
        <div key={i} className="grid grid-cols-[140px_1fr_90px_100px_1fr] items-start gap-3 border-t border-line px-4 py-2.5 text-[12px]">
          <span className="font-mono text-[12px] text-fg">{c.carrier}</span>
          <span className="text-fg-muted">{c.reason}</span>
          <span className="font-mono text-[10px] text-fg-dim">{c.since}</span>
          <span className={`font-mono text-[10px] uppercase tracking-wider ${
            c.status === "resolved" ? "text-green" :
            c.status === "investigating" ? "text-amber" : "text-fg-dim"
          }`}>{c.status}</span>
          <span className="text-fg-muted">{c.action}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   CROSS-LINKS
   ========================================================================= */

function CrossLinks() {
  const links: Array<[string, string, string]> = [
    ["/app/audit", "Audit", "every SMS logged"],
    ["/app/identity", "Identity", "phone-to-user binding"],
    ["/app/customer", "Customer", "per-customer SMS prefs"],
    ["/app/incidents", "Incidents", "SMS-incident-page lives here"],
    ["/app/runbooks", "Runbooks", "linked from voice TTS"],
    ["/app/oncall", "On-call", "voice escalation target"],
    ["/app/timeline", "Timeline", "SMS events chronological"],
    ["/app/dns", "DNS", "TXT records for sender verification"],
    ["/app/email", "Email", "fallback when SMS fails"],
    ["/app/push", "Push", "primary channel · SMS fallback"],
    ["/app/threats", "Threats", "fraud detection rules"],
    ["/app/statuspages", "Status pages", "12 SMS subscribers"],
    ["/app/postmortem", "Post-mortem", "SMS delivery per incident"],
    ["/app/synthetics", "Synthetics", "OTP delivery probes"],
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
