import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/sms")({
  component: SmsPage,
});

function SmsPage() {
  return (
    <div className="mx-auto max-w-[1200px] space-y-12 px-2 py-2">
      <Header />
      <Hero />
      <SendersSection />
      <TemplateSection />
      <CountrySection />
      <RecentSection />
      <FraudSection />
      <SupportingSection />
      <CarrierSection />
      <CrossLinks />
    </div>
  );
}

/* =========================================================================
   SECTION HELPERS
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">{children}</div>
  );
}

function SectionHead({ eyebrow, title, sub, action }: { eyebrow: string; title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-6">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight">{title}</h2>
        {sub && <p className="mt-1 max-w-2xl text-[14px] text-fg-muted">{sub}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-4 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">SMS &amp; voice</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">SMS &amp; voice</h1>
          <p className="mt-3 text-[16px] leading-[1.5] text-fg-muted">
            Outbound messaging across 47 countries with carrier-grade routing, automated fraud detection,
            and on-call voice escalation.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Test SMS</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Export</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New template</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single dominant insight
   ========================================================================= */

function Hero() {
  return (
    <section className="rounded-2xl border border-line bg-surface px-8 py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Eyebrow>Past 24 hours</Eyebrow>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tight">412k</span>
            <span className="text-[16px] text-fg-muted">SMS delivered</span>
          </div>
          <div className="mono-num mt-3 text-[14px] text-green">↑ 4% vs previous 24h</div>
          <p className="mt-6 max-w-md text-[14px] leading-[1.6] text-fg-muted">
            Steady run-rate across 8 active senders. Delivery rate is 0.7 points below the 99.1% target,
            driven by India and South Africa carriers.
          </p>
          <svg className="mt-6 h-14 w-full max-w-md" viewBox="0 0 200 56" preserveAspectRatio="none">
            <path d="M0,40 L20,38 L40,34 L60,32 L80,30 L100,26 L120,24 L140,22 L160,20 L180,16 L200,14"
              fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.4" />
            <path d="M0,40 L20,38 L40,34 L60,32 L80,30 L100,26 L120,24 L140,22 L160,20 L180,16 L200,14 L200,56 L0,56 Z"
              fill="var(--color-fg-muted)" fillOpacity="0.06" />
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-6 self-center border-t border-line pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <HeroStat label="Delivery rate" value="98.4" unit="%" tone="amber" sub="vs 99.1% target" />
          <HeroStat label="Avg cost" value="$0.0084" sub="blended per SMS" />
          <HeroStat label="Verifications" value="4.2k" sub="OTP + magic-link" />
          <HeroStat label="Voice calls" value="84" sub="P0/P1 escalations" />
        </div>
      </div>
    </section>
  );
}

