import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/sessions")({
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
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <SessionsTable />
      <ExpandedSession />
      <SuspiciousFeed />
      <BulkActions />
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
          <span className="text-fg">Active sessions</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Active sessions</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="size-2 rounded-full bg-green" />
          <span className="font-mono">
            <strong className="text-fg mono-num">47</strong>
            <span className="text-fg-dim"> sessions across </span>
            <span className="text-fg mono-num">8</span>
            <span className="text-fg-dim"> members </span>
            <span className="text-fg-dim">·</span>
            <span className="ml-3 text-red mono-num">3</span>
            <span className="text-fg-dim"> flagged for review</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          ⤓ Export
        </button>
        <button className="rounded-md border border-red/40 bg-red/[0.06] px-3.5 py-2 text-[13px] font-semibold text-red hover:bg-red/15">
          Force re-auth all
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Total active", v: "47", delta: "↑ 6 vs yesterday", up: true, spark: "M0,18 L20,16 L40,15 L60,13 L80,11" },
    { lbl: "Members signed in", v: "8", delta: "of 11 in workspace", spark: "M0,16 L20,16 L40,15 L60,15 L80,14" },
    { lbl: "Devices", v: "21", delta: "12 desktop · 5 mobile · 4 CLI", spark: "M0,16 L20,15 L40,15 L60,14 L80,13" },
    { lbl: "IPs · countries", v: "18", delta: "11 countries · 4 ASNs", spark: "M0,16 L20,16 L40,14 L60,14 L80,13" },
    { lbl: "Flagged", v: "3", color: "red" as const, delta: "2 geo-impossible · 1 TLS shift", spark: "M0,18 L20,17 L40,17 L60,12 L80,5" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
              x.color === "red" ? "text-red" : "text-fg"
            }`}
          >
            {x.v}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "red" ? "text-red" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "red" ? "var(--color-red)" : "var(--color-fg-dim)"}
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
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">member</span>
      <button className="rounded-md border border-line-strong bg-surface-2 px-2 py-0.5 text-[11px] text-fg-muted hover:text-fg">all 8 ▾</button>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">device</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px]">
        {[
          ["desktop", true],
          ["mobile", true],
          ["CLI", true],
          ["CI", false],
        ].map(([l, on]) => (
          <button
            key={l as string}
            className={`rounded px-2 py-0.5 text-[11px] ${on ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"}`}
          >
            {l as string}
          </button>
        ))}
      </div>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">country</span>
      <button className="rounded-md border border-line-strong bg-surface-2 px-2 py-0.5 text-[11px] text-fg-muted hover:text-fg">all 11 ▾</button>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">via</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px]">
        {[
          ["SSO", true],
          ["email", true],
          ["GitHub", true],
        ].map(([l, on]) => (
          <button
            key={l as string}
            className={`rounded px-2 py-0.5 text-[11px] ${on ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"}`}
          >
            {l as string}
          </button>
        ))}
      </div>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">risk</span>
      <button className="rounded-md border border-line-strong bg-surface-2 px-2 py-0.5 text-[11px] text-fg-muted hover:text-fg">≥ 0 ▾</button>

      <div className="flex max-w-[260px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input placeholder="search ip, ua, member…" className="flex-1 bg-transparent placeholder-fg-dim outline-none" />
      </div>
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

function SessionsTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">All sessions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">22 of 47 · sorted by last activity</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">scroll for more</span>
      </div>
      <div className="grid grid-cols-[24px_140px_140px_120px_140px_60px_70px_60px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span />
        <span>member</span>
        <span>device · ua</span>
        <span>ip · geo</span>
        <span>via · started</span>
        <span className="text-right">last</span>
        <span className="text-right">expires</span>
        <span className="text-right">risk</span>
        <span className="text-right">act</span>
      </div>
      <div className="max-h-[600px] overflow-y-auto">
        {SESSIONS.map((s) => (
          <SessionRow key={s.id} s={s} />
        ))}
      </div>
    </section>
  );
}

