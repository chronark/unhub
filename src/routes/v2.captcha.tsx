import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/captcha")({
  component: CaptchaPage,
});

function CaptchaPage() {
  return (
    <div className="mx-auto max-w-[1180px] px-2 py-2">
      <Header />
      <Hero />
      <SitesSection />
      <FocusedSiteSection />
      <DecisionSection />
      <LiveAndPrivacySection />
      <RulesAndIntelSection />
      <SdkSection />
    </div>
  );
}

/* =========================================================================
   SECTION HEADER (eyebrow + optional title)
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </div>
  );
}

/* =========================================================================
   PAGE HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-12 pt-6">
      <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span>/</span>
        <span className="text-fg-muted">Captcha</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight">
            CAPTCHA
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Bot challenges across twelve customer-facing sites — privacy-preserving by default.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] hover:bg-surface-2">
            Docs
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New site
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — primary insight
   ========================================================================= */

function Hero() {
  return (
    <section className="mb-14">
      <Eyebrow>Last 24 hours</Eyebrow>
      <div className="rounded-2xl border border-line bg-surface px-8 py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
              Solved silently
            </div>
            <div className="mt-3 mono-num text-[64px] font-semibold leading-none tracking-tight text-green">
              99.6<span className="ml-1 text-[28px] text-fg-muted">%</span>
            </div>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-fg-muted">
              <span className="mono-num text-fg">4.18M</span> of{" "}
              <span className="mono-num text-fg">4.20M</span> challenges passed without showing UI.
              Interactive prompts shown to <span className="mono-num text-fg">0.4%</span> of visitors.
            </p>
          </div>

          <div className="lg:border-l lg:border-line lg:pl-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
              Challenges issued
            </div>
            <div className="mt-3 mono-num text-[36px] font-semibold leading-none tracking-tight">
              4.2<span className="ml-1 text-[20px] text-fg-muted">M</span>
            </div>
            <div className="mt-3 mono-num text-[13px] text-green">
              +6.4% vs prior 24h
            </div>
            <div className="mt-1 text-[13px] text-fg-muted">
              Avg solve <span className="mono-num text-fg">1.4s</span> · p99{" "}
              <span className="mono-num text-fg">4.2s</span>
            </div>
          </div>

          <div className="lg:border-l lg:border-line lg:pl-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
              Bots blocked
            </div>
            <div className="mt-3 mono-num text-[36px] font-semibold leading-none tracking-tight text-amber">
              16.8<span className="ml-1 text-[20px] text-fg-muted">k</span>
            </div>
            <div className="mt-3 mono-num text-[13px] text-fg-muted">
              0.4% bot-confirmed
            </div>
            <div className="mt-1 text-[13px] text-fg-muted">
              <span className="mono-num text-cyan">412k</span> privacy-pass tokens issued
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SITES TABLE
   ========================================================================= */

type Site = {
  id: string;
  domain: string;
  mode: "Invisible" | "Managed" | "Non-interactive" | "Custom";
  siteKey: string;
  challenges: string;
  passRate: number;
  lastConfig: string;
  owner: { name: string; gh: string };
  expanded?: boolean;
};

const SITES: Site[] = [
  { id: "site_zk4Kx7QvqRBeAsN", domain: "app.unkey.com", mode: "Invisible", siteKey: "0x4AAAAAAA_zk4Kx7Qv", challenges: "412k", passRate: 99.8, lastConfig: "2d ago", owner: { name: "chronark", gh: "18246773" }, expanded: true },
  { id: "site_2pLwSm9aQ4nMxBr", domain: "signup.unkey.com", mode: "Managed", siteKey: "0x4AAAAAAA_2pLwSm9a", challenges: "84k", passRate: 96.4, lastConfig: "8d ago", owner: { name: "perkinsjr", gh: "45409975" } },
  { id: "site_4xKf2pNm9bQrSw", domain: "api.unkey.com", mode: "Non-interactive", siteKey: "0x4AAAAAAA_4xKf2pNm", challenges: "284k", passRate: 99.4, lastConfig: "44d ago", owner: { name: "chronark", gh: "18246773" } },
  { id: "site_7zJmRb1xQpNvT2", domain: "status.unkey.com", mode: "Invisible", siteKey: "0x4AAAAAAA_7zJmRb1x", challenges: "8.2k", passRate: 99.9, lastConfig: "60d ago", owner: { name: "ogzhanolguncu", gh: "21091016" } },
  { id: "site_5xVnPlKj3rXm2p", domain: "support.unkey.com", mode: "Managed", siteKey: "0x4AAAAAAA_5xVnPlKj", challenges: "2.4k", passRate: 95.2, lastConfig: "12d ago", owner: { name: "perkinsjr", gh: "45409975" } },
  { id: "site_9wQrKn3vJpZb4t", domain: "docs.unkey.com", mode: "Invisible", siteKey: "0x4AAAAAAA_9wQrKn3v", challenges: "184k", passRate: 99.6, lastConfig: "21d ago", owner: { name: "Flo4604", gh: "53355483" } },
  { id: "site_6kGhFs2rQp1bWz", domain: "auth.unkey.com", mode: "Non-interactive", siteKey: "0x4AAAAAAA_6kGhFs2r", challenges: "94k", passRate: 99.2, lastConfig: "3d ago", owner: { name: "Flo4604", gh: "53355483" } },
  { id: "site_1aBcDeFgHi8jKl", domain: "share.unkey.app", mode: "Invisible", siteKey: "0x4AAAAAAA_1aBcDeFg", challenges: "412", passRate: 100, lastConfig: "84d ago", owner: { name: "ogzhanolguncu", gh: "21091016" } },
  { id: "site_3kFq8nR2TqMxBr", domain: "feedback.unkey.com", mode: "Managed", siteKey: "0x4AAAAAAA_3kFq8nR2", challenges: "1.2k", passRate: 92.8, lastConfig: "2h ago", owner: { name: "perkinsjr", gh: "45409975" } },
  { id: "site_8tBxKn4vJpZb4t", domain: "examples.unkey.com", mode: "Invisible", siteKey: "0x4AAAAAAA_8tBxKn4v", challenges: "8.4k", passRate: 99.8, lastConfig: "44d ago", owner: { name: "chronark", gh: "18246773" } },
  { id: "site_4mKfJa6BvqRBeAsN", domain: "billing.unkey.com", mode: "Custom", siteKey: "0x4AAAAAAA_4mKfJa6B", challenges: "412", passRate: 100, lastConfig: "1d ago", owner: { name: "chronark", gh: "18246773" } },
  { id: "site_2sFp1jWqRBeAsN", domain: "marketing.unkey.com", mode: "Managed", siteKey: "0x4AAAAAAA_2sFp1jWq", challenges: "184", passRate: 88.4, lastConfig: "94d ago", owner: { name: "perkinsjr", gh: "45409975" } },
];

function SitesSection() {
  return (
    <section className="mb-14">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <Eyebrow>Sites</Eyebrow>
          <h2 className="text-[20px] font-semibold tracking-tight">Twelve sites configured</h2>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[11px]">
          {[["all", "12", true], ["invisible", "5"], ["managed", "4"], ["non-int", "2"], ["custom", "1"]].map(([l, n, a]) => (
            <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
              {l}<span className="text-fg-dim">{n}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_120px_100px_72px_120px] gap-6 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
          <span>Domain</span>
          <span>Mode</span>
          <span className="text-right">Challenges</span>
          <span className="text-right">Pass</span>
          <span>Owner</span>
        </div>
        {SITES.map((s) => <SiteRow key={s.id} s={s} />)}
        <div className="border-t border-line px-6 py-4 font-mono text-[11px] text-fg-muted">
          12 sites · sorted by challenges/24h · edge-evaluated · p99{" "}
          <span className="mono-num text-fg">8ms</span>
        </div>
      </div>
    </section>
  );
}

function SiteRow({ s }: { s: Site }) {
  const passCls = s.passRate >= 99 ? "text-green" : s.passRate >= 95 ? "text-fg" : "text-amber";
  const modeCls =
    s.mode === "Invisible" ? "text-cyan" :
    s.mode === "Managed" ? "text-amber" :
    s.mode === "Non-interactive" ? "text-fg-muted" :
    "text-purple";
  return (
    <div className={`grid grid-cols-[1.4fr_120px_100px_72px_120px] items-center gap-6 border-t border-line px-6 py-4 hover:bg-surface-2 ${s.expanded ? "bg-cyan/[0.025]" : ""}`}>
      <div className="min-w-0">
        <div className="truncate font-mono text-[13px] text-fg">{s.domain}</div>
        <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{s.id}</div>
      </div>
      <span className={`font-mono text-[12px] ${modeCls}`}>{s.mode}</span>
      <span className="mono-num text-right text-[13px] text-fg">{s.challenges}</span>
      <span className={`mono-num text-right text-[13px] ${passCls}`}>{s.passRate}%</span>
      <span className="flex items-center gap-2">
        <img src={`https://avatars.githubusercontent.com/u/${s.owner.gh}?s=32`} alt={s.owner.name} className="size-5 rounded-full" />
        <span className="truncate font-mono text-[11px] text-fg-muted">{s.owner.name}</span>
      </span>
    </div>
  );
}

/* =========================================================================
   FOCUSED SITE — app.unkey.com
   ========================================================================= */

function FocusedSiteSection() {
  return (
    <section className="mb-14">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <Eyebrow>Focused site</Eyebrow>
          <h2 className="flex items-center gap-3 text-[20px] font-semibold tracking-tight">
            app.unkey.com
            <span className="rounded-md border border-cyan/30 bg-cyan/[0.06] px-2 py-0.5 font-mono text-[11px] text-cyan">
              invisible
            </span>
          </h2>
          <div className="mt-1 font-mono text-[11px] text-fg-dim">site_zk4Kx7QvqRBeAsN</div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Diff</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Test challenge</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-[12px] font-semibold text-canvas">Save</button>
        </div>
      </div>

      <div className="space-y-px overflow-hidden rounded-xl border border-line bg-line">
        <LivePreview />
        <Configuration />
        <ChallengeType />
        <SignalAndClearance />
        <ThreatIndicators />
        <EmbedSnippet />
      </div>
    </section>
  );
}

function LivePreview() {
  return (
    <div className="bg-surface px-8 py-8">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <Eyebrow>Live preview</Eyebrow>
          <div className="text-[14px] text-fg-muted">Four visual states · click to cycle</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[2px] font-mono text-[11px]">
          <span className="rounded bg-surface px-2 py-0.5 text-fg">light</span>
          <span className="rounded px-2 py-0.5 text-fg-muted">dark</span>
          <span className="rounded px-2 py-0.5 text-fg-muted">auto</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <Widget label="idle" state="idle" theme="light" />
        <Widget label="verifying" state="verifying" theme="light" />
        <Widget label="success" state="success" theme="light" />
        <Widget label="failure" state="failure" theme="dark" />
      </div>
    </div>
  );
}

function Widget({ label, state, theme }: { label: string; state: "idle" | "verifying" | "success" | "failure"; theme: "light" | "dark" }) {
  const isLight = theme === "light";
  const bg = isLight ? "bg-white" : "bg-zinc-900";
  const border = isLight ? "border-zinc-200" : "border-zinc-700";
  const text = isLight ? "text-zinc-900" : "text-zinc-100";
  const sub = isLight ? "text-zinc-500" : "text-zinc-400";

  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">{label}</span>
      <div className={`flex items-center gap-3 rounded-md border ${border} ${bg} px-4 py-3 shadow-sm`}>
        {state === "idle" && (
          <span className={`flex size-5 items-center justify-center rounded border ${isLight ? "border-zinc-300" : "border-zinc-600"}`}>
            <span className="size-2.5 rounded-sm bg-transparent" />
          </span>
        )}
        {state === "verifying" && (
          <span className="flex size-5 items-center justify-center">
            <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke={isLight ? "#a1a1aa" : "#71717a"} strokeWidth="2" strokeDasharray="40" strokeLinecap="round" />
            </svg>
          </span>
        )}
        {state === "success" && (
          <span className="flex size-5 items-center justify-center rounded bg-emerald-500">
            <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
              <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
        {state === "failure" && (
          <span className="flex size-5 items-center justify-center rounded bg-red-500">
            <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            </svg>
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className={`text-[13px] font-medium ${text}`}>
            {state === "idle" && "I'm human"}
            {state === "verifying" && "Verifying…"}
            {state === "success" && "Success"}
            {state === "failure" && "Try again"}
          </div>
          <div className={`text-[11px] ${sub}`}>
            {state === "idle" && "Click to verify"}
            {state === "verifying" && "Privacy-preserving"}
            {state === "success" && "Token issued · 30min"}
            {state === "failure" && "Bot signal detected"}
          </div>
        </div>
        <div className={`flex flex-col items-end font-mono text-[9px] ${sub}`}>
          <span className="font-semibold tracking-tight">UNKEY</span>
          <span>captcha</span>
        </div>
      </div>
    </div>
  );
}

function Configuration() {
  return (
    <div className="bg-surface px-8 py-8">
      <Eyebrow>Configuration</Eyebrow>
      <div className="space-y-3 font-mono text-[12px]">
        <KVRow label="site-key" mono="0x4AAAAAAA_zk4Kx7Qv••••••••••••••" />
        <KVRow label="secret-key" mono="0xSEC_••••••••••••••••••••••••••••" trail={<span className="text-amber">rotate</span>} />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-md border border-line bg-surface-2/40 px-4 py-3">
            <div className="text-[10px] uppercase tracking-[0.14em] text-fg-dim">Allowed origins</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg">https://app.unkey.com</span>
              <span className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg">https://*.unkey.app</span>
              <span className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg">https://localhost:3000</span>
              <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg-muted hover:text-fg">+ origin</button>
            </div>
          </div>
          <div className="rounded-md border border-line bg-surface-2/40 px-4 py-3">
            <div className="text-[10px] uppercase tracking-[0.14em] text-fg-dim">Action labels</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg">login</span>
              <span className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg">signup</span>
              <span className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg">create-key</span>
              <span className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg">password-reset</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-md border border-line bg-surface-2/40 px-4 py-3">
            <div className="text-[10px] uppercase tracking-[0.14em] text-fg-dim">Theme</div>
            <div className="mt-1 text-[13px] text-fg">auto · matches dashboard</div>
          </div>
          <div className="rounded-md border border-line bg-surface-2/40 px-4 py-3">
            <div className="text-[10px] uppercase tracking-[0.14em] text-fg-dim">Language</div>
            <div className="mt-1 text-[13px] text-fg">auto-detect · 28 supported</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KVRow({ label, mono, trail }: { label: string; mono: string; trail?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-line bg-surface-2/40 px-4 py-2.5">
      <span className="rounded border border-line-strong bg-surface px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-fg-muted">{label}</span>
      <span className="flex-1 truncate text-fg">{mono}</span>
      {trail && <span className="flex items-center gap-2 text-fg-dim">{trail}</span>}
    </div>
  );
}

function ChallengeType() {
  const types = [
    { name: "Managed", desc: "CF picks the right challenge based on signal — interactive when uncertain.", active: false },
    { name: "Non-interactive", desc: "Runs in the background — no UI shown unless verification fails.", active: false },
    { name: "Invisible", desc: "Pure JS — no UI ever shown. Token issued silently when device is human-like.", active: true },
    { name: "Mobile-friendly", desc: "Touch-optimized · large hit-targets · gestural verification.", active: false },
  ];
  return (
    <div className="bg-surface px-8 py-8">
      <Eyebrow>Challenge type</Eyebrow>
      <p className="mb-5 max-w-xl text-[14px] text-fg-muted">
        Applies workspace-wide unless overridden by action label.
      </p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {types.map((t) => (
          <button
            key={t.name}
            className={`flex flex-col gap-2 rounded-md border px-5 py-4 text-left ${t.active ? "border-cyan/30 bg-cyan/[0.04]" : "border-line bg-surface hover:bg-surface-2"}`}
          >
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${t.active ? "bg-cyan ring-3 ring-cyan/15" : "bg-fg-dim"}`} />
              <span className={`text-[14px] font-medium ${t.active ? "text-cyan" : "text-fg"}`}>{t.name}</span>
              {t.active && <span className="ml-auto rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-[0.14em] text-cyan">selected</span>}
            </div>
            <div className="text-[13px] leading-relaxed text-fg-muted">{t.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function SignalAndClearance() {
  return (
    <div className="bg-surface px-8 py-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr]">
        <PassRateBySignal />
        <PreClearance />
      </div>
    </div>
  );
}

function PassRateBySignal() {
  const cats = [
    { label: "Plausibly human", pct: 84.2, color: "green" as const },
    { label: "Anomalous", pct: 8.4, color: "amber" as const },
    { label: "Bot-like", pct: 3.8, color: "amber" as const },
    { label: "Known-bot", pct: 2.4, color: "red" as const },
    { label: "Repeat", pct: 0.8, color: "fg" as const },
    { label: "New", pct: 0.4, color: "cyan" as const },
  ];
  return (
    <div>
      <Eyebrow>Pass rate by signal</Eyebrow>
      <div className="mb-5 text-[13px] text-fg-muted">Last 1 hour · classification</div>
      <div className="space-y-3">
        {cats.map((c) => (
          <div key={c.label}>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-fg">{c.label}</span>
              <span className={`mono-num ${c.color === "green" ? "text-green" : c.color === "amber" ? "text-amber" : c.color === "red" ? "text-red" : c.color === "cyan" ? "text-cyan" : "text-fg"}`}>{c.pct}%</span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${c.color === "green" ? "bg-green" : c.color === "amber" ? "bg-amber" : c.color === "red" ? "bg-red" : c.color === "cyan" ? "bg-cyan" : "bg-fg-muted"}`}
                style={{ width: `${Math.min(c.pct * 4, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-line pt-4 text-[12px] leading-relaxed text-fg-muted">
        Signals computed from <span className="text-fg">14 features</span> — TLS fingerprint, header order, canvas hash, WebGL, timing, mouse-entropy.
      </div>
    </div>
  );
}

function PreClearance() {
  return (
    <div>
      <Eyebrow>Pre-clearance</Eyebrow>
      <div className="space-y-3 font-mono text-[12px]">
        <div className="rounded-md border border-line bg-surface-2/40 px-4 py-3">
          <div className="text-[10px] uppercase tracking-[0.14em] text-fg-dim">Cookie</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-fg">cf_clearance</span>
            <span className="text-fg-muted">httpOnly · secure</span>
          </div>
        </div>
        <div className="rounded-md border border-line bg-surface-2/40 px-4 py-3">
          <div className="text-[10px] uppercase tracking-[0.14em] text-fg-dim">TTL · scope</div>
          <div className="mt-1 text-fg">30 min · .unkey.com</div>
        </div>
        <div className="rounded-md border border-line bg-surface-2/40 px-4 py-3">
          <div className="text-[10px] uppercase tracking-[0.14em] text-fg-dim">Re-verify on</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg">action=signup</span>
            <span className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg">action=password-reset</span>
            <span className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg-muted">+2 more</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ThreatIndicators() {
  const asns = [
    { name: "AS14061 · DigitalOcean", pct: 18.2, threat: true },
    { name: "AS16509 · Amazon AWS", pct: 12.4, threat: true },
    { name: "AS49981 · WorldStream", pct: 8.4, threat: true },
    { name: "AS7922 · Comcast", pct: 6.2 },
    { name: "AS5089 · Virgin Media", pct: 4.8 },
    { name: "AS3320 · Deutsche Telekom", pct: 4.2 },
    { name: "AS9929 · China Telecom", pct: 3.8, threat: true },
    { name: "AS24940 · Hetzner", pct: 3.4, threat: true },
  ];
  const countries = [
    { code: "US", pct: 38.4 },
    { code: "DE", pct: 14.2 },
    { code: "GB", pct: 8.4 },
    { code: "FR", pct: 6.2 },
    { code: "BR", pct: 5.4 },
    { code: "IN", pct: 4.8 },
    { code: "CN", pct: 3.2, threat: true },
    { code: "RU", pct: 2.4, threat: true },
  ];
  const clusters = [
    { name: "Chrome 134 · macOS · default fingerprint", pct: 64.2, label: "human" as const },
    { name: "Headless Chromium · linux · puppeteer-default", pct: 12.4, label: "bot" as const },
    { name: "Firefox 138 · windows · privacy-shielded", pct: 8.2, label: "human" as const },
    { name: "Safari 18 · iOS · default", pct: 6.8, label: "human" as const },
    { name: "playwright · stealth-plugin · evasion-set-A", pct: 4.2, label: "bot" as const },
    { name: "curl · 8.7.1 · cli", pct: 2.4, label: "bot" as const },
  ];
  return (
    <div className="bg-surface px-8 py-8">
      <Eyebrow>Threat indicators</Eyebrow>
      <p className="mb-6 max-w-xl text-[14px] text-fg-muted">
        ASN, country, and device fingerprint clusters · 1 hour window.
      </p>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div>
          <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">Top ASNs</div>
          <div className="space-y-2">
            {asns.map((a) => (
              <div key={a.name} className="flex items-center gap-3 text-[12px]">
                <span className={`truncate font-mono ${a.threat ? "text-amber" : "text-fg"}`}>{a.name}</span>
                <span className="ml-auto mono-num text-fg-muted">{a.pct}%</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">Top countries</div>
          <div className="space-y-2">
            {countries.map((c) => (
              <div key={c.code} className="flex items-center gap-3 font-mono text-[12px]">
                <span className={c.threat ? "text-amber" : "text-fg"}>{c.code}</span>
                <span className="ml-auto mono-num text-fg-muted">{c.pct}%</span>
                <span className="h-1 w-16 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${c.threat ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${Math.min(c.pct * 2.5, 100)}%` }} />
                </span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">Fingerprint clusters</div>
          <div className="space-y-2.5">
            {clusters.map((c) => (
              <div key={c.name} className="text-[12px]">
                <div className="flex items-center justify-between gap-2">
                  <span className={`truncate font-mono ${c.label === "bot" ? "text-amber" : "text-fg"}`}>{c.name}</span>
                  <span className="mono-num text-fg-muted">{c.pct}%</span>
                </div>
                <div className="mt-1 h-1 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${c.label === "bot" ? "bg-amber" : "bg-green"}`} style={{ width: `${Math.min(c.pct, 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EmbedSnippet() {
  return (
    <div className="bg-surface px-8 py-8">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <Eyebrow>Embed snippet</Eyebrow>
          <div className="text-[14px] text-fg-muted">Copy · paste into your form · 4 framework variants</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px] font-mono text-[11px]">
          <span className="rounded bg-surface-2 px-2 py-0.5 text-fg">react</span>
          <span className="rounded px-2 py-0.5 text-fg-muted">vanilla</span>
          <span className="rounded px-2 py-0.5 text-fg-muted">iframe</span>
          <span className="rounded px-2 py-0.5 text-fg-muted">script</span>
        </div>
      </div>
      <pre className="overflow-x-auto rounded-md border border-line bg-surface-2/30 px-5 py-4 font-mono text-[12px] leading-relaxed">
{`import { Captcha } `}<span className="text-cyan">from</span>{` `}<span className="text-green">"@unkey/captcha-react"</span>{`;

`}<span className="text-cyan">export function</span>{` `}<span className="text-amber">SignupForm</span>{`() {
  `}<span className="text-cyan">const</span>{` [token, setToken] = `}<span className="text-amber">useState</span>{`<`}<span className="text-cyan">string</span>{` | null>(null);

  `}<span className="text-cyan">return</span>{` (
    <form `}<span className="text-amber">onSubmit</span>{`={async (e) => {
      e.`}<span className="text-amber">preventDefault</span>{`();
      `}<span className="text-fg-dim">// token is short-lived (~5min) and single-use</span>{`
      `}<span className="text-cyan">await</span>{` `}<span className="text-amber">fetch</span>{`(`}<span className="text-green">"/api/signup"</span>{`, {
        method: `}<span className="text-green">"POST"</span>{`,
        headers: { `}<span className="text-green">"x-captcha-token"</span>{`: token! },
      });
    }}>
      <Captcha
        siteKey={`}<span className="text-green">"0x4AAAAAAA_zk4Kx7Qv..."</span>{`}
        action={`}<span className="text-green">"signup"</span>{`}
        theme={`}<span className="text-green">"auto"</span>{`}
        onSuccess={setToken}
      />
    </form>
  );
}`}
      </pre>
      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-fg-muted">
        <span>14 lines · ESM only · zero deps · 4.2 KB gzipped</span>
        <span><span className="text-fg-muted">npm install</span> <span className="text-fg">@unkey/captcha-react</span></span>
      </div>
    </div>
  );
}

/* =========================================================================
   DECISION — bot reasoning explainer
   ========================================================================= */

function DecisionSection() {
  const bullets = [
    { ts: "10:42:18.412", msg: "User-agent rare across population (0.04%)", weight: "+0.18", tone: "amber" as const },
    { ts: "10:42:18.412", msg: "Browser canvas fingerprint matches known scraper bucket #cb-44", weight: "+0.24", tone: "amber" as const },
    { ts: "10:42:18.413", msg: "Time-on-page 0.3s · below human floor (1.2s)", weight: "+0.12", tone: "amber" as const },
    { ts: "10:42:18.413", msg: "Mouse movement entropy low (H=1.4) · expected H>2.8 for humans", weight: "+0.16", tone: "amber" as const },
    { ts: "10:42:18.414", msg: "TLS JA4 fingerprint matches puppeteer-default baseline", weight: "+0.14", tone: "red" as const },
    { ts: "10:42:18.415", msg: "Behavioral score 0.84 / 1.0 — challenge issued", weight: "challenge", tone: "amber" as const },
    { ts: "10:42:21.118", msg: "Solve attempt succeeded · proof-of-work + 1 interactive token", weight: "solved 2.7s", tone: "green" as const },
    { ts: "10:42:21.119", msg: "Issued cookie clearance · valid 30min · scope=.unkey.com", weight: "cleared", tone: "green" as const },
  ];
  return (
    <section className="mb-14">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <Eyebrow>Decision trace</Eyebrow>
          <h2 className="text-[20px] font-semibold tracking-tight">Why a recent challenge was issued</h2>
          <div className="mt-1 font-mono text-[11px] text-fg-dim">decision_4mKfJa6Bvq</div>
        </div>
        <Link to="/v2/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">audit log →</Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface px-8 py-7">
        <div className="mb-6 flex flex-wrap gap-2 font-mono text-[11px]">
          <span className="rounded border border-line bg-surface-2 px-2.5 py-1 text-fg-muted">site <span className="text-fg">app.unkey.com</span></span>
          <span className="rounded border border-line bg-surface-2 px-2.5 py-1 text-fg-muted">action <span className="text-fg">signup</span></span>
          <span className="rounded border border-line bg-surface-2 px-2.5 py-1 text-fg-muted">ip <span className="text-fg">147.182.231.4</span></span>
          <span className="rounded border border-line bg-surface-2 px-2.5 py-1 text-fg-muted">geo <span className="text-fg">US · iad1</span></span>
          <span className="rounded border border-line bg-surface-2 px-2.5 py-1 text-fg-muted">ua-hash <span className="text-fg">ua_4mKfJa</span></span>
          <span className="rounded border border-amber/30 bg-amber/[0.04] px-2.5 py-1 text-amber">challenged → cleared</span>
        </div>

        <div className="space-y-1.5">
          {bullets.map((b, i) => {
            const tx = b.tone === "red" ? "text-red" : b.tone === "amber" ? "text-amber" : "text-green";
            const dot = b.tone === "red" ? "bg-red" : b.tone === "amber" ? "bg-amber" : "bg-green";
            return (
              <div key={i} className="grid grid-cols-[120px_1fr_120px] items-center gap-4 border-b border-line py-3 last:border-0 font-mono text-[12px]">
                <span className="mono-num text-fg-dim">{b.ts}</span>
                <span className="flex items-center gap-3 text-fg">
                  <span className={`size-1 shrink-0 rounded-full ${dot}`} />
                  <span>{b.msg}</span>
                </span>
                <span className={`mono-num text-right ${tx}`}>{b.weight}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 font-mono text-[12px] text-fg-muted">
          <span>final score <span className="mono-num text-amber">0.84</span> / 1.0 · threshold <span className="mono-num text-fg">0.6</span></span>
          <span>recipe <span className="text-fg">workspace · invisible · default-actions</span></span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LIVE FEED + PRIVACY
   ========================================================================= */

const FEED = [
  { ts: "10:42:18.421", ip: "73.42.18.221", site: "app.unkey.com", score: 0.04, decision: "PASS", country: "US" },
  { ts: "10:42:18.398", ip: "147.182.231.4", site: "app.unkey.com", score: 0.84, decision: "CHALLENGE", country: "US" },
  { ts: "10:42:18.371", ip: "82.18.114.9", site: "signup.unkey.com", score: 0.12, decision: "PASS", country: "GB" },
  { ts: "10:42:18.344", ip: "203.0.113.42", site: "auth.unkey.com", score: 0.96, decision: "BLOCK", country: "DE" },
  { ts: "10:42:18.321", ip: "13.107.42.14", site: "docs.unkey.com", score: 0.18, decision: "PASS", country: "US" },
  { ts: "10:42:18.298", ip: "84.21.18.99", site: "support.unkey.com", score: 0.62, decision: "CHALLENGE", country: "GB" },
  { ts: "10:42:18.271", ip: "104.28.42.91", site: "app.unkey.com", score: 0.08, decision: "PASS", country: "SG" },
  { ts: "10:42:18.244", ip: "172.105.88.12", site: "api.unkey.com", score: 0.92, decision: "BLOCK", country: "JP" },
  { ts: "10:42:18.218", ip: "62.149.18.4", site: "app.unkey.com", score: 0.22, decision: "PASS", country: "IT" },
  { ts: "10:42:18.198", ip: "194.32.99.41", site: "signup.unkey.com", score: 0.94, decision: "BLOCK", country: "RU" },
  { ts: "10:42:18.171", ip: "189.4.18.221", site: "marketing.unkey.com", score: 0.32, decision: "PASS", country: "BR" },
  { ts: "10:42:18.144", ip: "117.220.18.42", site: "app.unkey.com", score: 0.14, decision: "PASS", country: "IN" },
];

function LiveAndPrivacySection() {
  return (
    <section className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
      <ChallengeFeed />
      <PrivacyMode />
    </section>
  );
}

function ChallengeFeed() {
  return (
    <div>
      <div className="mb-3 flex items-end justify-between">
        <div>
          <Eyebrow>
            <span className="inline-flex items-center gap-2">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-green" />
              </span>
              Live · workspace
            </span>
          </Eyebrow>
          <h2 className="text-[20px] font-semibold tracking-tight">Challenge feed</h2>
        </div>
        <Link to="/v2/logs" className="font-mono text-[11px] text-fg-muted hover:text-fg">tail logs →</Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[110px_1fr_60px_100px] gap-4 border-b border-line px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
          <span>Time</span>
          <span>Source · site</span>
          <span className="text-right">Score</span>
          <span className="text-right">Decision</span>
        </div>
        <div className="max-h-[460px] overflow-y-auto">
          {FEED.map((r, i) => {
            const tone = r.decision === "PASS" ? "text-green" : r.decision === "CHALLENGE" ? "text-amber" : "text-red";
            const dot = r.decision === "PASS" ? "bg-green" : r.decision === "CHALLENGE" ? "bg-amber" : "bg-red";
            const scoreCls = r.score < 0.4 ? "text-fg-muted" : r.score < 0.7 ? "text-amber" : "text-red";
            return (
              <div key={i} className={`grid grid-cols-[110px_1fr_60px_100px] items-center gap-4 border-t border-line px-5 py-3 font-mono text-[12px] hover:bg-surface-2 ${i === 0 ? "bg-green/[0.02]" : ""}`}>
                <span className="mono-num text-fg-dim">{r.ts}</span>
                <div className="min-w-0">
                  <div className="truncate text-fg mono-num">{r.ip} <span className="ml-1 text-fg-dim">{r.country}</span></div>
                  <div className="truncate text-[11px] text-fg-muted">{r.site}</div>
                </div>
                <span className={`mono-num text-right ${scoreCls}`}>{r.score.toFixed(2)}</span>
                <span className={`inline-flex items-center justify-end gap-1.5 text-[11px] ${tone}`}>
                  <span className={`size-1 rounded-full ${dot}`} />
                  {r.decision}
                </span>
              </div>
            );
          })}
        </div>
        <div className="border-t border-line px-5 py-3 font-mono text-[11px] text-fg-muted">
          12 of <span className="mono-num text-fg">4,184,212</span> · last 24h · tail follow on
        </div>
      </div>
    </div>
  );
}

function PrivacyMode() {
  const tokens = [12, 14, 18, 22, 28, 36, 44, 52, 64, 78, 92, 108, 124, 138, 154, 168, 184, 196, 208, 218, 226, 234, 240, 244];
  const w = 320, h = 100, max = 260;
  const path = `M${tokens.map((v, i) => `${(i / (tokens.length - 1)) * w},${h - (v / max) * h * 0.92 - 4}`).join(" L")}`;
  return (
    <div>
      <div className="mb-3">
        <Eyebrow>Privacy mode · ON</Eyebrow>
        <h2 className="text-[20px] font-semibold tracking-tight">Stateless tokens</h2>
      </div>

      <div className="space-y-4 rounded-xl border border-line bg-surface px-6 py-6">
        <p className="text-[14px] leading-relaxed text-fg-muted">
          We don't store user data — only stateless privacy-pass tokens that prove humanness without linking back.
          Tokens are <span className="text-cyan">blind-signed</span>, <span className="text-cyan">single-use</span>, and expire in <span className="text-cyan">5 minutes</span>.
        </p>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">Tokens · 24h</span>
            <span className="mono-num text-[14px] text-cyan">412k</span>
          </div>
          <svg className="h-[100px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
            {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
            <path d={path} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" />
            <path d={`${path} L${w},${h} L0,${h} Z`} fill="var(--color-cyan)" opacity="0.08" />
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-line pt-4 font-mono text-[12px]">
          <div>
            <div className="text-[10px] uppercase tracking-[0.14em] text-fg-dim">Issued</div>
            <div className="mono-num mt-1 text-cyan">412,184</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.14em] text-fg-dim">Redeemed</div>
            <div className="mono-num mt-1 text-fg">408,221</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.14em] text-fg-dim">Double-spend</div>
            <div className="mono-num mt-1 text-amber">412</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.14em] text-fg-dim">Expired</div>
            <div className="mono-num mt-1 text-fg-muted">3,551</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   RULES + INTEL
   ========================================================================= */

function RulesAndIntelSection() {
  return (
    <section className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
      <CustomRules />
      <ThreatIntel />
    </section>
  );
}

function CustomRules() {
  const rules = [
    { id: "rule_4mKfJa", name: "Block ASN 14061 (DigitalOcean) on /signup", scope: "ip.asn = 'AS14061' AND path = '/signup'", action: "block", hits: "412/h", color: "red" as const },
    { id: "rule_2pLwSm", name: "Always challenge sanctioned countries", scope: "geo.country IN ['XX', 'YY']", action: "challenge", hits: "84/h", color: "amber" as const },
    { id: "rule_5xVnPl", name: "Pass for known-good API consumers", scope: "identity_id IN trusted_set", action: "allow", hits: "12,418/h", color: "green" as const },
    { id: "rule_8tBxKn", name: "Challenge headless-Chrome fingerprints", scope: "fp.cluster MATCH /headless-chromium/", action: "challenge", hits: "1.8k/h", color: "amber" as const },
  ];
  return (
    <div>
      <div className="mb-3 flex items-end justify-between">
        <div>
          <Eyebrow>Custom rules</Eyebrow>
          <h2 className="text-[20px] font-semibold tracking-tight">Workspace overrides</h2>
        </div>
        <Link to="/v2/gateway" className="font-mono text-[11px] text-fg-muted hover:text-fg">advanced →</Link>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {rules.map((r, i) => (
          <div key={r.id} className={`px-6 py-4 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="text-[14px] text-fg">{r.name}</div>
                <div className="mt-1.5 truncate font-mono text-[11px] text-fg-dim">{r.scope}</div>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className={`font-mono text-[10px] uppercase tracking-[0.14em] ${r.color === "red" ? "text-red" : r.color === "amber" ? "text-amber" : "text-green"}`}>{r.action}</span>
                <span className="mono-num text-[11px] text-fg-muted">{r.hits}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ThreatIntel() {
  const fams = [
    { name: "scrape-as-a-service · clusterX", first: "2d ago", iocs: 184, share: 64 },
    { name: "headless-chromium · evasion-set-A", first: "8h ago", iocs: 412, share: 24 },
    { name: "credential-stuffing · password-spray-2026q2", first: "1d ago", iocs: 84, share: 12 },
  ];
  return (
    <div>
      <div className="mb-3 flex items-end justify-between">
        <div>
          <Eyebrow>Threat intel</Eyebrow>
          <h2 className="text-[20px] font-semibold tracking-tight">Three active families</h2>
        </div>
        <Link to="/v2/threats" className="font-mono text-[11px] text-fg-muted hover:text-fg">open feed →</Link>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {fams.map((f, i) => (
          <div key={i} className={`px-6 py-4 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="text-[14px] text-fg">{f.name}</div>
                <div className="mt-1.5 font-mono text-[11px] text-fg-muted">
                  first <span className="text-fg">{f.first}</span> ·{" "}
                  IoCs <span className="mono-num text-fg">{f.iocs}</span>
                </div>
              </div>
              <span className="shrink-0 mono-num text-[14px] text-amber">{f.share}%</span>
            </div>
            <div className="mt-3 h-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-amber/70" style={{ width: `${f.share}%` }} />
            </div>
          </div>
        ))}
        <div className="border-t border-line px-6 py-3 font-mono text-[11px] text-fg-muted">
          auto-update every 5min · last sync <span className="text-fg">2m ago</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SDK MATRIX
   ========================================================================= */

function SdkSection() {
  const sdks = [
    { name: "@unkey/captcha-react", platform: "React", version: "v3.1.4", installs: "184k", icon: "Re" },
    { name: "@unkey/captcha-vue", platform: "Vue", version: "v3.1.4", installs: "44k", icon: "Vu" },
    { name: "@unkey/captcha-svelte", platform: "Svelte", version: "v3.1.2", installs: "12k", icon: "Sv" },
    { name: "@unkey/captcha-js", platform: "Vanilla JS", version: "v3.1.4", installs: "412k", icon: "JS" },
    { name: "UnkeyCaptcha-iOS", platform: "iOS", version: "v2.4.1", installs: "8.2k", icon: "iOS" },
    { name: "unkey-captcha-android", platform: "Android", version: "v2.4.1", installs: "12k", icon: "An" },
  ];
  return (
    <section className="mb-14">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <Eyebrow>Client SDKs</Eyebrow>
          <h2 className="text-[20px] font-semibold tracking-tight">Six client libraries · all current</h2>
        </div>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">changelog →</a>
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {sdks.map((s) => (
          <div key={s.name} className="bg-surface px-6 py-5 hover:bg-surface-2">
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-md border border-line bg-surface-2 font-mono text-[11px] font-semibold text-fg">{s.icon}</span>
              <div className="min-w-0">
                <div className="text-[14px] text-fg">{s.platform}</div>
                <div className="font-mono text-[11px] text-fg-dim">{s.version}</div>
              </div>
              <span className="ml-auto mono-num text-[13px] text-fg">{s.installs}<span className="ml-0.5 text-[11px] text-fg-dim">/wk</span></span>
            </div>
            <div className="mt-3 truncate font-mono text-[11px] text-fg-muted" title={s.name}>{s.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
