import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/captcha")({
  component: CaptchaPage,
});

function CaptchaPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <SitesTable />
      <ExpandedSite />
      <BotReasoning />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <ChallengeFeed />
        <PrivacyMode />
      </div>
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CustomRules />
        <ThreatIntel />
      </div>
      <SdkMatrix />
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
          <span className="text-fg">CAPTCHA</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">CAPTCHA</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="font-mono">
            Bot challenges across your sites
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-fg">12</span>
            <span className="text-fg-dim"> sites configured</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-fg">4.2M</span>
            <span className="text-fg-dim"> challenges/24h</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-red">0.4%</span>
            <span className="text-fg-dim"> blocked</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">📖 Docs</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New site</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Sites", v: "12", delta: "5 invisible · 4 managed · 3 non-int", spark: "M0,18 L20,17 L40,17 L60,17 L80,17" },
    { lbl: "Challenges · 24h", v: "4.2", unit: "M", delta: "↑ 6.4% vs prev", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Solved", v: "99.6", unit: "%", delta: "4.18M of 4.2M", color: "green" as const, spark: "M0,16 L20,15 L40,16 L60,15 L80,15" },
    { lbl: "Blocked", v: "16.8", unit: "k", delta: "0.4% bot-confirmed", color: "amber" as const, spark: "M0,18 L20,17 L40,15 L60,14 L80,13" },
    { lbl: "Auto-passed", v: "97", unit: "%", delta: "invisible · no UI shown", spark: "M0,16 L20,15 L40,15 L60,14 L80,13" },
    { lbl: "Avg solve", v: "1.4", unit: "s", delta: "p99 4.2s · interactive", spark: "M0,18 L20,17 L40,16 L60,16 L80,15" },
    { lbl: "PP tokens", v: "412", unit: "k", delta: "privacy-pass issued · 24h", color: "cyan" as const, spark: "M0,20 L20,17 L40,14 L60,11 L80,8" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : x.color === "cyan" ? "text-cyan" : "text-fg"}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-16" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "green" ? "var(--color-green)" : x.color === "cyan" ? "var(--color-cyan)" : "var(--color-fg-dim)"}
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

function SitesTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Sites</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 sites · 4 challenge modes · click row to configure</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
            {[["all", "12", true], ["invisible", "5"], ["managed", "4"], ["non-interactive", "2"], ["custom", "1"]].map(([l, n, a]) => (
              <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                {l}<span className="text-fg-dim">{n}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[200px_1fr_120px_220px_90px_72px_72px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span>
        <span>domain</span>
        <span>mode</span>
        <span>site-key</span>
        <span className="text-right">challenges</span>
        <span className="text-right">pass</span>
        <span className="text-right">last cfg</span>
        <span className="text-right">owner</span>
      </div>
      {SITES.map((s) => <SiteRow key={s.id} s={s} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>12 sites · sorted by challenges/24h</span>
        <span className="font-mono text-[11px] text-fg-dim">edge-evaluated · p99 8ms</span>
      </div>
    </section>
  );
}

function SiteRow({ s }: { s: Site }) {
  const passCls = s.passRate >= 99 ? "text-green" : s.passRate >= 95 ? "text-fg-muted" : "text-amber";
  const modeCls =
    s.mode === "Invisible" ? "text-cyan" :
    s.mode === "Managed" ? "text-amber" :
    s.mode === "Non-interactive" ? "text-fg-muted" :
    "text-purple";
  return (
    <div className={`grid grid-cols-[200px_1fr_120px_220px_90px_72px_72px_80px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${s.expanded ? "bg-cyan/[0.03]" : ""}`}>
      <span className="truncate font-mono text-[11px] text-fg">{s.id}</span>
      <span className="truncate font-mono text-[12px] text-fg">{s.domain}</span>
      <span className={`font-mono text-[11px] ${modeCls}`}>{s.mode}</span>
      <div className="flex items-center gap-1">
        <span className="truncate font-mono text-[11px] text-fg-muted">{s.siteKey.slice(0, 12)}•••••••</span>
        <button className="text-fg-dim hover:text-fg" title="Reveal">👁</button>
        <button className="text-fg-dim hover:text-fg" title="Copy">📋</button>
      </div>
      <span className="mono-num text-right text-[11px] text-fg">{s.challenges}</span>
      <span className={`mono-num text-right text-[11px] ${passCls}`}>{s.passRate}%</span>
      <span className="text-right font-mono text-[10px] text-fg-dim">{s.lastConfig}</span>
      <span className="flex items-center justify-end gap-1.5">
        <img src={`https://avatars.githubusercontent.com/u/${s.owner.gh}?s=32`} alt={s.owner.name} />
        <span className="truncate font-mono text-[10px] text-fg-muted">{s.owner.name}</span>
      </span>
    </div>
  );
}

/* =========================================================================
   EXPANDED SITE
   ========================================================================= */

function ExpandedSite() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
          <span className="font-mono text-[12px] font-medium">app.unkey.com</span>
          <span className="rounded border border-cyan/30 bg-cyan/[0.04] px-1.5 py-px font-mono text-[10px] text-cyan">invisible</span>
          <span className="font-mono text-[10px] text-fg-dim">site_zk4Kx7QvqRBeAsN</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Diff</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Test challenge</button>
          <button className="rounded border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Save</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_1.2fr]">
        <LivePreview />
        <Configuration />
      </div>

      <ChallengeType />

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_1.2fr]">
        <PreClearance />
        <PassRateBySignal />
      </div>

      <ThreatIndicators />

      <EmbedSnippet />
    </section>
  );
}

function LivePreview() {
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Live preview</h4>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[2px] font-mono text-[10px]">
          <span className="rounded bg-surface px-2 py-px text-fg">light</span>
          <span className="rounded px-2 py-px text-fg-muted">dark</span>
          <span className="rounded px-2 py-px text-fg-muted">auto</span>
        </div>
      </div>
      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">4 visual states · click to cycle</div>
      <div className="grid grid-cols-2 gap-2">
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
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">{label}</span>
      <div className={`flex items-center gap-3 rounded-md border ${border} ${bg} px-3 py-2.5 shadow-sm`}>
        {state === "idle" && (
          <span className={`flex size-5 items-center justify-center rounded border ${isLight ? "border-zinc-300" : "border-zinc-600"}`}>
            <span className={`size-2.5 rounded-sm ${isLight ? "bg-transparent" : "bg-transparent"}`} />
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
          <span className={`flex size-5 items-center justify-center rounded ${isLight ? "bg-emerald-500" : "bg-emerald-500"}`}>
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
          <div className={`text-[12px] font-medium ${text}`}>
            {state === "idle" && "I'm human"}
            {state === "verifying" && "Verifying…"}
            {state === "success" && "Success"}
            {state === "failure" && "Try again"}
          </div>
          <div className={`text-[10px] ${sub}`}>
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
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Configuration</h4>
      <div className="space-y-2 font-mono text-[11px]">
        <KVRow label="site-key" mono="0x4AAAAAAA_zk4Kx7Qv••••••••••••••" trail={<><button className="text-fg-dim hover:text-fg">👁</button><button className="text-fg-dim hover:text-fg">📋</button></>} />
        <KVRow label="secret-key" mono="0xSEC_••••••••••••••••••••••••••••" trail={<><button className="text-fg-dim hover:text-fg">👁</button><button className="text-fg-dim hover:text-fg">📋</button><span className="text-amber">rotate</span></>} />
        <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2">
          <div className="mb-1 text-[10px] uppercase tracking-wider text-fg-dim">allowed origins</div>
          <div className="flex flex-wrap gap-1">
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg">https://app.unkey.com</span>
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg">https://*.unkey.app</span>
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg">https://localhost:3000</span>
            <button className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg-muted hover:text-fg">+ origin</button>
          </div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2">
          <div className="mb-1 text-[10px] uppercase tracking-wider text-fg-dim">action labels</div>
          <div className="flex flex-wrap gap-1">
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg">login</span>
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg">signup</span>
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg">create-key</span>
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg">password-reset</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2">
            <div className="text-[10px] uppercase tracking-wider text-fg-dim">theme</div>
            <div className="mt-0.5 text-fg">auto · matches dashboard</div>
          </div>
          <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2">
            <div className="text-[10px] uppercase tracking-wider text-fg-dim">language</div>
            <div className="mt-0.5 text-fg">auto-detect · 28 supported</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KVRow({ label, mono, trail }: { label: string; mono: string; trail?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
      <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-muted">{label}</span>
      <span className="flex-1 truncate text-fg">{mono}</span>
      <span className="flex items-center gap-1.5 text-fg-dim">{trail}</span>
    </div>
  );
}

function ChallengeType() {
  const types = [
    { name: "Managed", desc: "CF picks the right challenge based on signal — interactive when uncertain.", active: false, color: "amber" as const },
    { name: "Non-interactive", desc: "Runs in the background — no UI shown unless verification fails.", active: false },
    { name: "Invisible", desc: "Pure JS — no UI ever shown. Token issued silently when device is human-like.", active: true, color: "cyan" as const },
    { name: "Mobile-friendly", desc: "Touch-optimized · large hit-targets · gestural verification.", active: false },
  ];
  return (
    <div className="border-t border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Challenge type</h4>
          <div className="font-mono text-[10px] text-fg-dim">applies workspace-wide unless overridden by action label</div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-4">
        {types.map((t) => (
          <button
            key={t.name}
            className={`flex flex-col gap-1.5 rounded-md border px-3 py-2.5 text-left ${t.active ? "border-cyan/30 bg-cyan/[0.04]" : "border-line bg-surface-2/40 hover:bg-surface-2"}`}
          >
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${t.active ? "bg-cyan ring-3 ring-cyan/15" : "bg-fg-dim"}`} />
              <span className={`text-[12px] font-medium ${t.active ? "text-cyan" : "text-fg"}`}>{t.name}</span>
              {t.active && <span className="ml-auto rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">selected</span>}
            </div>
            <div className="text-[11px] leading-relaxed text-fg-muted">{t.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function PreClearance() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Pre-clearance</h4>
      <div className="space-y-2">
        <div className="rounded border border-line bg-surface-2/40 px-3 py-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">cookie</div>
          <div className="mt-0.5 flex items-center justify-between font-mono text-[11px]">
            <span className="text-fg">cf_clearance</span>
            <span className="text-fg-muted">httpOnly · secure · SameSite=lax</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded border border-line bg-surface-2/40 px-3 py-2 font-mono text-[11px]">
            <div className="text-[10px] uppercase tracking-wider text-fg-dim">TTL</div>
            <div className="mt-0.5 text-fg">30 min</div>
          </div>
          <div className="rounded border border-line bg-surface-2/40 px-3 py-2 font-mono text-[11px]">
            <div className="text-[10px] uppercase tracking-wider text-fg-dim">scope</div>
            <div className="mt-0.5 text-fg">.unkey.com · all subdomains</div>
          </div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-3 py-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">re-verify on</div>
          <div className="mt-1 flex flex-wrap gap-1 font-mono text-[11px]">
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg">action=signup</span>
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg">action=password-reset</span>
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg-muted">+2 more</span>
          </div>
        </div>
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
    <div className="bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Pass rate by signal</h4>
        <span className="font-mono text-[10px] text-fg-muted">last 1h · classification</span>
      </div>
      <div className="space-y-2">
        {cats.map((c) => (
          <div key={c.label}>
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-fg-muted">{c.label}</span>
              <span className={`mono-num ${c.color === "green" ? "text-green" : c.color === "amber" ? "text-amber" : c.color === "red" ? "text-red" : c.color === "cyan" ? "text-cyan" : "text-fg"}`}>{c.pct}%</span>
            </div>
            <div className="mt-0.5 h-1.5 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${c.color === "green" ? "bg-green" : c.color === "amber" ? "bg-amber" : c.color === "red" ? "bg-red" : c.color === "cyan" ? "bg-cyan" : "bg-fg-muted"}`}
                style={{ width: `${Math.min(c.pct * 4, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
        signals computed from <span className="text-fg">14 features</span> · TLS fingerprint · header order · canvas hash · WebGL · timing · mouse-entropy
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
    { code: "US", pct: 38.4, flag: "🇺🇸" },
    { code: "DE", pct: 14.2, flag: "🇩🇪" },
    { code: "GB", pct: 8.4, flag: "🇬🇧" },
    { code: "FR", pct: 6.2, flag: "🇫🇷" },
    { code: "BR", pct: 5.4, flag: "🇧🇷" },
    { code: "IN", pct: 4.8, flag: "🇮🇳" },
    { code: "CN", pct: 3.2, flag: "🇨🇳", threat: true },
    { code: "RU", pct: 2.4, flag: "🇷🇺", threat: true },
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
    <div className="border-t border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Threat indicators</h4>
          <div className="font-mono text-[10px] text-fg-dim">ASN · country · device fingerprint clusters · 1h window</div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <div className="rounded border border-line bg-surface-2/40 px-3 py-3">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">top ASNs</div>
          <div className="space-y-1.5">
            {asns.map((a) => (
              <div key={a.name} className="flex items-center gap-2 font-mono text-[11px]">
                <span className={`truncate ${a.threat ? "text-amber" : "text-fg"}`}>{a.name}</span>
                <span className="ml-auto mono-num text-fg-muted">{a.pct}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-3 py-3">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">top countries</div>
          <div className="space-y-1.5">
            {countries.map((c) => (
              <div key={c.code} className="flex items-center gap-2 font-mono text-[11px]">
                <span className="text-base leading-none">{c.flag}</span>
                <span className={c.threat ? "text-amber" : "text-fg"}>{c.code}</span>
                <span className="ml-auto mono-num text-fg-muted">{c.pct}%</span>
                <span className="h-1 w-12 overflow-hidden rounded bg-surface">
                  <span className={`block h-full ${c.threat ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${Math.min(c.pct * 2.5, 100)}%` }} />
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-3 py-3">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">device fingerprint clusters</div>
          <div className="space-y-1.5">
            {clusters.map((c) => (
              <div key={c.name} className="font-mono text-[11px]">
                <div className="flex items-center justify-between gap-2">
                  <span className={`truncate ${c.label === "bot" ? "text-amber" : "text-fg"}`}>{c.name}</span>
                  <span className="mono-num text-fg-muted">{c.pct}%</span>
                </div>
                <div className="mt-0.5 flex items-center gap-2">
                  <span className={`rounded border px-1 py-px text-[9px] uppercase tracking-wider ${c.label === "bot" ? "border-amber/30 bg-amber/[0.06] text-amber" : "border-green/30 bg-green/[0.05] text-green"}`}>{c.label}</span>
                  <span className="h-1 flex-1 overflow-hidden rounded bg-surface">
                    <span className={`block h-full ${c.label === "bot" ? "bg-amber" : "bg-green"}`} style={{ width: `${Math.min(c.pct, 100)}%` }} />
                  </span>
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
    <div className="border-t border-line bg-surface-2/30 px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Embed snippet</h4>
          <div className="font-mono text-[10px] text-fg-dim">copy · paste into your form · 4 framework variants</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px] font-mono text-[10px]">
          <span className="rounded bg-surface-2 px-2 py-px text-fg">react</span>
          <span className="rounded px-2 py-px text-fg-muted">vanilla</span>
          <span className="rounded px-2 py-px text-fg-muted">iframe</span>
          <span className="rounded px-2 py-px text-fg-muted">script</span>
        </div>
      </div>
      <pre className="overflow-x-auto rounded-md border border-line bg-surface px-3 py-3 font-mono text-[11px] leading-relaxed">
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
      <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-fg-dim">
        <span>14 lines · ESM only · zero deps · 4.2 KB gzipped</span>
        <span><span className="text-fg-muted">npm install</span> @unkey/captcha-react</span>
      </div>
    </div>
  );
}

/* =========================================================================
   BOT REASONING EXPLAINER
   ========================================================================= */

function BotReasoning() {
  const bullets = [
    { ts: "10:42:18.412", msg: "User-agent rare across population (0.04%)", weight: "+0.18", tone: "amber" as const },
    { ts: "10:42:18.412", msg: "Browser canvas fingerprint matches known scraper bucket #cb-44", weight: "+0.24", tone: "amber" as const },
    { ts: "10:42:18.413", msg: "Time-on-page 0.3s · below human floor (1.2s)", weight: "+0.12", tone: "amber" as const },
    { ts: "10:42:18.413", msg: "Mouse movement entropy low (H=1.4) · expected H>2.8 for humans", weight: "+0.16", tone: "amber" as const },
    { ts: "10:42:18.414", msg: "TLS JA4 fingerprint matches puppeteer-default baseline", weight: "+0.14", tone: "red" as const },
    { ts: "10:42:18.415", msg: "Behavioral score: 0.84 / 1.0 → CHALLENGE issued", weight: "→ challenge", tone: "amber" as const },
    { ts: "10:42:21.118", msg: "Solve attempt succeeded · proof-of-work + 1 interactive token", weight: "✓ solved 2.7s", tone: "green" as const },
    { ts: "10:42:21.119", msg: "Issued cookie clearance · valid 30min · scope=.unkey.com", weight: "→ CLEARED", tone: "green" as const },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-amber ring-3 ring-amber/15" />
          <h3 className="text-[13px] font-medium">Bot reasoning · why a recent challenge was issued</h3>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">decision_4mKfJa6Bvq</span>
        </div>
        <Link to="/app/audit" className="font-mono text-[10px] text-fg-muted hover:text-fg">audit log →</Link>
      </div>
      <div className="px-5 py-4">
        <div className="mb-3 flex flex-wrap gap-2 font-mono text-[10px]">
          <span className="rounded border border-line bg-surface-2 px-2 py-1 text-fg-muted">site <span className="text-fg">app.unkey.com</span></span>
          <span className="rounded border border-line bg-surface-2 px-2 py-1 text-fg-muted">action <span className="text-fg">signup</span></span>
          <span className="rounded border border-line bg-surface-2 px-2 py-1 text-fg-muted">ip <span className="text-fg">147.182.231.4</span></span>
          <span className="rounded border border-line bg-surface-2 px-2 py-1 text-fg-muted">geo <span className="text-fg">🇺🇸 iad1</span></span>
          <span className="rounded border border-line bg-surface-2 px-2 py-1 text-fg-muted">ua-hash <span className="text-fg">ua_4mKfJa</span></span>
          <span className="rounded border border-amber/30 bg-amber/[0.04] px-2 py-1 text-amber">final · CHALLENGED → CLEARED</span>
        </div>
        <div className="space-y-1">
          {bullets.map((b, i) => {
            const cls = b.tone === "red" ? "border-red/30 bg-red/[0.04]" : b.tone === "amber" ? "border-amber/30 bg-amber/[0.03]" : "border-green/30 bg-green/[0.04]";
            const tx = b.tone === "red" ? "text-red" : b.tone === "amber" ? "text-amber" : "text-green";
            return (
              <div key={i} className={`grid grid-cols-[120px_1fr_120px] items-center gap-3 rounded border px-3 py-2 font-mono text-[11px] ${cls}`}>
                <span className="text-fg-dim mono-num">{b.ts}</span>
                <span className="text-fg">
                  <span className="mr-2 text-fg-dim">#{i + 1}</span>
                  {b.msg}
                </span>
                <span className={`text-right ${tx}`}>{b.weight}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-line pt-3 font-mono text-[10px] text-fg-muted">
          <span>final score <span className="mono-num text-amber">0.84</span> / 1.0 · threshold <span className="mono-num text-fg">0.6</span></span>
          <span>recipe: <span className="text-fg-dim">workspace · invisible · default-actions</span></span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CHALLENGE FEED
   ========================================================================= */

const FEED = [
  { ts: "10:42:18.421", ip: "73.42.18.221", flag: "🇺🇸", site: "app.unkey.com", score: 0.04, decision: "PASS", action: "PASS", lat: "12ms", country: "US" },
  { ts: "10:42:18.398", ip: "147.182.231.4", flag: "🇺🇸", site: "app.unkey.com", score: 0.84, decision: "CHALLENGE", action: "CHALLENGE", lat: "18ms", country: "US" },
  { ts: "10:42:18.371", ip: "82.18.114.9", flag: "🇬🇧", site: "signup.unkey.com", score: 0.12, decision: "PASS", action: "PASS", lat: "11ms", country: "GB" },
  { ts: "10:42:18.344", ip: "203.0.113.42", flag: "🇩🇪", site: "auth.unkey.com", score: 0.96, decision: "BLOCK", action: "BLOCK", lat: "14ms", country: "DE" },
  { ts: "10:42:18.321", ip: "13.107.42.14", flag: "🇺🇸", site: "docs.unkey.com", score: 0.18, decision: "PASS", action: "PASS", lat: "9ms", country: "US" },
  { ts: "10:42:18.298", ip: "84.21.18.99", flag: "🇬🇧", site: "support.unkey.com", score: 0.62, decision: "CHALLENGE", action: "CHALLENGE", lat: "21ms", country: "GB" },
  { ts: "10:42:18.271", ip: "104.28.42.91", flag: "🇸🇬", site: "app.unkey.com", score: 0.08, decision: "PASS", action: "PASS", lat: "13ms", country: "SG" },
  { ts: "10:42:18.244", ip: "172.105.88.12", flag: "🇯🇵", site: "api.unkey.com", score: 0.92, decision: "BLOCK", action: "BLOCK", lat: "16ms", country: "JP" },
  { ts: "10:42:18.218", ip: "62.149.18.4", flag: "🇮🇹", site: "app.unkey.com", score: 0.22, decision: "PASS", action: "PASS", lat: "14ms", country: "IT" },
  { ts: "10:42:18.198", ip: "194.32.99.41", flag: "🇷🇺", site: "signup.unkey.com", score: 0.94, decision: "BLOCK", action: "BLOCK", lat: "18ms", country: "RU" },
  { ts: "10:42:18.171", ip: "189.4.18.221", flag: "🇧🇷", site: "marketing.unkey.com", score: 0.32, decision: "PASS", action: "PASS", lat: "12ms", country: "BR" },
  { ts: "10:42:18.144", ip: "117.220.18.42", flag: "🇮🇳", site: "app.unkey.com", score: 0.14, decision: "PASS", action: "PASS", lat: "11ms", country: "IN" },
];

function ChallengeFeed() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="text-[13px] font-medium">Live challenge feed</span>
        <span className="font-mono text-[11px] text-fg-muted">workspace · 4.2M/24h</span>
        <Link to="/app/logs" className="ml-auto font-mono text-[10px] text-fg-muted hover:text-fg">tail logs →</Link>
      </div>
      <div className="grid grid-cols-[110px_140px_50px_1fr_60px_90px_60px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>ip</span>
        <span>geo</span>
        <span>site</span>
        <span className="text-right">score</span>
        <span className="text-right">decision</span>
        <span className="text-right">lat</span>
      </div>
      <div className="max-h-[440px] overflow-y-auto">
        {FEED.map((r, i) => {
          const tone = r.decision === "PASS" ? "text-green" : r.decision === "CHALLENGE" ? "text-amber" : "text-red";
          const dot = r.decision === "PASS" ? "bg-green" : r.decision === "CHALLENGE" ? "bg-amber" : "bg-red";
          const scoreCls = r.score < 0.4 ? "text-fg-muted" : r.score < 0.7 ? "text-amber" : "text-red";
          return (
            <div key={i} className={`grid grid-cols-[110px_140px_50px_1fr_60px_90px_60px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2 ${i === 0 ? "bg-green/[0.02]" : ""}`}>
              <span className="text-fg-dim mono-num">{r.ts}</span>
              <span className="truncate text-fg mono-num">{r.ip}</span>
              <span className="text-fg-dim">{r.flag}</span>
              <span className="truncate text-fg-muted">{r.site}</span>
              <span className={`mono-num text-right ${scoreCls}`}>{r.score.toFixed(2)}</span>
              <span className={`inline-flex items-center justify-end gap-1.5 text-[10px] ${tone}`}>
                <span className={`size-1 rounded-full ${dot}`} />
                {r.decision}
              </span>
              <span className="text-right text-fg-dim">{r.lat}</span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing 12 of <strong className="text-fg mono-num">4,184,212</strong> · last 24h</span>
        <span className="font-mono text-fg-dim">tail follow ON · ⏸ pause</span>
      </div>
    </div>
  );
}

/* =========================================================================
   PRIVACY MODE
   ========================================================================= */

function PrivacyMode() {
  // 24 buckets · privacy-pass tokens issued
  const tokens = [12, 14, 18, 22, 28, 36, 44, 52, 64, 78, 92, 108, 124, 138, 154, 168, 184, 196, 208, 218, 226, 234, 240, 244];
  const w = 320, h = 100, max = 260;
  const path = `M${tokens.map((v, i) => `${(i / (tokens.length - 1)) * w},${h - (v / max) * h * 0.92 - 4}`).join(" L")}`;
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Privacy mode</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">stateless tokens · no user-tracking · no PII at rest</div>
        </div>
        <span className="rounded-full border border-cyan/30 bg-cyan/[0.04] px-2 py-px font-mono text-[10px] text-cyan">privacy-pass · ON</span>
      </div>
      <div className="px-5 py-4">
        <div className="rounded border border-cyan/30 bg-cyan/[0.03] px-4 py-3 text-[12px] leading-relaxed text-fg">
          We don't store user data — only stateless privacy-pass tokens that prove humanness without linking back.
          Tokens are <span className="font-mono text-cyan">blind-signed</span>, <span className="font-mono text-cyan">single-use</span>,
          and expire in <span className="font-mono text-cyan">5 minutes</span>.
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">privacy-pass tokens · 24h</span>
            <span className="mono-num text-[12px] text-cyan">412k</span>
          </div>
          <svg className="h-[100px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
            {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
            <path d={path} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" />
            <path d={`${path} L${w},${h} L0,${h} Z`} fill="var(--color-cyan)" opacity="0.08" />
          </svg>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px]">
          <div className="rounded border border-line bg-surface-2 px-2.5 py-2">
            <div className="text-fg-dim">issued</div>
            <div className="mono-num mt-0.5 text-cyan">412,184</div>
          </div>
          <div className="rounded border border-line bg-surface-2 px-2.5 py-2">
            <div className="text-fg-dim">redeemed</div>
            <div className="mono-num mt-0.5 text-fg">408,221 (99.0%)</div>
          </div>
          <div className="rounded border border-line bg-surface-2 px-2.5 py-2">
            <div className="text-fg-dim">double-spend rejected</div>
            <div className="mono-num mt-0.5 text-amber">412</div>
          </div>
          <div className="rounded border border-line bg-surface-2 px-2.5 py-2">
            <div className="text-fg-dim">expired</div>
            <div className="mono-num mt-0.5 text-fg-muted">3,551</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   CUSTOM RULES
   ========================================================================= */

function CustomRules() {
  const rules = [
    { id: "rule_4mKfJa", name: "Block ASN 14061 (DigitalOcean) on /signup", scope: "ip.asn = 'AS14061' AND path = '/signup'", action: "block", hits: "412/h", color: "red" as const },
    { id: "rule_2pLwSm", name: "Always challenge sanctioned countries", scope: "geo.country IN ['XX', 'YY']", action: "challenge", hits: "84/h", color: "amber" as const },
    { id: "rule_5xVnPl", name: "Pass for known-good API consumers", scope: "identity_id IN trusted_set", action: "allow", hits: "12,418/h", color: "green" as const },
    { id: "rule_8tBxKn", name: "Challenge headless-Chrome fingerprints", scope: "fp.cluster MATCH /headless-chromium/", action: "challenge", hits: "1.8k/h", color: "amber" as const },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Custom rules</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">workspace · evaluated before signal scoring</div>
        </div>
        <Link to="/app/gateway" className="font-mono text-[10px] text-fg-muted hover:text-fg">advanced rules →</Link>
      </div>
      {rules.map((r) => (
        <div key={r.id} className="border-t border-line px-4 py-2.5 hover:bg-surface-2">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className={`size-1 rounded-full ${r.color === "red" ? "bg-red" : r.color === "amber" ? "bg-amber" : "bg-green"}`} />
              <span className="truncate text-[12px] text-fg">{r.name}</span>
            </div>
            <span className={`shrink-0 font-mono text-[10px] uppercase tracking-wider ${r.color === "red" ? "text-red" : r.color === "amber" ? "text-amber" : "text-green"}`}>{r.action}</span>
          </div>
          <div className="mt-1 flex items-center justify-between gap-2 font-mono text-[10px]">
            <span className="truncate text-fg-dim">{r.scope}</span>
            <span className="shrink-0 text-fg-muted">{r.hits}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   THREAT INTEL
   ========================================================================= */

function ThreatIntel() {
  const fams = [
    { name: "scrape-as-a-service · clusterX", first: "2d ago", iocs: 184, share: 64 },
    { name: "headless-chromium · evasion-set-A", first: "8h ago", iocs: 412, share: 24 },
    { name: "credential-stuffing · password-spray-2026q2", first: "1d ago", iocs: 84, share: 12 },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Threat intel · subscribed</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">/app/threats feed · 3 active bot families</div>
        </div>
        <Link to="/app/threats" className="font-mono text-[10px] text-fg-muted hover:text-fg">open feed →</Link>
      </div>
      {fams.map((f, i) => (
        <div key={i} className="border-t border-line px-4 py-3 hover:bg-surface-2">
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-fg">{f.name}</span>
            <span className="rounded border border-amber/30 bg-amber/[0.04] px-1.5 py-px font-mono text-[10px] text-amber">tracked</span>
          </div>
          <div className="mt-1.5 flex items-center gap-2 font-mono text-[10px]">
            <span className="text-fg-dim">first seen</span>
            <span className="text-fg">{f.first}</span>
            <span className="text-fg-dim">·</span>
            <span className="text-fg-dim">IoCs</span>
            <span className="mono-num text-fg">{f.iocs}</span>
            <span className="text-fg-dim">·</span>
            <span className="text-fg-dim">share of bot traffic</span>
            <span className="mono-num text-amber">{f.share}%</span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-amber/70" style={{ width: `${f.share}%` }} />
          </div>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] text-fg-muted">
        bindings auto-update every 5min · last sync <span className="text-fg">2m ago</span>
      </div>
    </div>
  );
}

/* =========================================================================
   SDK MATRIX
   ========================================================================= */

function SdkMatrix() {
  const sdks = [
    { name: "@unkey/captcha-react", platform: "React", version: "v3.1.4", installs: "184k", icon: "⚛" },
    { name: "@unkey/captcha-vue", platform: "Vue", version: "v3.1.4", installs: "44k", icon: "▽" },
    { name: "@unkey/captcha-svelte", platform: "Svelte", version: "v3.1.2", installs: "12k", icon: "Sv" },
    { name: "@unkey/captcha-js", platform: "Vanilla JS", version: "v3.1.4", installs: "412k", icon: "JS" },
    { name: "UnkeyCaptcha-iOS", platform: "iOS", version: "v2.4.1", installs: "8.2k", icon: "iOS" },
    { name: "unkey-captcha-android", platform: "Android", version: "v2.4.1", installs: "12k", icon: "AND" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">SDK matrix</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 client libraries · all current · MIT</div>
        </div>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">changelog →</a>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-6">
        {sdks.map((s) => (
          <div key={s.name} className="bg-surface px-4 py-3 hover:bg-surface-2">
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-md border border-line bg-surface-2 font-mono text-[10px] font-semibold text-fg">{s.icon}</span>
              <div className="min-w-0">
                <div className="font-mono text-[11px] text-fg">{s.platform}</div>
                <div className="font-mono text-[9px] text-fg-dim">{s.version}</div>
              </div>
            </div>
            <div className="mt-2 truncate font-mono text-[10px] text-fg-muted" title={s.name}>{s.name}</div>
            <div className="mt-1.5 flex items-baseline justify-between font-mono text-[10px]">
              <span className="text-fg-dim">npm/dl</span>
              <span className="mono-num text-fg">{s.installs}<span className="ml-px text-fg-dim">/wk</span></span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