function SessionRow({ s }: { s: Sess }) {
  const flagCls = s.flag === "red" ? "ring-1 ring-red/40 bg-red/[0.04]" : s.flag === "amber" ? "ring-1 ring-amber/40 bg-amber/[0.04]" : "";
  const cls = s.selected ? "bg-surface-2 ring-1 ring-fg/20" : flagCls || "hover:bg-surface-2";
  return (
    <div className={`grid grid-cols-[24px_140px_140px_120px_140px_60px_70px_60px_60px] items-center gap-3 border-t border-line px-4 py-2 text-[11px] ${cls}`}>
      <input type="checkbox" className="size-3 rounded border-line-strong" />
      <span className="flex items-center gap-1.5">
        <img src={AV[s.member]} alt={s.memberName} />
        <span className="truncate text-fg">{s.memberName}</span>
        {s.current && (
          <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1 py-px font-mono text-[8px] uppercase tracking-wider text-cyan">you</span>
        )}
      </span>
      <span className="min-w-0 truncate">
        <span className="font-mono text-[10.5px] text-fg">{s.device}</span>
        <div className="mt-0.5 truncate font-mono text-[9.5px] text-fg-dim">{s.ua}</div>
      </span>
      <span className="min-w-0 truncate">
        <span className="font-mono text-[10.5px] text-fg">{s.ip}</span>
        <div className="mt-0.5 truncate font-mono text-[9.5px] text-fg-dim">{s.geo}</div>
      </span>
      <span className="min-w-0 truncate">
        <span className="font-mono text-[10.5px] text-fg-muted">{s.via}</span>
        <div className="mt-0.5 truncate font-mono text-[9.5px] text-fg-dim">{s.started}</div>
      </span>
      <span className="text-right font-mono text-[10px] text-fg-dim">{s.lastActive}</span>
      <span className="text-right font-mono text-[10px] text-fg-dim">{s.expires}</span>
      <span
        className={`text-right font-mono text-[10.5px] ${
          s.risk >= 70 ? "text-red" : s.risk >= 30 ? "text-amber" : "text-fg-muted"
        }`}
      >
        {s.risk}
        {s.flag && <span className="ml-1">{s.flag === "red" ? "●" : "▲"}</span>}
      </span>
      <span className="flex justify-end gap-1.5 font-mono text-[10px] text-fg-muted">
        <button className="hover:text-fg">⊕</button>
        <button className="hover:text-red">⊗</button>
        <button className="hover:text-amber">⚑</button>
      </span>
    </div>
  );
}

/* =========================================================================
   EXPANDED SESSION
   ========================================================================= */