function HeroStat({ label, value, unit, sub, tone }: { label: string; value: string; unit?: string; sub: string; tone?: "amber" | "green" }) {
  return (
    <div>
      <Eyebrow>{label}</Eyebrow>
      <div className="mt-2 flex items-baseline gap-1">
        <span className={`mono-num text-[28px] font-semibold tracking-tight ${tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : "text-fg"}`}>
          {value}
        </span>
        {unit && <span className="text-[14px] text-fg-muted">{unit}</span>}
      </div>
      <div className="mt-1 text-[13px] text-fg-muted">{sub}</div>
    </div>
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

function SendersSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Infrastructure"
        title="Senders & numbers"
        sub="Eight active senders covering long-codes, short-codes, alpha-IDs, and a shared-pool fallback."
        action={
          <div className="flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Buy number</button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Register short-code</button>
          </div>
        }
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[200px_1fr_120px_110px_90px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          <span>Number</span>
          <span>Region</span>
          <span>Type</span>
          <span className="text-right">Throughput</span>
          <span className="text-right">Status</span>
        </div>
        {SENDERS.map((s, i) => (
          <div key={s.id} className={`grid grid-cols-[200px_1fr_120px_110px_90px] items-center gap-4 px-6 py-4 text-[13px] hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}>
            <div>
              <div className="font-mono text-[13px] text-fg">{s.number}</div>
              <div className="mt-1 font-mono text-[11px] text-fg-dim">{s.id}</div>
            </div>
            <div className="truncate text-[13px] text-fg-muted">{s.region}</div>
            <span className={`inline-flex w-fit items-center rounded border px-2 py-0.5 font-mono text-[11px] ${
              s.type === "long-code" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" :
              s.type === "short-code" ? "border-purple/30 bg-purple/[0.06] text-purple" :
              s.type === "alpha" ? "border-amber/30 bg-amber/[0.06] text-amber" :
              "border-line-strong bg-surface-2 text-fg-muted"
            }`}>{s.type}</span>
            <span className="mono-num text-right text-[12px] text-fg-muted">{s.throughput}</span>
            <span className={`text-right font-mono text-[11px] uppercase tracking-[0.12em] ${
              s.status === "fallback" ? "text-fg-dim" : "text-green"
            }`}>{s.status}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   TEMPLATES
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

function TemplateSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Templates"
        title="Message templates"
        sub="Eight active templates. SMS-OTP-verify is selected for inspection."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr]">
        <TemplatesList />
        <SelectedTemplate />
      </div>
    </section>
  );
}

function TemplatesList() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[1fr_70px_70px] gap-3 border-b border-line px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
        <span>Name</span>
        <span className="text-right">Last</span>
        <span className="text-right">Opt-out</span>
      </div>
      {SMS_TEMPLATES.map((t, i) => (
        <div key={t.id} className={`grid grid-cols-[1fr_70px_70px] items-center gap-3 px-5 py-3 text-[13px] hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""} ${t.selected ? "bg-purple/[0.04]" : ""}`}>
          <div>
            <div className="text-fg">{t.name}</div>
            <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{t.id}</div>
          </div>
          <span className="mono-num text-right text-[11px] text-fg-muted">{t.lastSent}</span>
          <span className={`mono-num text-right text-[12px] ${
            t.optOut === "—" ? "text-fg-dim" :
            parseFloat(t.optOut) < 0.3 ? "text-green" :
            parseFloat(t.optOut) < 0.6 ? "text-fg-muted" : "text-amber"
          }`}>{t.optOut}</span>
        </div>
      ))}
    </div>
  );
}

function SelectedTemplate() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <div className="text-[14px] font-medium">SMS-OTP-verify</div>
          <div className="mt-0.5 font-mono text-[11px] text-fg-dim">sms_otp_verify</div>
        </div>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">Edit</button>
      </div>

      <div className="px-5 py-5">
        <Eyebrow>Preview · iPhone Messages</Eyebrow>
        <div className="mt-3 rounded-2xl border border-line-strong bg-gradient-to-b from-[#0a0a0e] to-[#1a1a20] px-4 py-4">
          <div className="mb-2 text-center font-mono text-[10px] text-white/50">UnkeyOTP · now</div>
          <div className="flex justify-start">
            <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-[#2a2a35] px-3.5 py-2 text-[13px] text-white">
              Your Unkey verification code is <span className="font-mono font-semibold">412908</span>. Valid for 5 minutes. Don't share.
            </div>
          </div>
          <div className="mt-2 text-left font-mono text-[10px] text-white/40">delivered · 84ms · Twilio · US</div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[13px]">
          <Field label="Variables" value={`{{code}} · {{minutes_valid}}`} />
          <Field label="Length" value="88 chars · 1 segment" />
          <Field label="Encoding" value="GSM-7" />
          <Field label="Link shortener" value="avoided" tone="amber" />
        </div>
      </div>

      <div className="border-t border-line px-5 py-5">
        <Eyebrow>Provider routing</Eyebrow>
        <div className="mt-3 space-y-2">
          <ProviderRow name="Twilio" tier="primary" share="78%" delivery="98.6%" lat="184ms" />
          <ProviderRow name="Vonage" tier="fallback" share="18%" delivery="97.8%" lat="247ms" />
          <ProviderRow name="MessageBird" tier="tertiary" share="4%" delivery="96.4%" lat="412ms" />
        </div>
        <p className="mt-3 text-[12px] text-fg-muted">
          Last 24h: <span className="font-mono text-fg">412</span> messages re-routed to Vonage,
          <span className="font-mono text-fg"> 84</span> to MessageBird, <span className="font-mono text-fg">0</span> fully failed.
        </p>
      </div>

      <div className="border-t border-line px-5 py-5">
        <Eyebrow>Compliance</Eyebrow>
        <div className="mt-3 space-y-2.5 text-[13px]">
          <ComplianceRow ok label="STOP keyword" value="auto-handled · UNSUBSCRIBE/STOP" />
          <ComplianceRow ok label="HELP keyword" value="responds with sender info" />
          <ComplianceRow ok label="Sender-ID registered" value="10DLC US · DLT IN · CTIA" />
          <ComplianceRow ok label="Opt-in proof tracked" value="recorded at signup · stored 4y" />
          <ComplianceRow ok={false} label="Link shortener" value="avoided · US carriers block bit.ly" />
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, tone }: { label: string; value: string; tone?: "amber" }) {
  return (
    <div>
      <div className="text-[12px] text-fg-muted">{label}</div>
      <div className={`mt-0.5 font-mono text-[12px] ${tone === "amber" ? "text-amber" : "text-fg"}`}>{value}</div>
    </div>
  );
}

function ProviderRow({ name, tier, share, delivery, lat }: { name: string; tier: string; share: string; delivery: string; lat: string }) {
  return (
    <div className="flex items-center justify-between border-b border-line py-2.5 last:border-b-0">
      <div className="flex items-center gap-2.5">
        <span className="text-[13px] font-medium text-fg">{name}</span>
        <span className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-[0.1em] ${
          tier === "primary" ? "border-green/30 bg-green/[0.06] text-green" :
          tier === "fallback" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" :
          "border-line-strong bg-surface-2 text-fg-muted"
        }`}>{tier}</span>
      </div>
      <div className="flex items-baseline gap-4 font-mono text-[11px] text-fg-muted">
        <span>{delivery}</span>
        <span>{lat}</span>
        <span className="mono-num text-[13px] text-fg">{share}</span>
      </div>
    </div>
  );
}

function ComplianceRow({ ok, label, value }: { ok: boolean; label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="flex items-center gap-2 text-fg">
        <span className={`mono-num text-[12px] ${ok ? "text-green" : "text-amber"}`}>{ok ? "ok" : "info"}</span>
        {label}
      </span>
      <span className="text-right font-mono text-[11px] text-fg-muted">{value}</span>
    </div>
  );
}

/* =========================================================================
   COUNTRY PRICING
   ========================================================================= */

const PRICING = [
  { country: "United States", code: "US", cost: "$0.0083", delivery: "99.2%", lat: "184ms" },
  { country: "United Kingdom", code: "UK", cost: "$0.041", delivery: "98.8%", lat: "212ms" },
  { country: "Germany", code: "DE", cost: "$0.087", delivery: "98.4%", lat: "247ms" },
  { country: "India", code: "IN", cost: "$0.0061", delivery: "94.2%", lat: "412ms" },
  { country: "Brazil", code: "BR", cost: "$0.012", delivery: "96.8%", lat: "388ms" },
  { country: "Australia", code: "AU", cost: "$0.052", delivery: "98.1%", lat: "311ms" },
  { country: "Mexico", code: "MX", cost: "$0.034", delivery: "95.4%", lat: "421ms" },
  { country: "Japan", code: "JP", cost: "$0.061", delivery: "99.4%", lat: "227ms" },
  { country: "Saudi Arabia", code: "SA", cost: "$0.041", delivery: "97.2%", lat: "344ms" },
  { country: "South Africa", code: "ZA", cost: "$0.024", delivery: "92.8%", lat: "488ms" },
];

function CountrySection() {
  return (
    <section>
      <SectionHead
        eyebrow="Reach"
        title="Country pricing & deliverability"
        sub="Top 10 of 47 countries served. Per-SMS cost includes carrier fees."
        action={<button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Show all 47</button>}
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_120px_110px_110px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          <span>Country</span>
          <span className="text-right">Cost / SMS</span>
          <span className="text-right">Delivery</span>
          <span className="text-right">Latency</span>
        </div>
        {PRICING.map((p, i) => (
          <div key={p.code} className={`grid grid-cols-[1fr_120px_110px_110px] items-center gap-4 px-6 py-3.5 text-[13px] hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-fg-dim">{p.code}</span>
              <span className="text-fg">{p.country}</span>
            </div>
            <span className="mono-num text-right text-fg-muted">{p.cost}</span>
            <span className={`mono-num text-right ${
              parseFloat(p.delivery) >= 98 ? "text-green" :
              parseFloat(p.delivery) >= 95 ? "text-fg-muted" : "text-amber"
            }`}>{p.delivery}</span>
            <span className="mono-num text-right text-fg-muted">{p.lat}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   RECENT SENDS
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

function RecentSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Live tail"
        title="Recent sends"
        sub="Phone numbers masked, last four digits visible. Stream updates in real time."
        action={
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-green">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-green" />
              </span>
              live
            </span>
            <Link to="/v2/logs" className="text-[13px] text-fg-muted hover:text-fg">Open logs →</Link>
          </div>
        }
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[90px_1fr_180px_110px_110px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          <span>Time</span>
          <span>Template</span>
          <span>Phone</span>
          <span>Provider</span>
          <span className="text-right">Status</span>
        </div>
        {RECENT_SMS.map((r, i) => {
          const tone = r.status === "delivered" ? "text-green" : r.status === "failed" ? "text-red" : "text-amber";
          return (
            <div key={i} className={`grid grid-cols-[90px_1fr_180px_110px_110px] items-center gap-4 px-6 py-3 font-mono text-[12px] hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}>
              <span className="text-fg-dim">{r.ts}</span>
              <div className="truncate">
                <span className="text-fg">{r.template}</span>
                <span className="ml-2 text-fg-dim">{r.country}</span>
              </div>
              <span className="truncate text-fg-muted">{r.phone}</span>
              <span className="text-fg-muted">{r.provider}</span>
              <span className={`text-right ${tone}`}>
                {r.status}
                {r.err && <span className="ml-1 text-fg-dim">· {r.err}</span>}
                <span className="ml-2 text-fg-dim">{r.lat}</span>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   FRAUD
   ========================================================================= */

function FraudSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Anti-fraud"
        title="OTP velocity guard"
        sub="Auto-blocking enabled. Anomalous velocity, sim-swap, and verified-IP heuristics applied per identity."
      />
      <div className="overflow-hidden rounded-xl border border-red/30 bg-gradient-to-b from-red/[0.04] to-surface">
        <div className="border-b border-red/30 bg-red/[0.04] px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="size-2 rounded-full bg-red" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-red">auto-blocked</span>
            </div>
            <Link to="/v2/threats" className="text-[13px] text-red hover:underline">View threats →</Link>
          </div>
          <div className="mt-3 text-[16px] font-medium text-fg">
            12 OTPs sent to a single number in 5 minutes
          </div>
          <div className="mt-1 text-[14px] text-fg-muted">
            Pattern likely indicates a sim-swap attempt. Number cooled down for one hour.
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-5 px-6 py-6 lg:grid-cols-3">
          <FraudStat label="Target phone" value="+1 (415) ••• •0142" mono />
          <FraudStat label="Action" value="auto-blocked · 1h cooldown" />
          <FraudStat label="Reviewed by" value="threat-detection-job" mono />
          <FraudStat label="Codes blocked · 24h" value="412" />
          <FraudStat label="False-positive rate" value="0.8%" />
          <FraudStat label="Reason" value="Likely sim-swap attempt" />
        </div>
        <div className="border-t border-line bg-surface-2 px-6 py-3.5 text-[13px] text-fg-muted">
          Rules tunable in <Link to="/v2/threats" className="text-cyan hover:underline">Threats</Link>.
          Heuristics applied per <Link to="/v2/identity" className="text-cyan hover:underline">identity</Link>.
        </div>
      </div>
    </section>
  );
}

function FraudStat({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <Eyebrow>{label}</Eyebrow>
      <div className={`mt-1.5 text-[15px] ${mono ? "font-mono text-fg" : "text-fg"}`}>{value}</div>
    </div>
  );
}

/* =========================================================================
   SUPPORTING — verification flows, voice, cost
   ========================================================================= */

function SupportingSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Operations"
        title="Flows, voice, and cost"
        sub="Day-to-day signals across verification, escalation, and forecast."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <VerificationFlows />
        <VoiceCard />
        <CostForecast />
      </div>
    </section>
  );
}

function VerificationFlows() {
  const flows = [
    { name: "Phone signup verify", success: 98.4, attempts: "4.2k/24h" },
    { name: "2FA challenge", success: 97.1, attempts: "847/24h" },
    { name: "Sensitive-action confirm", success: 99.2, attempts: "112/24h" },
    { name: "Customer-id verify", success: 96.8, attempts: "84/24h" },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-5">
      <Eyebrow>Verification flows</Eyebrow>
      <div className="mt-1.5 text-[15px] font-medium text-fg">OTP success rate</div>
      <div className="mt-5 space-y-4">
        {flows.map((f) => (
          <div key={f.name}>
            <div className="flex items-baseline justify-between">
              <span className="text-[13px] text-fg">{f.name}</span>
              <span className={`mono-num text-[13px] ${f.success >= 98 ? "text-green" : f.success >= 95 ? "text-fg-muted" : "text-amber"}`}>{f.success}%</span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-line">
                <div className={`h-full ${f.success >= 98 ? "bg-green" : f.success >= 95 ? "bg-fg-muted" : "bg-amber"}`} style={{ width: `${f.success}%` }} />
              </div>
              <span className="font-mono text-[11px] text-fg-dim">{f.attempts}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VoiceCard() {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-5">
      <Eyebrow>Voice calls</Eyebrow>
      <div className="mt-1.5 text-[15px] font-medium text-fg">Mostly emergency on-call</div>
      <div className="mt-5 grid grid-cols-2 gap-5">
        <div>
          <div className="mono-num text-[32px] font-semibold leading-none tracking-tight">84</div>
          <div className="mt-2 text-[12px] text-fg-muted">total · 24h</div>
          <div className="mt-0.5 font-mono text-[11px] text-fg-dim">avg duration 47s</div>
        </div>
        <div>
          <div className="mono-num text-[32px] font-semibold leading-none tracking-tight text-green">81</div>
          <div className="mt-2 text-[12px] text-fg-muted">answered</div>
          <div className="mt-0.5 font-mono text-[11px] text-fg-dim">96.4% answer rate</div>
        </div>
      </div>
      <div className="mt-5 space-y-2.5 border-t border-line pt-4 text-[13px]">
        <div className="flex justify-between">
          <span className="text-fg-muted">TTS engine</span>
          <span className="font-mono text-[12px] text-fg">Joanna-Neural</span>
        </div>
        <div className="flex justify-between">
          <span className="text-fg-muted">Recording</span>
          <span className="font-mono text-[12px] text-amber">opt-in · none enabled</span>
        </div>
        <div className="flex justify-between">
          <span className="text-fg-muted">Voicemail</span>
          <span className="font-mono text-[12px] text-fg">12 unanswered</span>
        </div>
        <div className="flex justify-between">
          <span className="text-fg-muted">Forwards to</span>
          <Link to="/v2/oncall" className="font-mono text-[12px] text-cyan hover:underline">/app/oncall</Link>
        </div>
      </div>
    </div>
  );
}

function CostForecast() {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-5">
      <Eyebrow>Cost forecast · May</Eyebrow>
      <div className="mt-1.5 text-[15px] font-medium text-fg">Projected from run-rate</div>
      <div className="mt-5 flex items-baseline gap-2">
        <span className="mono-num text-[32px] font-semibold leading-none tracking-tight">$3,442</span>
      </div>
      <div className="mono-num mt-2 text-[13px] text-amber">↑ 12% vs April · $3,072 actual</div>
      <svg className="mt-4 h-12 w-full" viewBox="0 0 200 48" preserveAspectRatio="none">
        <path d="M0,38 L20,36 L40,32 L60,30 L80,28 L100,24 L120,22 L140,20 L160,18 L180,14 L200,10" fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.4" />
        <path d="M0,38 L20,36 L40,32 L60,30 L80,28 L100,24 L120,22 L140,20 L160,18 L180,14 L200,10 L200,48 L0,48 Z" fill="var(--color-fg-muted)" fillOpacity="0.08" />
      </svg>
      <div className="mt-4 space-y-2.5 border-t border-line pt-4 text-[13px]">
        <div className="flex justify-between">
          <span className="text-fg-muted">SMS</span>
          <span className="mono-num text-fg">$2,884</span>
        </div>
        <div className="flex justify-between">
          <span className="text-fg-muted">Voice</span>
          <span className="mono-num text-fg">$84</span>
        </div>
        <div className="flex justify-between">
          <span className="text-fg-muted">Number rentals</span>
          <span className="mono-num text-fg">$474</span>
        </div>
      </div>
      <Link to="/v2/cost" className="mt-4 inline-block text-[12px] text-fg-muted hover:text-fg">Open cost →</Link>
    </div>
  );
}

/* =========================================================================
   CARRIER COMPLAINTS
   ========================================================================= */

function CarrierSection() {
  const complaints = [
    { carrier: "T-Mobile US", reason: "Excessive opt-out rate · sms_friend_invite", since: "Apr 22", status: "investigating", action: "Throttle reduced 50%" },
    { carrier: "Verizon", reason: "Content flagged · link in promotional SMS", since: "Apr 27", status: "resolved", action: "Removed shortener · Apr 28" },
    { carrier: "AT&T", reason: "10DLC campaign re-verification needed", since: "Apr 30", status: "pending", action: "Re-submitted · awaiting review" },
    { carrier: "Telekom DE", reason: "Sender-ID UnkeyOTP unrecognized in 1 region", since: "May 1", status: "investigating", action: "Filing additional registration" },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Carrier relations"
        title="Open complaints"
        sub="Four carrier-side issues currently tracked. Monitor closely to preserve sender reputation."
        action={<button className="rounded-md border border-amber/30 bg-amber/[0.08] px-3 py-1.5 text-[12px] font-medium text-amber hover:bg-amber/15">Review all</button>}
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[160px_1fr_120px_140px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          <span>Carrier</span>
          <span>Reason</span>
          <span>Status</span>
          <span>Action taken</span>
        </div>
        {complaints.map((c, i) => (
          <div key={i} className={`grid grid-cols-[160px_1fr_120px_140px] items-start gap-4 px-6 py-4 text-[13px] ${i > 0 ? "border-t border-line" : ""}`}>
            <div>
              <div className="font-mono text-[13px] text-fg">{c.carrier}</div>
              <div className="mt-1 font-mono text-[11px] text-fg-dim">since {c.since}</div>
            </div>
            <span className="text-fg-muted">{c.reason}</span>
            <span className={`font-mono text-[11px] uppercase tracking-[0.12em] ${
              c.status === "resolved" ? "text-green" :
              c.status === "investigating" ? "text-amber" : "text-fg-dim"
            }`}>{c.status}</span>
            <span className="text-[13px] text-fg-muted">{c.action}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   CROSS-LINKS
   ========================================================================= */

function CrossLinks() {
  const links: Array<[string, string, string]> = [
    ["/v2/audit", "Audit", "every SMS logged"],
    ["/v2/identity", "Identity", "phone-to-user binding"],
    ["/v2/customer", "Customer", "per-customer SMS prefs"],
    ["/v2/incidents", "Incidents", "SMS-incident-page lives here"],
    ["/v2/runbooks", "Runbooks", "linked from voice TTS"],
    ["/v2/oncall", "On-call", "voice escalation target"],
    ["/v2/timeline", "Timeline", "SMS events chronological"],
    ["/v2/dns", "DNS", "TXT records for sender verification"],
    ["/v2/email", "Email", "fallback when SMS fails"],
    ["/v2/push", "Push", "primary channel · SMS fallback"],
    ["/v2/threats", "Threats", "fraud detection rules"],
    ["/v2/statuspages", "Status pages", "12 SMS subscribers"],
    ["/v2/postmortem", "Post-mortem", "SMS delivery per incident"],
    ["/v2/synthetics", "Synthetics", "OTP delivery probes"],
  ];
  return (
    <section>
      <SectionHead eyebrow="Related" title="Connected surfaces" sub="Where SMS and voice events surface across the rest of the workspace." />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map(([to, label, sub]) => (
          <Link key={to} to={to} className="group rounded-xl border border-line bg-surface px-4 py-3.5 hover:border-fg-muted">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[14px] font-medium text-fg">{label}</span>
              <span className="font-mono text-[11px] text-fg-dim">{to}</span>
            </div>
            <div className="mt-1 text-[12px] text-fg-muted">{sub}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
