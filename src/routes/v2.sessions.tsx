import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/sessions")({
  component: SessionsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
};

function SessionsPage() {
  return (
    <div className="space-y-12 pb-16">
      <Header />
      <Hero />
      <Overview />
      <SessionsSection />
      <CurrentSession />
      <SuspiciousFeed />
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
        <Link to="/v2" className="hover:text-fg">
          Workspace
        </Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Sessions</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight">Active sessions</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Who is signed in to this workspace right now, where from, and what they are doing.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Export
          </button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-3.5 py-2 text-[13px] font-semibold text-red hover:bg-red/15">
            Force re-auth all
          </button>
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
      <Eyebrow>Now</Eyebrow>
      <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-surface px-8 py-8">
          <div className="flex items-center gap-2 text-[12px] text-fg-muted">
            <span className="size-2 rounded-full bg-green" />
            <span>All systems healthy</span>
          </div>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tight">47</span>
            <span className="text-[18px] text-fg-muted">active sessions</span>
          </div>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-fg-muted">
            <span className="text-fg mono-num">8</span> of{" "}
            <span className="text-fg mono-num">11</span> members are signed in across{" "}
            <span className="text-fg mono-num">21</span> devices in{" "}
            <span className="text-fg mono-num">11</span> countries.
          </p>
        </div>
        <div className="bg-surface px-8 py-8">
          <div className="flex items-center gap-2 text-[12px] text-red">
            <span className="size-2 rounded-full bg-red" />
            <span>Needs review</span>
          </div>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="mono-num text-[48px] font-semibold leading-none tracking-tight text-red">3</span>
            <span className="text-[16px] text-fg-muted">flagged sessions</span>
          </div>
          <ul className="mt-5 space-y-2 text-[13px] text-fg-muted">
            <li className="flex items-baseline gap-2">
              <span className="size-1.5 shrink-0 translate-y-[3px] rounded-full bg-red" />
              <span>2 geo-impossible logins</span>
            </li>
            <li className="flex items-baseline gap-2">
              <span className="size-1.5 shrink-0 translate-y-[3px] rounded-full bg-amber" />
              <span>1 TLS fingerprint shifted mid-session</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   OVERVIEW — supporting context
   ========================================================================= */

function Overview() {
  return (
    <section>
      <Eyebrow>Overview · last 24h</Eyebrow>
      <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        <Stat label="Devices" value="21" detail="12 desktop · 5 mobile · 4 CLI" />
        <Stat label="IPs" value="18" detail="11 countries · 4 ASNs" />
        <Stat label="Change vs yesterday" value="+6" detail="up from 41 active sessions" tone="green" />
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  detail,
  tone,
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "green" | "red" | "amber";
}) {
  const valueCls = tone === "green" ? "text-green" : tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div className="bg-surface px-7 py-7">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className={`mt-3 mono-num text-[32px] font-semibold leading-none tracking-tight ${valueCls}`}>{value}</div>
      <div className="mt-3 text-[13px] text-fg-muted">{detail}</div>
    </div>
  );
}

/* =========================================================================
   SESSIONS TABLE
   ========================================================================= */

type Sess = {
  id: string;
  member: keyof typeof AV;
  memberName: string;
  device: string;
  ua: string;
  ip: string;
  geo: string;
  via: "SSO" | "email" | "GitHub";
  started: string;
  lastActive: string;
  expires: string;
  risk: number;
  flag?: "amber" | "red";
  flagReason?: string;
  current?: boolean;
  selected?: boolean;
};

const SESSIONS: Sess[] = [
  { id: "sess_01HSJ4kf", member: "chronark", memberName: "chronark", device: "macOS · Chrome 138", ua: "Mac OS X 14.6 · Apple M3 Pro", ip: "73.42.18.221", geo: "iad1 · San Francisco", via: "SSO", started: "4h 12m ago", lastActive: "now", expires: "in 7h 48m", risk: 4, current: true, selected: true },
  { id: "sess_01HSJ4kg", member: "chronark", memberName: "chronark", device: "iOS · Safari 17.6", ua: "iPhone 15 Pro · home Wi-Fi", ip: "73.42.18.92", geo: "iad1 · San Francisco", via: "SSO", started: "1d ago", lastActive: "12m ago", expires: "in 6d", risk: 3 },
  { id: "sess_01HSJ4kh", member: "chronark", memberName: "chronark", device: "Linux · curl/8.4 · CI", ua: "GitHub Actions runner · ubuntu-22.04", ip: "20.232.18.114", geo: "iad1 · GitHub", via: "GitHub", started: "8m ago", lastActive: "now", expires: "in 1h", risk: 47, flag: "amber", flagReason: "impossible-geo with previous session" },
  { id: "sess_01HSJ4ki", member: "perkinsjr", memberName: "perkinsjr", device: "macOS · Firefox 128", ua: "Mac OS X 14.5", ip: "147.182.231.4", geo: "Hong Kong", via: "SSO", started: "8m ago", lastActive: "2m ago", expires: "in 11h 52m", risk: 91, flag: "red", flagReason: "geo-impossible: was in SF 2h ago" },
  { id: "sess_01HSJ4kj", member: "perkinsjr", memberName: "perkinsjr", device: "macOS · unkey-cli 2.0.4", ua: "darwin/arm64", ip: "188.42.18.91", geo: "iad1 · CLI", via: "GitHub", started: "2h 4m ago", lastActive: "44m ago", expires: "in 9h", risk: 6 },
  { id: "sess_01HSJ4kk", member: "ogzhan", memberName: "ogzhanolguncu", device: "macOS · Chrome 138", ua: "Mac OS X 14.6", ip: "94.18.42.71", geo: "Istanbul · TR", via: "GitHub", started: "1h 48m ago", lastActive: "1m ago", expires: "in 10h", risk: 8 },
  { id: "sess_01HSJ4kl", member: "flo", memberName: "Flo4604", device: "Windows · Edge 126", ua: "Windows 11 · Intel", ip: "82.18.114.9", geo: "Berlin · DE", via: "SSO", started: "3h ago", lastActive: "8m ago", expires: "in 8h", risk: 5 },
  { id: "sess_01HSJ4km", member: "imeyer", memberName: "imeyer", device: "macOS · Chrome 138", ua: "Mac OS X 14.5 · Apple M2", ip: "104.28.42.91", geo: "Detroit · MI", via: "email", started: "5h ago", lastActive: "22m ago", expires: "in 6h", risk: 4 },
  { id: "sess_01HSJ4kn", member: "ogzhan", memberName: "ogzhanolguncu", device: "Linux · unkey-cli 2.0.4", ua: "linux/amd64", ip: "94.18.42.71", geo: "Istanbul · TR", via: "GitHub", started: "12m ago", lastActive: "1m ago", expires: "in 11h", risk: 7 },
  { id: "sess_01HSJ4ko", member: "chronark", memberName: "chronark", device: "macOS · unkey-cli 2.0.4", ua: "darwin/arm64", ip: "73.42.18.221", geo: "iad1 · San Francisco", via: "SSO", started: "1h ago", lastActive: "8m ago", expires: "in 7h", risk: 5 },
  { id: "sess_01HSJ4kp", member: "perkinsjr", memberName: "perkinsjr", device: "macOS · Chrome 138", ua: "Mac OS X 14.6", ip: "188.42.18.91", geo: "lhr1 · London", via: "SSO", started: "12h ago", lastActive: "now", expires: "expired soon", risk: 3 },
  { id: "sess_01HSJ4kq", member: "flo", memberName: "Flo4604", device: "iOS · Safari 17.6", ua: "iPhone 14 · 5G LTE", ip: "82.18.114.9", geo: "Berlin · DE", via: "SSO", started: "1d ago", lastActive: "44m ago", expires: "in 6d", risk: 4 },
  { id: "sess_01HSJ4kr", member: "imeyer", memberName: "imeyer", device: "Linux · unkey-cli 1.9.7", ua: "linux/amd64 · stale", ip: "104.28.42.91", geo: "Detroit · MI", via: "email", started: "2h ago", lastActive: "8m ago", expires: "in 6h", risk: 12 },
  { id: "sess_01HSJ4ks", member: "ogzhan", memberName: "ogzhanolguncu", device: "iOS · Safari 17.6", ua: "iPad Pro · home Wi-Fi", ip: "94.18.42.71", geo: "Istanbul · TR", via: "GitHub", started: "1d ago", lastActive: "8h ago", expires: "in 6d", risk: 3 },
  { id: "sess_01HSJ4kt", member: "chronark", memberName: "chronark", device: "Linux · curl/8.4 · CI", ua: "GitHub Actions runner · ubuntu-24.04", ip: "20.232.18.115", geo: "iad1 · GitHub", via: "GitHub", started: "44m ago", lastActive: "44m ago", expires: "in 30m", risk: 8 },
  { id: "sess_01HSJ4ku", member: "perkinsjr", memberName: "perkinsjr", device: "iOS · Safari 17.6", ua: "iPhone 14 Pro · LTE", ip: "188.42.18.91", geo: "lhr1 · London", via: "SSO", started: "8h ago", lastActive: "2h ago", expires: "in 4h", risk: 4 },
  { id: "sess_01HSJ4kv", member: "flo", memberName: "Flo4604", device: "macOS · Chrome 138", ua: "Mac OS X 14.6", ip: "82.18.114.9", geo: "Berlin · DE", via: "SSO", started: "47m ago", lastActive: "2m ago", expires: "in 11h", risk: 5 },
  { id: "sess_01HSJ4kw", member: "imeyer", memberName: "imeyer", device: "macOS · unkey-cli 2.0.4", ua: "darwin/arm64", ip: "104.28.42.91", geo: "Detroit · MI", via: "email", started: "12m ago", lastActive: "now", expires: "in 11h", risk: 4 },
  { id: "sess_01HSJ4kx", member: "ogzhan", memberName: "ogzhanolguncu", device: "macOS · Firefox 128", ua: "Mac OS X 14.6", ip: "94.18.42.71", geo: "Istanbul · TR", via: "GitHub", started: "2h ago", lastActive: "32m ago", expires: "in 9h", risk: 6 },
  { id: "sess_01HSJ4ky", member: "chronark", memberName: "chronark", device: "macOS · TLS · sdk", ua: "@unkey/sdk 2.4.0 · server", ip: "13.107.42.14", geo: "iad1 · AWS", via: "GitHub", started: "12h ago", lastActive: "2m ago", expires: "in 12h", risk: 32, flag: "amber", flagReason: "TLS fingerprint changed mid-session" },
  { id: "sess_01HSJ4kz", member: "perkinsjr", memberName: "perkinsjr", device: "Linux · unkey-cli 2.0.4", ua: "linux/amd64", ip: "188.42.18.91", geo: "lhr1 · London", via: "SSO", started: "8m ago", lastActive: "1m ago", expires: "in 11h", risk: 5 },
  { id: "sess_01HSJ4l0", member: "flo", memberName: "Flo4604", device: "Linux · curl/8.4 · CI", ua: "GitLab Runner · debian-12", ip: "82.18.114.10", geo: "Frankfurt · DE", via: "GitHub", started: "1h ago", lastActive: "12m ago", expires: "in 30m", risk: 9 },
];

function SessionsSection() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <Eyebrow>All sessions</Eyebrow>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">22 of 47, sorted by activity</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[12px] text-fg-muted">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">filter</span>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 hover:text-fg">
            Member
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 hover:text-fg">
            Device
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 hover:text-fg">
            Country
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 hover:text-fg">
            Risk
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_1.2fr_1.4fr_120px_70px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Member</span>
          <span>Device</span>
          <span>Location</span>
          <span className="text-right">Last active</span>
          <span className="text-right">Risk</span>
        </div>
        <div className="max-h-[640px] overflow-y-auto">
          {SESSIONS.map((s) => (
            <SessionRow key={s.id} s={s} />
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-line bg-surface-2 px-6 py-3 text-[12px] text-fg-muted">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">selected</span>
            <span className="mono-num text-fg">3</span>
            <span className="text-fg-dim">of 47</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[12px]">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1 hover:bg-surface-2">
              Force 2FA re-auth
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1 hover:bg-surface-2">
              Export
            </button>
            <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-1 font-medium text-red hover:bg-red/15">
              Revoke selected
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function SessionRow({ s }: { s: Sess }) {
  const tone =
    s.flag === "red"
      ? "bg-red/[0.03]"
      : s.flag === "amber"
      ? "bg-amber/[0.03]"
      : s.selected
      ? "bg-surface-2"
      : "hover:bg-surface-2";
  const riskCls = s.risk >= 70 ? "text-red" : s.risk >= 30 ? "text-amber" : "text-fg-muted";

  return (
    <div
      className={`grid grid-cols-[1.4fr_1.2fr_1.4fr_120px_70px] items-center gap-6 border-t border-line px-6 py-4 ${tone}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <img src={AV[s.member]} alt={s.memberName} className="size-7 shrink-0 rounded-full" />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-[14px] text-fg">{s.memberName}</span>
            {s.current && (
              <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
                you
              </span>
            )}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{s.via}</div>
        </div>
      </div>

      <div className="min-w-0">
        <div className="truncate text-[13px] text-fg">{s.device}</div>
        <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">{s.ua}</div>
      </div>

      <div className="min-w-0">
        <div className="truncate text-[13px] text-fg">{s.geo}</div>
        <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">{s.ip}</div>
      </div>

      <div className="text-right">
        <div className="text-[13px] text-fg">{s.lastActive}</div>
        <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{s.expires}</div>
      </div>

      <div className="flex items-center justify-end gap-1.5">
        <span className={`mono-num text-[14px] ${riskCls}`}>{s.risk}</span>
        {s.flag && (
          <span
            className={`size-1.5 rounded-full ${s.flag === "red" ? "bg-red" : "bg-amber"}`}
            title={s.flagReason}
          />
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   CURRENT SESSION DETAIL
   ========================================================================= */

function CurrentSession() {
  return (
    <section>
      <Eyebrow>Current session</Eyebrow>
      <h2 className="mt-2 text-[22px] font-semibold tracking-tight">chronark on macOS Chrome</h2>
      <p className="mt-2 max-w-2xl text-[14px] text-fg-muted">
        Healthy. Authenticated 4h 12m ago via Okta SSO and webauthn from San Francisco.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-y border-line py-4">
        <span className="rounded border border-green/30 bg-green/[0.06] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-green">
          healthy
        </span>
        <span className="font-mono text-[12px] text-fg-muted">sess_01HSJ4kf</span>
        <span className="text-fg-dim">·</span>
        <span className="text-[13px] text-fg-muted">expires in 7h 48m</span>
        <span className="text-fg-dim">·</span>
        <span className="text-[13px] text-fg-muted">
          risk <span className="mono-num text-fg">4</span>
        </span>
        <div className="ml-auto flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">
            Flag
          </button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-1.5 text-[13px] text-amber hover:bg-amber/15">
            Force re-auth
          </button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-1.5 text-[13px] font-medium text-red hover:bg-red/15">
            Sign out
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-3">
        <div>
          <SubLabel>Device fingerprint</SubLabel>
          <dl className="mt-4 space-y-3">
            <KV k="OS" v="macOS 14.6 Sonoma" />
            <KV k="Browser" v="Chrome 138.0.6872.118" />
            <KV k="Hardware" v="Apple M3 Pro · 18GB" />
            <KV k="Screen" v="3024 × 1964 · 2x" />
            <KV k="Timezone" v="America/Los_Angeles" />
            <KV k="Locale" v="en-US" />
            <KV k="Fingerprint" v="fp_3xQv9LpKr…" mono />
          </dl>
        </div>

        <div>
          <SubLabel>TLS &amp; network</SubLabel>
          <dl className="mt-4 space-y-3">
            <KV k="IP" v="73.42.18.221" mono />
            <KV k="ASN" v="AS7922 Comcast" />
            <KV k="Reverse DNS" v="c-73-42-18-221.hsd1.ca.comcast.net" mono />
            <KV k="JA3" v="cd08e31494f9531f560d64c695473da9" mono />
            <KV k="JA4" v="t13d1516h2_8daaf6152771_b186095e22b6" mono />
            <KV k="Cipher" v="TLS_AES_128_GCM_SHA256" mono />
            <KV k="ALPN" v="h2" mono />
          </dl>
        </div>

        <div>
          <SubLabel>Recent actions</SubLabel>
          <ul className="mt-4 space-y-3">
            {[
              { ts: "10:42:18", txt: "Created key k_3xQv9Lp…", tone: "green" },
              { ts: "10:38:14", txt: "Promoted v2.0.132 to production", tone: "muted" },
              { ts: "09:58:22", txt: "Changed plan starter to enterprise", tone: "amber" },
              { ts: "09:41:18", txt: "Updated firewall rule wf_03kx", tone: "amber" },
              { ts: "08:21:06", txt: "Raised ratelimit fireworks-ai", tone: "muted" },
              { ts: "07:14:42", txt: "Deleted KV namespace test-cache", tone: "red" },
              { ts: "06:44:18", txt: "Viewed /app/secrets · 30 reads", tone: "amber" },
              { ts: "06:31:18", txt: "Signed in via Okta SSO + webauthn", tone: "muted" },
            ].map((r, i) => (
              <li key={i} className="flex items-baseline gap-3 text-[13px]">
                <span
                  className={`mt-1 size-1.5 shrink-0 rounded-full ${
                    r.tone === "green"
                      ? "bg-green"
                      : r.tone === "red"
                      ? "bg-red"
                      : r.tone === "amber"
                      ? "bg-amber"
                      : "bg-fg-dim"
                  }`}
                />
                <span className="mono-num text-[11px] text-fg-dim">{r.ts}</span>
                <span className="min-w-0 flex-1 truncate text-fg-muted">{r.txt}</span>
              </li>
            ))}
          </ul>
          <Link to="/v2/audit" className="mt-5 inline-block text-[13px] text-cyan hover:underline">
            View full audit trail →
          </Link>
        </div>
      </div>
    </section>
  );
}

function KV({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line pb-2.5 last:border-b-0">
      <dt className="text-[13px] text-fg-muted">{k}</dt>
      <dd className={`min-w-0 truncate text-right text-[13px] text-fg ${mono ? "font-mono text-[12px]" : ""}`}>
        {v}
      </dd>
    </div>
  );
}

/* =========================================================================
   SUSPICIOUS ACTIVITY
   ========================================================================= */

const SUSP: Array<{ ts: string; sev: "high" | "med"; member: keyof typeof AV; memberName: string; title: string; detail: string }> = [
  { ts: "10:38 UTC", sev: "high", member: "perkinsjr", memberName: "perkinsjr", title: "Geo-impossible login", detail: "Hong Kong session 8m ago, San Francisco session active 2h ago — physically impossible." },
  { ts: "10:12 UTC", sev: "med", member: "chronark", memberName: "chronark", title: "TLS fingerprint changed mid-session", detail: "JA3 hash for sess_01HSJ4ky shifted from cd08…73da9 to a812…b91c0 without re-auth." },
  { ts: "09:47 UTC", sev: "high", member: "chronark", memberName: "chronark", title: "Burst of API tokens generated", detail: "8 root-scoped tokens created in 3 min from a Linux CI runner. Above per-hour baseline of 1." },
  { ts: "08:42 UTC", sev: "med", member: "imeyer", memberName: "imeyer", title: "Stale unkey-cli version", detail: "Client version 1.9.7 (released 9 months ago, 14 known CVEs). Recommend upgrade." },
  { ts: "08:14 UTC", sev: "med", member: "chronark", memberName: "chronark", title: "30 reads of /app/secrets in 5 min", detail: "Burst access to secrets pages from sess_01HSJ4kf. Likely benign — chronark exporting before deploy." },
  { ts: "06:18 UTC", sev: "med", member: "ogzhan", memberName: "ogzhanolguncu", title: "New ASN", detail: "First seen on AS9121 (Türk Telekom) for ogzhanolguncu. Previous ASN was AS47331." },
];

function SuspiciousFeed() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <Eyebrow>Suspicious activity</Eyebrow>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Anomalies in the last 24 hours</h2>
        </div>
        <Link to="/v2/audit" className="text-[13px] text-fg-muted hover:text-fg">
          Full audit →
        </Link>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {SUSP.map((s, i) => (
          <article
            key={i}
            className="grid grid-cols-[auto_140px_1fr_auto] items-start gap-6 border-t border-line px-6 py-5 first:border-t-0"
          >
            <span
              className={`mt-1.5 size-2 rounded-full ${
                s.sev === "high" ? "bg-red ring-2 ring-red/20" : "bg-amber"
              }`}
            />
            <div className="flex items-center gap-2.5 min-w-0">
              <img src={AV[s.member]} alt={s.memberName} className="size-6 shrink-0 rounded-full" />
              <div className="min-w-0">
                <div className="truncate text-[13px] text-fg">{s.memberName}</div>
                <div className="font-mono text-[11px] text-fg-dim">{s.ts}</div>
              </div>
            </div>
            <div className="min-w-0">
              <h3 className="text-[14px] font-medium text-fg">{s.title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">{s.detail}</p>
            </div>
            <Link to="/v2/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">
              view →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-fg-muted">
      {children}
    </div>
  );
}

function SubLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-fg-muted">
      {children}
    </div>
  );
}