function ExpandedSession() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <img src={AV.chronark} alt="chronark" className="!size-8" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-medium">chronark · macOS Chrome</span>
              <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">current</span>
              <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-green">healthy</span>
            </div>
            <div className="mt-0.5 font-mono text-[10.5px] text-fg-muted">
              sess_01HSJ4kf · started 4h 12m ago · expires in 7h 48m · risk 4
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⚑ Flag</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-2.5 py-1 text-[11px] text-amber hover:bg-amber/15">Force re-auth</button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-2.5 py-1 text-[11px] font-medium text-red hover:bg-red/15">Sign out</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        {/* DEVICE FINGERPRINT */}
        <div className="bg-surface px-5 py-4">
          <SectionLbl>Device fingerprint</SectionLbl>
          <div className="space-y-1.5 text-[11.5px]">
            <KV k="OS" v="macOS 14.6 (Sonoma)" />
            <KV k="browser" v="Chrome 138.0.6872.118" />
            <KV k="hardware" v="Apple M3 Pro · 18GB" />
            <KV k="screen" v="3024 × 1964 · 2x" />
            <KV k="timezone" v="America/Los_Angeles" />
            <KV k="locale" v="en-US" />
            <KV k="fingerprint" v="fp_3xQv9LpKr…" mono />
          </div>
        </div>

        {/* TLS INFO */}
        <div className="bg-surface px-5 py-4">
          <SectionLbl>TLS · Network</SectionLbl>
          <div className="space-y-1.5 text-[11.5px]">
            <KV k="ip" v="73.42.18.221" mono />
            <KV k="asn" v="AS7922 Comcast" />
            <KV k="reverse dns" v="c-73-42-18-221.hsd1.ca.comcast.net" mono />
            <KV k="JA3" v="cd08e31494f9531f560d64c695473da9" mono />
            <KV k="JA4" v="t13d1516h2_8daaf6152771_b186095e22b6" mono />
            <KV k="cipher" v="TLS_AES_128_GCM_SHA256" mono />
            <KV k="ALPN" v="h2" mono />
          </div>
        </div>

        {/* RECENT ACTIONS */}
        <div className="bg-surface px-5 py-4">
          <SectionLbl>Recent actions in this session</SectionLbl>
          <div className="space-y-1 text-[11px]">
            {[
              { ts: "10:42:18", txt: "created key k_3xQv9Lp…", tone: "green" },
              { ts: "10:38:14", txt: "promoted v2.0.132 → production", tone: "muted" },
              { ts: "09:58:22", txt: "changed plan starter → enterprise", tone: "amber" },
              { ts: "09:41:18", txt: "updated firewall rule wf_03kx", tone: "amber" },
              { ts: "08:21:06", txt: "raised ratelimit fireworks-ai", tone: "muted" },
              { ts: "07:14:42", txt: "deleted KV namespace test-cache", tone: "red" },
              { ts: "06:44:18", txt: "viewed /app/secrets · 30 reads", tone: "amber" },
              { ts: "06:31:18", txt: "signed in via Okta SSO + webauthn", tone: "muted" },
            ].map((r, i) => (
              <div key={i} className="flex items-center gap-2 border-b border-line py-1 last:border-b-0">
                <span
                  className={`size-1 rounded-full ${
                    r.tone === "green"
                      ? "bg-green"
                      : r.tone === "red"
                      ? "bg-red"
                      : r.tone === "amber"
                      ? "bg-amber"
                      : "bg-fg-muted"
                  }`}
                />
                <span className="mono-num text-[10px] text-fg-dim">{r.ts}</span>
                <span className="truncate text-fg-muted">{r.txt}</span>
              </div>
            ))}
            <Link to="/app/audit" className="mt-2 block text-[11px] text-cyan hover:underline">
              View full audit trail →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLbl({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
      {children}
    </div>
  );
}

function KV({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-line py-1 last:border-b-0">
      <span className="text-fg-muted">{k}</span>
      <span className={mono ? "font-mono text-[10.5px] text-fg" : "text-fg"}>{v}</span>
    </div>
  );
}

/* =========================================================================
   SUSPICIOUS ACTIVITY FEED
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Suspicious activity</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Anomaly detection · last 24h</div>
        </div>
        <Link to="/app/audit" className="text-[11px] text-fg-muted hover:text-fg">
          Full audit →
        </Link>
      </div>
      {SUSP.map((s, i) => (
        <div
          key={i}
          className={`grid grid-cols-[16px_60px_140px_1fr_80px] items-start gap-3 border-t border-line px-4 py-2.5 text-[11.5px] ${
            s.sev === "high" ? "bg-red/[0.02]" : ""
          }`}
        >
          <span className={`mt-1 size-2 rounded-full ${s.sev === "high" ? "bg-red ring-2 ring-red/30" : "bg-amber"}`} />
          <span className="font-mono text-[10px] text-fg-dim">{s.ts}</span>
          <span className="flex items-center gap-1.5">
            <img src={AV[s.member]} alt={s.memberName} />
            <span className="truncate text-fg">{s.memberName}</span>
          </span>
          <div className="min-w-0">
            <div className="font-medium text-fg">{s.title}</div>
            <div className="mt-0.5 text-fg-muted">{s.detail}</div>
          </div>
          <span className="text-right">
            <Link to="/app/audit" className="font-mono text-[10px] text-fg-muted hover:text-fg">view →</Link>
          </span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   BULK ACTIONS
   ========================================================================= */

function BulkActions() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-5 py-3">
      <div className="flex items-center gap-2 text-[11px]">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">selected</span>
        <span className="rounded border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] text-fg">3</span>
        <span className="text-fg-muted">of 47 sessions</span>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-[11px]">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 hover:bg-surface-2">Force 2FA re-auth</button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 hover:bg-surface-2">⤓ Export</button>
        <button className="rounded-md border border-red/40 bg-red/[0.06] px-2.5 py-1 font-medium text-red hover:bg-red/15">Revoke selected</button>
      </div>
    </div>
  );
}
