import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/mobile")({
  component: MobilePage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function MobilePage() {
  return (
    <>
      <Header />
      <Hero />
      <PhoneSection />
      <DownloadStrip />
      <WatchAndPush />
      <StatsAndChangelog />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Mobile companion</h1>
        <p className="mt-1.5 max-w-prose text-sm text-fg-muted">
          Unkey on the go — get paged, ack incidents, monitor deploys, reveal keys with biometric auth.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <StoreBadge label="App Store" sub="Download for iOS" />
        <StoreBadge label="Google Play" sub="Get it on Android" />
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg-muted">
          Send install link
        </button>
      </div>
    </section>
  );
}

function StoreBadge({ label, sub }: { label: string; sub: string }) {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-fg-muted hover:bg-surface-2 hover:text-fg"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-fg">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
      </svg>
      <div className="leading-tight">
        <div className="font-mono text-[9px] uppercase tracking-widest text-fg-dim">{sub}</div>
        <div className="text-[12px] font-medium text-fg">{label}</div>
      </div>
    </a>
  );
}

/* =========================================================================
   HERO — features list + phone (left/right intro)
   ========================================================================= */

function Hero() {
  const features: Array<{ icon: string; title: string; desc: string }> = [
    { icon: "bell", title: "Push notifications", desc: "Alerts and pages with severity-aware delivery." },
    { icon: "ack", title: "Acknowledge from lockscreen", desc: "Ack, snooze, or escalate without unlocking." },
    { icon: "lock", title: "Biometric key reveal", desc: "FaceID/TouchID-protected reveal of API keys." },
    { icon: "status", title: "Live service status", desc: "Health of every service and incident in your pocket." },
    { icon: "switch", title: "Workspace switcher", desc: "Hop between workspaces with one tap." },
    { icon: "slack", title: "Slack integration", desc: "Reply to threads from the alert without leaving." },
    { icon: "watch", title: "Apple Watch app", desc: "Companion for on-call rotations." },
    { icon: "widget", title: "Native widgets", desc: "Home-screen widgets for iOS and Android." },
  ];
  return (
    <section className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/[0.06] px-2.5 py-1">
          <span className="size-1.5 rounded-full bg-cyan" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">v3.4 just shipped</span>
        </div>
        <h2 className="text-[22px] font-semibold leading-tight tracking-tight text-fg">
          Be on call without being at your desk.
        </h2>
        <p className="mt-2 max-w-prose text-[13px] text-fg-muted">
          The Unkey mobile app keeps you in the loop wherever you are — alert by alert, incident by incident,
          customer by customer. Built for engineers who carry their workspace in their pocket.
        </p>
        <ul className="mt-5 space-y-3.5">
          {features.map((f) => (
            <li key={f.title} className="flex items-start gap-3">
              <span className="mt-px grid size-7 place-items-center rounded-md border border-line-strong bg-surface text-fg-muted">
                <FeatIcon kind={f.icon} />
              </span>
              <div>
                <div className="text-[13px] font-medium text-fg">{f.title}</div>
                <div className="text-[11.5px] text-fg-muted">{f.desc}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-7">
        <HeroPhoneCard />
      </div>
    </section>
  );
}

function HeroPhoneCard() {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-cyan/[0.04] via-surface to-surface px-6 py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(34,211,238,0.08),transparent_60%)]" />
      <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-cyan/[0.04] blur-3xl" />
      <div className="relative flex flex-col items-center">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-fg-dim">
          chronark workspace · mobile preview
        </div>
        <Phone screen="home" focused />
      </div>
    </div>
  );
}

function FeatIcon({ kind }: { kind: string }) {
  const c = { width: "12", height: "12", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  switch (kind) {
    case "bell":
      return <svg {...c}><path d="M8 1a3 3 0 0 0-3 3v2.36c0 .57-.27 1.1-.74 1.43L3 9v1h10V9l-1.26-1.21A1.75 1.75 0 0 1 11 6.36V4a3 3 0 0 0-3-3Zm-1 11a1 1 0 0 0 2 0Z" /></svg>;
    case "ack":
      return <svg {...c}><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 1 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" /></svg>;
    case "lock":
      return <svg {...c}><path d="M4 4a4 4 0 0 1 8 0v2h.5A1.5 1.5 0 0 1 14 7.5v6A1.5 1.5 0 0 1 12.5 15h-9A1.5 1.5 0 0 1 2 13.5v-6A1.5 1.5 0 0 1 3.5 6H4Zm1.5 2h5V4a2.5 2.5 0 0 0-5 0Z" /></svg>;
    case "status":
      return <svg {...c}><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 2a5 5 0 1 1 0 10A5 5 0 0 1 8 3Zm.75 2a.75.75 0 0 0-1.5 0v3.25H4a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 .75-.75Z" /></svg>;
    case "switch":
      return <svg {...c}><path d="M3 4h6V2L13 5 9 8V6H3V4Zm10 8H7v2L3 11l4-3v2h6v2Z" /></svg>;
    case "slack":
      return <svg {...c}><path d="M5 3a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM3.5 5h2.5V8H3.5A1.5 1.5 0 0 1 3.5 5ZM8 13.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM5 11.5a1.5 1.5 0 0 1 1.5-1.5h2.5v2.5H6.5A1.5 1.5 0 0 1 5 11.5ZM10.5 13a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM12 11.5h-2.5V8.5a1.5 1.5 0 0 1 3 0Z" /></svg>;
    case "watch":
      return <svg {...c}><path d="M5 1h6l-.5 2H5.5L5 1Zm6 14H5l-.5-2h7L11 15Zm2-7a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-4-3a.75.75 0 0 0-1.5 0v3.25h-2a.75.75 0 0 0 0 1.5h2.75A.75.75 0 0 0 9 9V5Z" /></svg>;
    case "widget":
      return <svg {...c}><path d="M2 2h5v5H2V2Zm7 0h5v5H9V2ZM2 9h5v5H2V9Zm7 0h5v5H9V9Z" /></svg>;
    default:
      return <svg {...c}><circle cx="8" cy="8" r="3" /></svg>;
  }
}

/* =========================================================================
   PHONE SECTION — picker + active phone + thumbnails
   ========================================================================= */

type Screen =
  | "home"
  | "alerts"
  | "incident"
  | "keys"
  | "oncall"
  | "activity"
  | "switcher"
  | "lock";

const SCREENS: Array<{ id: Screen; label: string; sub: string }> = [
  { id: "home", label: "Home", sub: "Workspace overview" },
  { id: "alerts", label: "Alerts", sub: "3 firing" },
  { id: "incident", label: "Incident", sub: "ap-south-1 5xx" },
  { id: "keys", label: "Keys", sub: "Biometric reveal" },
  { id: "oncall", label: "On-call", sub: "Schedule + handoff" },
  { id: "activity", label: "Activity", sub: "Compressed pulse" },
  { id: "switcher", label: "Switch", sub: "4 workspaces" },
  { id: "lock", label: "Lock-screen", sub: "Push preview" },
];

function PhoneSection() {
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[14px] font-semibold text-fg">Interactive preview</h3>
            <p className="mt-1 text-[12px] text-fg-muted">
              Tap a screen to focus it. The active screen is the centerpiece; thumbnails below show the other 7.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SCREENS.map((s, i) => (
              <button
                key={s.id}
                className={`rounded-full px-3 py-1 text-[11px] transition-colors ${
                  i === 0
                    ? "bg-fg font-medium text-canvas"
                    : "border border-line-strong bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[420px_1fr]">
        {/* Active phone column */}
        <div className="bg-surface px-6 py-8">
          <div className="mx-auto w-[280px]">
            <Phone screen="home" focused />
          </div>
          <div className="mt-5 text-center">
            <div className="font-mono text-[10px] uppercase tracking-widest text-cyan">Active screen</div>
            <div className="mt-1 text-[13px] font-medium text-fg">Home — Workspace overview</div>
            <div className="mt-1 text-[11px] text-fg-muted">
              The default screen — at-a-glance status, quick actions, and recent activity.
            </div>
          </div>
        </div>

        {/* Thumbnails column */}
        <div className="bg-surface px-5 py-6">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            Other screens
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {SCREENS.slice(1).map((s) => (
              <Thumbnail key={s.id} id={s.id} label={s.label} sub={s.sub} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Thumbnail({ id, label, sub }: { id: Screen; label: string; sub: string }) {
  return (
    <button className="group flex flex-col items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 py-4 hover:border-line-strong hover:bg-surface">
      <div className="w-[120px]">
        <Phone screen={id} small />
      </div>
      <div className="text-center">
        <div className="text-[11.5px] font-medium text-fg group-hover:text-cyan">{label}</div>
        <div className="font-mono text-[9.5px] text-fg-dim">{sub}</div>
      </div>
    </button>
  );
}

/* =========================================================================
   PHONE FRAME
   ========================================================================= */

function Phone({
  screen,
  focused,
  small,
}: {
  screen: Screen;
  focused?: boolean;
  small?: boolean;
}) {
  const w = small ? 120 : 280;
  const h = small ? 240 : 568;
  return (
    <div className={`mx-auto ${focused ? "drop-shadow-[0_30px_50px_rgba(0,0,0,0.7)]" : ""}`}>
      {focused && (
        <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[60px] bg-cyan/[0.05] blur-2xl" />
      )}
      <div
        className={`relative mx-auto rounded-[${small ? "26" : "44"}px] border ${
          focused ? "border-cyan/40" : "border-line-strong"
        } p-[3px]`}
        style={{ width: w + 6, borderRadius: small ? 26 : 44 }}
      >
        <div
          className="relative overflow-hidden border border-zinc-800 bg-black"
          style={{ width: w, height: h, borderRadius: small ? 22 : 38 }}
        >
          {/* side buttons */}
          {!small && (
            <>
              <span className="absolute -left-[5px] top-[88px] h-[26px] w-[3px] rounded-r bg-zinc-800" />
              <span className="absolute -left-[5px] top-[128px] h-[44px] w-[3px] rounded-r bg-zinc-800" />
              <span className="absolute -left-[5px] top-[180px] h-[44px] w-[3px] rounded-r bg-zinc-800" />
              <span className="absolute -right-[5px] top-[140px] h-[68px] w-[3px] rounded-l bg-zinc-800" />
            </>
          )}
          <ScreenContent screen={screen} small={small} />
        </div>
      </div>
    </div>
  );
}

function StatusBar({ small }: { small?: boolean }) {
  if (small) {
    return (
      <div className="flex items-center justify-between bg-black px-3 py-1 font-mono text-[7px] text-white">
        <span>14:02</span>
        <span className="text-zinc-400">●●●●</span>
      </div>
    );
  }
  return (
    <div className="relative flex items-center justify-between bg-black px-6 pt-3 pb-2 font-mono text-[11px] text-white">
      <span className="font-semibold tracking-tight">14:02</span>
      {/* dynamic island */}
      <div className="absolute left-1/2 top-2 h-[22px] w-[88px] -translate-x-1/2 rounded-full bg-black ring-1 ring-zinc-900" />
      <div className="flex items-center gap-1">
        {/* signal */}
        <svg width="14" height="9" viewBox="0 0 14 9" fill="white">
          <rect x="0" y="6" width="2" height="3" rx="0.5" />
          <rect x="3.5" y="4" width="2" height="5" rx="0.5" />
          <rect x="7" y="2" width="2" height="7" rx="0.5" />
          <rect x="10.5" y="0" width="2" height="9" rx="0.5" opacity="0.4" />
        </svg>
        {/* wifi */}
        <svg width="13" height="10" viewBox="0 0 13 10" fill="white">
          <path d="M6.5 0a10.36 10.36 0 0 1 6.5 2.27l-1.13 1.4a8.59 8.59 0 0 0-10.74 0L0 2.28A10.36 10.36 0 0 1 6.5 0Zm0 3.45a6.92 6.92 0 0 1 4.34 1.51l-1.13 1.4a5.18 5.18 0 0 0-6.42 0l-1.13-1.4A6.92 6.92 0 0 1 6.5 3.45Zm0 3.45a3.45 3.45 0 0 1 2.16.75L6.5 10 4.34 7.65A3.45 3.45 0 0 1 6.5 6.9Z" />
        </svg>
        {/* battery */}
        <div className="ml-0.5 inline-flex items-center">
          <div className="h-[10px] w-[22px] rounded-[3px] border border-white/70 p-px">
            <div className="h-full w-[80%] rounded-[1px] bg-white" />
          </div>
          <span className="-mr-px h-[5px] w-[1.5px] rounded-r bg-white/70" />
        </div>
      </div>
    </div>
  );
}

function ScreenContent({ screen, small }: { screen: Screen; small?: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-black">
      {screen !== "lock" && <StatusBar small={small} />}
      <div className="flex-1 overflow-hidden bg-zinc-950">
        {screen === "home" && <HomeScreen small={small} />}
        {screen === "alerts" && <AlertsScreen small={small} />}
        {screen === "incident" && <IncidentScreen small={small} />}
        {screen === "keys" && <KeysScreen small={small} />}
        {screen === "oncall" && <OncallScreen small={small} />}
        {screen === "activity" && <ActivityScreen small={small} />}
        {screen === "switcher" && <SwitcherScreen small={small} />}
        {screen === "lock" && <LockScreen small={small} />}
      </div>
    </div>
  );
}

/* === Phone screens === */

function HomeScreen({ small }: { small?: boolean }) {
  if (small) {
    return (
      <div className="space-y-1 px-2 py-1.5 text-[6px]">
        <div className="text-[7px] font-semibold text-white">Workspaces</div>
        <div className="rounded bg-emerald-950 px-1.5 py-1 text-emerald-300">All systems ok</div>
        <div className="grid grid-cols-2 gap-0.5">
          <div className="rounded bg-zinc-900 px-1 py-1 text-zinc-400">Alerts 1</div>
          <div className="rounded bg-zinc-900 px-1 py-1 text-zinc-400">On-call</div>
          <div className="rounded bg-zinc-900 px-1 py-1 text-zinc-400">Deploys 3</div>
          <div className="rounded bg-zinc-900 px-1 py-1 text-zinc-400">Last 14d</div>
        </div>
        <div className="rounded bg-red-950 px-1 py-1 text-red-300">SEV1 active</div>
        <BottomTabs small active="home" />
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">Workspace</div>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="size-3 rounded bg-gradient-to-br from-cyan to-blue" />
              <span className="text-[14px] font-semibold text-white">chronark</span>
              <span className="rounded-full border border-zinc-700 px-1.5 py-px font-mono text-[8px] uppercase tracking-wider text-zinc-400">free</span>
            </div>
          </div>
          <img src={AV.chronark} alt="chronark" className="!size-8 ring-2 ring-zinc-800" />
        </div>

        {/* status banner */}
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-700/40 bg-emerald-700/10 px-3 py-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-[11px] font-medium text-emerald-200">All systems operational</span>
        </div>

        {/* tile grid */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <PhoneTile lbl="Active alerts" v="1" sub="P0 firing" tone="red" />
          <PhoneTile lbl="On-call" v="you" sub="until Sun 18:00" tone="amber" />
          <PhoneTile lbl="Deploys today" v="3" sub="all succeeded" tone="cyan" />
          <PhoneTile lbl="Last incident" v="14d" sub="MTTR 18m" tone="zinc" />
        </div>

        {/* quick actions */}
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          {[
            { l: "Page someone", i: "page" },
            { l: "Reveal key", i: "key" },
            { l: "Open dashboard", i: "dash" },
            { l: "Toggle on-call", i: "swap" },
          ].map((a) => (
            <button
              key={a.l}
              className="flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1.5 text-left text-[10.5px] text-zinc-200"
            >
              <PhoneIcon kind={a.i} />
              {a.l}
            </button>
          ))}
        </div>

        {/* incident card */}
        <div className="mt-3 overflow-hidden rounded-lg border border-red-700/40 bg-red-950/40">
          <div className="flex items-center gap-1.5 border-b border-red-700/30 bg-red-700/15 px-3 py-1.5">
            <span className="rounded bg-red-600 px-1.5 py-px font-mono text-[8px] font-bold uppercase tracking-wider text-white">
              SEV1
            </span>
            <span className="text-[10px] font-medium text-red-200">ACTIVE</span>
            <span className="ml-auto font-mono text-[9px] text-red-300/80">14m</span>
          </div>
          <div className="px-3 py-2">
            <div className="text-[12px] font-medium text-white">ap-south-1 5xx spike on auth-api</div>
            <div className="mt-0.5 text-[10px] text-zinc-400">perkinsjr commanding · 4.2% errors</div>
          </div>
        </div>

        {/* recent activity */}
        <div className="mt-3">
          <div className="mb-1.5 font-mono text-[9px] uppercase tracking-widest text-zinc-500">Recent activity</div>
          <ul className="space-y-1.5">
            {[
              { av: AV.chronark, t: "12s", body: "promoted auth-api v2.0.131 to canary" },
              { av: AV.perkinsjr, t: "1m", body: "ack'd ALERT-4218" },
              { av: undefined, t: "2m", body: "auto-rollback rolled webhook-dispatcher" },
              { av: AV.ogzhan, t: "8m", body: "opened PR #5817" },
            ].map((p, i) => (
              <li key={i} className="flex items-start gap-1.5 text-[10.5px]">
                {p.av ? (
                  <img src={p.av} alt="" className="!size-4 mt-0.5 shrink-0" />
                ) : (
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-purple-700/40 bg-purple-900/40 text-[8px] text-purple-300">
                    🤖
                  </span>
                )}
                <span className="flex-1 leading-snug text-zinc-300">{p.body}</span>
                <span className="font-mono text-[9px] text-zinc-500">{p.t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <BottomTabs active="home" />
    </div>
  );
}

function PhoneTile({
  lbl,
  v,
  sub,
  tone,
}: {
  lbl: string;
  v: string;
  sub: string;
  tone: "red" | "amber" | "cyan" | "zinc";
}) {
  const valCls =
    tone === "red"
      ? "text-red-400"
      : tone === "amber"
      ? "text-amber-400"
      : tone === "cyan"
      ? "text-cyan-400"
      : "text-zinc-200";
  return (
    <div className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-2">
      <div className="font-mono text-[8.5px] uppercase tracking-widest text-zinc-500">{lbl}</div>
      <div className={`mono-num mt-0.5 text-[16px] font-semibold leading-none ${valCls}`}>{v}</div>
      <div className="mt-0.5 text-[9px] text-zinc-400">{sub}</div>
    </div>
  );
}

function PhoneIcon({ kind }: { kind: string }) {
  const c = { width: "9", height: "9", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  switch (kind) {
    case "page":
      return <svg {...c}><path d="M8 1a3 3 0 0 0-3 3v3l-2 2h10l-2-2V4a3 3 0 0 0-3-3Z" /></svg>;
    case "key":
      return <svg {...c}><path d="M10 1a4 4 0 0 0-3.85 5.07L1 11v3h3v-1.5l1.5-1.5h1V9.5l1-.43A4 4 0 1 0 10 1Z" /></svg>;
    case "dash":
      return <svg {...c}><path d="M2 2h6v6H2V2Zm8 0h4v3h-4V2Zm0 5h4v7h-4V7Zm-8 3h6v4H2v-4Z" /></svg>;
    case "swap":
      return <svg {...c}><path d="M3 4h7v2L13 4 10 2v2H3v0Zm10 8H6v-2l-3 2 3 2v-2h7v0Z" /></svg>;
    default:
      return <svg {...c}><circle cx="8" cy="8" r="3" /></svg>;
  }
}

function BottomTabs({ active, small }: { active: string; small?: boolean }) {
  const tabs = ["home", "alerts", "keys", "activity", "profile"];
  if (small) {
    return (
      <div className="mt-auto flex justify-around border-t border-zinc-900 bg-zinc-950 px-1 py-1">
        {tabs.map((t) => (
          <span
            key={t}
            className={`size-[5px] rounded-full ${t === active ? "bg-white" : "bg-zinc-700"}`}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="flex justify-around border-t border-zinc-900 bg-zinc-950 px-2 pb-3 pt-2">
      {tabs.map((t) => (
        <button
          key={t}
          className={`flex flex-col items-center gap-0.5 ${
            t === active ? "text-cyan-400" : "text-zinc-500"
          }`}
        >
          <span className="size-5 rounded-md border border-current/20 bg-current/[0.06]">
            <span className="grid h-full w-full place-items-center text-[8px]">●</span>
          </span>
          <span className="text-[8.5px]">{t}</span>
        </button>
      ))}
    </div>
  );
}

function AlertsScreen({ small }: { small?: boolean }) {
  const alerts = [
    { sev: "p0", title: "ap-south-1 5xx spike", t: "12m" },
    { sev: "p1", title: "Webhook drain backlog", t: "22m" },
    { sev: "p2", title: "DB replication lag", t: "1h" },
    { sev: "p2", title: "Synthetic check failed", t: "1h" },
    { sev: "info", title: "Cert renews in 14d", t: "3h" },
    { sev: "info", title: "Quota at 78%", t: "4h" },
    { sev: "p2", title: "5xx on /v1/keys.list", t: "5h" },
    { sev: "info", title: "v2.0.131 promoted", t: "5h" },
  ];
  if (small) {
    return (
      <div className="px-2 py-1.5 text-[6px]">
        <div className="text-[7px] font-semibold text-white">Alerts · 3 firing</div>
        {alerts.slice(0, 5).map((a, i) => (
          <div key={i} className="mt-0.5 flex items-center gap-1 rounded bg-zinc-900 px-1.5 py-1">
            <span className={`size-1 rounded-full ${a.sev === "p0" ? "bg-red-400" : a.sev === "p1" ? "bg-amber-400" : "bg-zinc-500"}`} />
            <span className="flex-1 truncate text-zinc-300">{a.title}</span>
            <span className="text-zinc-500">{a.t}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-zinc-900 px-4 py-3">
        <div className="flex items-baseline justify-between">
          <h3 className="text-[14px] font-semibold text-white">Alerts</h3>
          <span className="font-mono text-[10px] text-red-400">3 firing</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {alerts.map((a, i) => {
          const tone =
            a.sev === "p0"
              ? "border-red-700/40 bg-red-950/20"
              : a.sev === "p1"
              ? "border-amber-700/40 bg-amber-950/20"
              : "border-zinc-800 bg-zinc-900/40";
          const dot =
            a.sev === "p0" ? "bg-red-500" : a.sev === "p1" ? "bg-amber-500" : a.sev === "p2" ? "bg-amber-700" : "bg-zinc-600";
          return (
            <div key={i} className={`border-b border-zinc-900 px-4 py-2.5 ${tone}`}>
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${dot}`} />
                <span className="flex-1 truncate text-[12px] text-white">{a.title}</span>
                <span className="font-mono text-[10px] text-zinc-500">{a.t}</span>
              </div>
              <div className="mt-1.5 flex gap-1.5 font-mono text-[9px] uppercase tracking-widest">
                <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-400">→ ack</span>
                <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-400">↓ snooze</span>
                <span className="rounded bg-red-900/30 px-1.5 py-0.5 text-red-300">page</span>
              </div>
            </div>
          );
        })}
      </div>
      <BottomTabs active="alerts" />
    </div>
  );
}

function IncidentScreen({ small }: { small?: boolean }) {
  if (small) {
    return (
      <div className="px-2 py-1.5 text-[6px]">
        <div className="text-[7px] font-semibold text-red-300">SEV1 · ap-south-1 5xx</div>
        <div className="mt-0.5 rounded bg-red-950 px-1 py-0.5 text-red-300">ACTIVE 14m</div>
        <div className="mt-1 grid grid-cols-2 gap-0.5">
          <div className="rounded bg-zinc-900 px-1 py-1 text-zinc-400">err 4.2%</div>
          <div className="rounded bg-zinc-900 px-1 py-1 text-zinc-400">8.4k req</div>
        </div>
        <div className="mt-1 space-y-0.5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-1 text-zinc-500">
              <span>●</span><span className="flex-1 truncate">timeline event</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-zinc-900 px-4 py-3">
        <div className="flex items-center gap-1.5 text-[10px] text-zinc-400">
          <span>←</span>
          <span>Incidents</span>
        </div>
        <div className="mt-1 flex items-center gap-1.5">
          <span className="rounded bg-red-600 px-1.5 py-px font-mono text-[8px] font-bold uppercase tracking-wider text-white">SEV1</span>
          <h3 className="text-[13px] font-semibold text-white">ap-south-1 5xx</h3>
        </div>
        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-red-500" />
          </span>
          <span className="text-[11px] font-medium text-red-300">ACTIVE</span>
          <span className="font-mono text-[10px] text-zinc-500">14m</span>
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-[10px] text-zinc-400">
          <img src={AV.chronark} alt="" className="!size-3" />
          <span>Started by chronark — commander</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px bg-zinc-900 px-4 py-3">
        <PhoneTile lbl="Error rate" v="4.2%" sub="vs 0.1% baseline" tone="red" />
        <PhoneTile lbl="Affected" v="8.4k" sub="reqs in bom1" tone="amber" />
        <PhoneTile lbl="Region" v="bom1" sub="ap-south-1" tone="zinc" />
        <PhoneTile lbl="MTTA" v="0:42" sub="time to ack" tone="cyan" />
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-2 pb-3">
        <div className="mb-2 font-mono text-[9px] uppercase tracking-widest text-zinc-500">Timeline</div>
        <ul className="space-y-2 text-[10.5px]">
          {[
            { av: AV.chronark, t: "14m", body: "Declared incident" },
            { av: AV.perkinsjr, t: "11m", body: "Ack'd page" },
            { av: AV.ogzhan, t: "8m", body: "Joined war room" },
            { av: AV.perkinsjr, t: "5m", body: "Identified pool leak" },
            { av: undefined, t: "2m", body: "auto-rollback engaged" },
            { av: AV.flo, t: "1m", body: "Reviewing hotfix PR" },
          ].map((e, i) => (
            <li key={i} className="flex items-start gap-2">
              {e.av ? (
                <img src={e.av} alt="" className="!size-4" />
              ) : (
                <span className="grid size-4 place-items-center rounded-full border border-purple-700/40 bg-purple-900/40 text-[8px] text-purple-300">🤖</span>
              )}
              <span className="flex-1 leading-snug text-zinc-300">{e.body}</span>
              <span className="font-mono text-[9px] text-zinc-500">{e.t}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-1.5 border-t border-zinc-900 bg-zinc-950 px-3 py-2.5">
        <button className="rounded-md border border-cyan-700/40 bg-cyan-700/15 px-2 py-1.5 text-[10.5px] font-medium text-cyan-300">
          Join war room
        </button>
        <button className="rounded-md border border-red-700/40 bg-red-700/15 px-2 py-1.5 text-[10.5px] font-medium text-red-300">
          Page someone
        </button>
      </div>
    </div>
  );
}

function KeysScreen({ small }: { small?: boolean }) {
  const keys = [
    "k_zk4Kx7", "k_2pLwSm", "k_7zJmRb", "k_3xQv9L",
    "k_dashbo", "k_5xVnPl", "k_8nR2Tq", "k_aA9bC2",
  ];
  if (small) {
    return (
      <div className="px-2 py-1.5 text-[6px]">
        <div className="text-[7px] font-semibold text-white">API keys</div>
        {keys.slice(0, 6).map((k) => (
          <div key={k} className="mt-0.5 flex items-center gap-1 rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-zinc-300">
            <span>{k}…</span><span className="ml-auto text-zinc-500">●●●</span>
          </div>
        ))}
        <div className="mt-1 rounded bg-purple-950 px-1.5 py-1 text-purple-300">FaceID required</div>
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-zinc-900 px-4 py-3">
        <h3 className="text-[14px] font-semibold text-white">API keys</h3>
        <div className="mt-0.5 font-mono text-[10px] text-zinc-500">8 keys · tap to reveal</div>
      </div>
      <div className="relative flex-1 overflow-y-auto">
        <ul>
          {keys.map((k, i) => {
            const selected = i === 1;
            return (
              <li
                key={k}
                className={`flex items-center gap-2 border-b border-zinc-900 px-4 py-2.5 ${
                  selected ? "bg-purple-950/30" : ""
                }`}
              >
                <div className={`grid size-7 place-items-center rounded-md ${selected ? "border border-purple-700/40 bg-purple-900/40 text-purple-300" : "border border-zinc-800 bg-zinc-900 text-zinc-500"}`}>
                  <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M10 1a4 4 0 0 0-3.85 5.07L1 11v3h3v-1.5l1.5-1.5h1V9.5l1-.43A4 4 0 1 0 10 1Z" /></svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[11px] text-white">{k}…</div>
                  <div className="text-[9.5px] text-zinc-500">tap to reveal · biometric required</div>
                </div>
                <span className="font-mono text-[9px] text-zinc-600">●●●●●●●●●</span>
              </li>
            );
          })}
        </ul>
        {/* FaceID overlay */}
        <div className="absolute inset-x-3 bottom-12 rounded-2xl border border-purple-700/40 bg-purple-950/80 px-4 py-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-full border border-purple-600/50 bg-purple-700/30">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgb(196 181 253)" strokeWidth="1.6">
                <path d="M9 9c0-2 1.5-3 3-3s3 1 3 3" />
                <path d="M9 14c1 1 2 1.5 3 1.5s2-.5 3-1.5" />
                <circle cx="12" cy="12" r="9" />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-medium text-purple-100">FaceID required</div>
              <div className="text-[10px] text-purple-300/80">Look at your device to reveal k_2pLwSm…</div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5 border-t border-zinc-900 bg-zinc-950 px-3 py-2.5">
        <button className="rounded-md border border-zinc-800 bg-zinc-900 px-1 py-1.5 text-[10px] text-zinc-300">Copy</button>
        <button className="rounded-md border border-zinc-800 bg-zinc-900 px-1 py-1.5 text-[10px] text-zinc-300">Roll</button>
        <button className="rounded-md border border-red-700/40 bg-red-700/15 px-1 py-1.5 text-[10px] text-red-300">Revoke</button>
      </div>
    </div>
  );
}

function OncallScreen({ small }: { small?: boolean }) {
  if (small) {
    return (
      <div className="px-2 py-1.5 text-[6px]">
        <div className="rounded bg-amber-950 px-1.5 py-1 text-amber-300">On call until Sun 18:00</div>
        <div className="mt-1 grid grid-cols-7 gap-0.5">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className={`h-2 rounded ${i < 4 ? "bg-amber-700" : i < 7 ? "bg-zinc-700" : "bg-zinc-800"}`} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-zinc-900 px-4 py-3">
        <h3 className="text-[14px] font-semibold text-white">On-call</h3>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-3">
        <div className="rounded-lg border border-amber-700/40 bg-amber-700/10 px-3 py-3">
          <div className="font-mono text-[9px] uppercase tracking-widest text-amber-400">You're on call</div>
          <div className="mt-1.5 text-[15px] font-semibold text-white">Until Sun 18:00 UTC</div>
          <div className="mt-1 text-[10.5px] text-amber-200/80">2d 4h remaining · primary rotation</div>
          <div className="mt-2 flex items-center gap-2">
            <img src={AV.chronark} alt="" className="!size-5" />
            <span className="text-[11px] text-zinc-300">backup: perkinsjr</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 font-mono text-[9px] uppercase tracking-widest text-zinc-500">Next 14 days</div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 14 }).map((_, i) => {
              const tone =
                i < 3 ? "bg-amber-700/60 text-white" : i === 3 || i === 4 ? "bg-cyan-700/40 text-cyan-200" : i === 7 || i === 8 ? "bg-emerald-700/40 text-emerald-200" : "bg-zinc-800 text-zinc-500";
              return (
                <div
                  key={i}
                  className={`flex aspect-square flex-col items-center justify-center rounded text-[9px] ${tone}`}
                >
                  <span className="font-mono text-[7px] uppercase">{["S", "M", "T", "W", "T", "F", "S"][i % 7]}</span>
                  <span className="font-mono">{i + 1}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex flex-wrap gap-2 font-mono text-[9px] text-zinc-500">
            <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-amber-700/60" />you</span>
            <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-cyan-700/60" />perkinsjr</span>
            <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-emerald-700/60" />Flo</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 font-mono text-[9px] uppercase tracking-widest text-zinc-500">Recent pages</div>
          <ul className="space-y-1.5 text-[10.5px]">
            {[
              { t: "12m", body: "ALERT-4218 · auth-api 5xx", res: "ack'd" },
              { t: "2d", body: "ALERT-4209 · drain backlog", res: "resolved" },
              { t: "5d", body: "ALERT-4198 · cert renew failed", res: "resolved" },
            ].map((p, i) => (
              <li key={i} className="flex items-center gap-2 rounded border border-zinc-800 bg-zinc-900/50 px-2 py-1.5">
                <span className="size-1.5 rounded-full bg-red-500" />
                <span className="flex-1 truncate text-zinc-300">{p.body}</span>
                <span className="font-mono text-[9px] text-emerald-400">{p.res}</span>
                <span className="font-mono text-[9px] text-zinc-500">{p.t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-zinc-900 bg-zinc-950 px-3 py-2.5">
        <button className="w-full rounded-md border border-amber-700/40 bg-amber-700/15 px-2 py-1.5 text-[11px] font-medium text-amber-300">
          Pass to backup →
        </button>
      </div>
    </div>
  );
}

function ActivityScreen({ small }: { small?: boolean }) {
  const events = [
    { av: AV.chronark, t: "12s", body: "promoted auth-api v2.0.131" },
    { av: AV.perkinsjr, t: "1m", body: "ack'd ALERT-4218" },
    { av: undefined, t: "2m", body: "auto-rollback engaged" },
    { av: AV.ogzhan, t: "8m", body: "opened PR #5817" },
    { av: AV.chronark, t: "11m", body: "closed SUP-2147" },
    { av: AV.flo, t: "14m", body: "@perkinsjr in #incidents" },
    { av: undefined, t: "16m", body: "synthetic failed in cdg1" },
    { av: undefined, t: "18m", body: "support-triage routed TICK" },
    { av: AV.chronark, t: "22m", body: "broadcast: heads up v2.5" },
    { av: undefined, t: "27m", body: "Stripe charged $1,284" },
    { av: AV.flo, t: "29m", body: "reacted ✅ to chronark" },
    { av: undefined, t: "33m", body: "cost-optimizer +$42/mo" },
  ];
  if (small) {
    return (
      <div className="px-2 py-1.5 text-[6px]">
        <div className="text-[7px] font-semibold text-white">Activity</div>
        {events.slice(0, 7).map((e, i) => (
          <div key={i} className="mt-0.5 flex items-start gap-1 truncate text-zinc-400">
            <span>●</span><span className="flex-1 truncate">{e.body}</span><span>{e.t}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-zinc-900 px-4 py-3">
        <h3 className="text-[14px] font-semibold text-white">Activity</h3>
        <div className="mt-0.5 font-mono text-[10px] text-zinc-500">workspace firehose · live</div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-3">
        <ul className="space-y-2 text-[10.5px]">
          {events.map((e, i) => (
            <li key={i} className="flex items-start gap-2">
              {e.av ? (
                <img src={e.av} alt="" className="!size-4 mt-0.5" />
              ) : (
                <span className="mt-0.5 grid size-4 place-items-center rounded-full border border-purple-700/40 bg-purple-900/40 text-[8px] text-purple-300">🤖</span>
              )}
              <span className="flex-1 leading-snug text-zinc-300">{e.body}</span>
              <span className="font-mono text-[9px] text-zinc-500">{e.t}</span>
            </li>
          ))}
        </ul>
      </div>
      <BottomTabs active="activity" />
    </div>
  );
}

function SwitcherScreen({ small }: { small?: boolean }) {
  const ws = [
    { name: "chronark", plan: "free", active: true },
    { name: "fireworks-ai", plan: "ent" },
    { name: "midday", plan: "pro" },
    { name: "cal-com", plan: "pro" },
  ];
  if (small) {
    return (
      <div className="px-2 py-1.5 text-[6px]">
        <div className="text-[7px] font-semibold text-white">Workspaces</div>
        {ws.map((w, i) => (
          <div key={w.name} className={`mt-0.5 flex items-center gap-1 rounded px-1.5 py-1 ${i === 0 ? "bg-cyan-950" : "bg-zinc-900"}`}>
            <span className="size-2 rounded bg-gradient-to-br from-cyan to-blue" />
            <span className="flex-1 truncate text-white">{w.name}</span>
            {i === 0 && <span className="text-cyan-400">✓</span>}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-zinc-900 px-4 py-3">
        <h3 className="text-[14px] font-semibold text-white">Workspaces</h3>
        <div className="mt-0.5 font-mono text-[10px] text-zinc-500">4 workspaces · tap to switch</div>
      </div>
      <div className="flex-1 overflow-y-auto py-2">
        {ws.map((w) => (
          <button
            key={w.name}
            className={`flex w-full items-center gap-3 px-4 py-3 text-left ${
              w.active ? "bg-cyan-950/40" : "hover:bg-zinc-900"
            }`}
          >
            <span className="size-8 rounded-md bg-gradient-to-br from-cyan to-blue" />
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-semibold text-white">{w.name}</div>
              <div className="font-mono text-[10px] text-zinc-500">unkey.com/{w.name}</div>
            </div>
            <span className="rounded-full border border-zinc-700 px-1.5 py-px font-mono text-[8px] uppercase tracking-widest text-zinc-400">{w.plan}</span>
            {w.active && <span className="text-cyan-400">✓</span>}
          </button>
        ))}
      </div>
      <div className="border-t border-zinc-900 bg-zinc-950 px-3 py-2.5">
        <button className="w-full rounded-md border border-dashed border-zinc-700 bg-zinc-900 px-2 py-2 text-[11px] text-zinc-300">
          + Add workspace
        </button>
      </div>
    </div>
  );
}

function LockScreen({ small }: { small?: boolean }) {
  if (small) {
    return (
      <div className="relative h-full bg-gradient-to-br from-zinc-900 via-zinc-950 to-black">
        <div className="absolute left-1 right-1 top-3 flex items-center justify-between px-1 font-mono text-[6px] text-white/80">
          <span>14:02</span>
          <span>●●●●</span>
        </div>
        <div className="absolute inset-x-1 top-8 rounded bg-red-500/30 px-1 py-1 text-[5.5px] text-red-100 backdrop-blur">
          <div className="font-semibold">ALERT</div>
          <div className="truncate">ap-south-1 5xx</div>
        </div>
      </div>
    );
  }
  return (
    <div className="relative h-full overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-950 to-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(34,211,238,0.18),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_-10%,rgba(248,113,113,0.16),transparent_55%)]" />

      {/* Status bar */}
      <div className="relative flex items-center justify-between bg-transparent px-6 pt-3 pb-2 font-mono text-[11px] text-white">
        <span className="font-semibold tracking-tight">14:02</span>
        <div className="absolute left-1/2 top-2 h-[22px] w-[88px] -translate-x-1/2 rounded-full bg-black ring-1 ring-zinc-900" />
        <div className="flex items-center gap-1">
          <svg width="14" height="9" viewBox="0 0 14 9" fill="white">
            <rect x="0" y="6" width="2" height="3" rx="0.5" />
            <rect x="3.5" y="4" width="2" height="5" rx="0.5" />
            <rect x="7" y="2" width="2" height="7" rx="0.5" />
            <rect x="10.5" y="0" width="2" height="9" rx="0.5" opacity="0.4" />
          </svg>
          <div className="ml-0.5 inline-flex items-center">
            <div className="h-[10px] w-[22px] rounded-[3px] border border-white/70 p-px">
              <div className="h-full w-[80%] rounded-[1px] bg-white" />
            </div>
            <span className="-mr-px h-[5px] w-[1.5px] rounded-r bg-white/70" />
          </div>
        </div>
      </div>

      {/* Big clock */}
      <div className="relative px-6 pt-8 text-center">
        <div className="font-mono text-[11px] uppercase tracking-widest text-white/70">Tuesday, May 1</div>
        <div className="mt-1 text-[58px] font-light leading-none tracking-tight text-white">14:02</div>
      </div>

      {/* Notification banner */}
      <div className="absolute inset-x-3 bottom-20 rounded-2xl border border-red-500/30 bg-red-950/80 p-3 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="grid size-7 place-items-center rounded-md bg-red-600 text-white">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767ZM8 5c.535 0 .954.462.9.995l-.35 3.507a.553.553 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5Zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" /></svg>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[10.5px] text-red-200/80">
              <span className="font-mono uppercase tracking-widest">Unkey · Alert</span>
              <span>·</span>
              <span>now</span>
            </div>
            <div className="mt-0.5 truncate text-[12px] font-semibold text-white">ap-south-1 5xx spike on auth-api</div>
            <div className="mt-0.5 text-[10.5px] text-red-200/80">412 errors/min · tap to acknowledge</div>
          </div>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <button className="rounded-md bg-zinc-900/70 py-1.5 text-[11px] font-medium text-white">Ack</button>
          <button className="rounded-md bg-red-600/80 py-1.5 text-[11px] font-medium text-white">Page</button>
        </div>
      </div>

      {/* Bottom hint */}
      <div className="absolute inset-x-0 bottom-3 text-center font-mono text-[9px] uppercase tracking-widest text-white/50">
        Slide to unlock
      </div>
    </div>
  );
}

/* =========================================================================
   DOWNLOAD STRIP
   ========================================================================= */

function DownloadStrip() {
  return (
    <section className="mb-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[1.5fr_1fr]">
      <div className="bg-surface px-6 py-6">
        <h3 className="text-[16px] font-semibold text-fg">Get the app</h3>
        <p className="mt-1.5 max-w-prose text-[12.5px] text-fg-muted">
          Free with all plans. Sign in with your existing workspace credentials, biometrics secure your keys
          and pages, and your last-viewed view syncs across devices.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <StoreBadge label="App Store" sub="Download for iOS" />
          <StoreBadge label="Google Play" sub="Get it on Android" />
          <span className="font-mono text-[11px] text-fg-dim">or scan →</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10px] text-fg-dim">
          <span>iOS 16.4+</span>
          <span>·</span>
          <span>Android 11+</span>
          <span>·</span>
          <span>iPad supported</span>
          <span>·</span>
          <span>watchOS 10+</span>
        </div>
      </div>
      <div className="grid bg-surface place-items-center px-4 py-6">
        <QrCode />
        <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-fg-dim">Scan to install</div>
      </div>
    </section>
  );
}

function QrCode() {
  // Deterministic-looking pseudo-QR pattern
  const cells: boolean[] = Array.from({ length: 25 * 25 }).map((_, i) => {
    const x = i % 25;
    const y = Math.floor(i / 25);
    // finder patterns (top-left, top-right, bottom-left)
    const inFinder =
      (x < 7 && y < 7) ||
      (x > 17 && y < 7) ||
      (x < 7 && y > 17);
    if (inFinder) {
      const fx = x < 7 ? x : x - 18;
      const fy = y < 7 ? y : y - 18;
      const onEdge = fx === 0 || fx === 6 || fy === 0 || fy === 6;
      const innerBox = fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4;
      return onEdge || innerBox;
    }
    // pseudo-random body
    const r = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
    return r > 0.55;
  });
  return (
    <div className="grid grid-cols-[repeat(25,minmax(0,1fr))] gap-px rounded-md border border-line-strong bg-fg p-2 [width:160px]">
      {cells.map((on, i) => (
        <span key={i} className={`aspect-square ${on ? "bg-canvas" : "bg-fg"}`} />
      ))}
    </div>
  );
}

/* =========================================================================
   WATCH + PUSH SETTINGS
   ========================================================================= */

function WatchAndPush() {
  return (
    <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.2fr]">
      <WatchCard />
      <PushPrefsCard />
    </section>
  );
}

function WatchCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-gradient-to-br from-purple/[0.04] via-surface to-surface px-5 py-5">
      <div className="font-mono text-[10px] uppercase tracking-widest text-purple">Apple Watch</div>
      <h3 className="mt-1 text-[14px] font-semibold text-fg">Acknowledge from your wrist</h3>
      <p className="mt-1.5 text-[11.5px] text-fg-muted">
        On-call companion: incoming pages light up your watch with a haptic, then one tap acks.
      </p>
      <div className="mt-4 flex justify-center">
        <WatchMockup />
      </div>
      <div className="mt-3 text-center text-[11px] text-fg-muted">
        Watch app available <span className="text-fg">free with all plans</span>
      </div>
    </div>
  );
}

function WatchMockup() {
  return (
    <div className="relative">
      <div className="rounded-[40px] border border-zinc-800 bg-zinc-900 p-1">
        <div className="relative h-[180px] w-[160px] overflow-hidden rounded-[36px] border border-zinc-800 bg-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(248,113,113,0.18),transparent_60%)]" />
          <div className="relative px-2 pt-3">
            <div className="font-mono text-[8px] uppercase tracking-widest text-red-400">incident</div>
            <div className="mt-1 text-[11px] font-semibold leading-snug text-white">
              SEV1 · ap-south-1 5xx spike on auth-api
            </div>
            <div className="mt-1 text-[9px] text-zinc-400">412 errors/min</div>
          </div>
          <div className="absolute inset-x-2 bottom-3">
            <button className="w-full rounded-full bg-red-600 py-1.5 text-[10px] font-semibold text-white">
              Tap to ack
            </button>
            <div className="mt-1 text-center font-mono text-[8px] text-zinc-500">14:02 · 12s ago</div>
          </div>
        </div>
      </div>
      {/* crown */}
      <span className="absolute -right-[5px] top-[60px] h-[26px] w-[3px] rounded-l bg-zinc-700" />
      <span className="absolute -right-[5px] top-[100px] h-[18px] w-[3px] rounded-l bg-zinc-700" />
      {/* band */}
      <div className="absolute -bottom-3 left-1/2 h-3 w-[80px] -translate-x-1/2 rounded-b-md bg-zinc-800" />
      <div className="absolute -top-3 left-1/2 h-3 w-[80px] -translate-x-1/2 rounded-t-md bg-zinc-800" />
    </div>
  );
}

function PushPrefsCard() {
  const prefs: Array<{ name: string; on: boolean; sub: string }> = [
    { name: "SEV0/SEV1 alerts", on: true, sub: "always · bypass DND" },
    { name: "Customer-impacting incidents", on: true, sub: "follow incident channel" },
    { name: "Mentions in incidents", on: true, sub: "@you in any incident" },
    { name: "Deploy success/failure", on: false, sub: "muted · check Pulse" },
    { name: "Daily digest", on: true, sub: "morning at 09:00" },
    { name: "On-call handoff", on: true, sub: "1h before rotation start" },
    { name: "Leaked key found", on: true, sub: "always · cannot disable" },
    { name: "Quota approaching cap", on: false, sub: "muted" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[14px] font-semibold text-fg">Push notification settings</h3>
            <p className="mt-0.5 text-[11.5px] text-fg-muted">Subscribed events for your device</p>
          </div>
          <Link
            to="/app/settings/notifications"
            className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg"
          >
            Edit →
          </Link>
        </div>
      </div>
      <div>
        {prefs.map((p) => (
          <div
            key={p.name}
            className="flex items-center gap-3 border-b border-line px-5 py-2.5 last:border-b-0"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[12.5px] text-fg">{p.name}</div>
              <div className="font-mono text-[10px] text-fg-dim">{p.sub}</div>
            </div>
            <Toggle on={p.on} />
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2 px-5 py-3">
        <div className="grid grid-cols-2 gap-3 text-[11px] text-fg-muted">
          <div>
            <div className="font-mono text-[9.5px] uppercase tracking-widest text-fg-dim">Quiet hours</div>
            <div className="mono-num mt-0.5 text-fg">22:00 → 07:00</div>
          </div>
          <div>
            <div className="font-mono text-[9.5px] uppercase tracking-widest text-fg-dim">Override for</div>
            <div className="mt-0.5 text-fg">SEV0 only</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={`relative inline-flex h-[18px] w-[30px] shrink-0 items-center rounded-full transition-colors ${
        on ? "bg-cyan/40" : "bg-line-strong"
      }`}
    >
      <span
        className={`size-3.5 rounded-full bg-fg transition-transform ${
          on ? "translate-x-[14px]" : "translate-x-0.5"
        }`}
      />
    </span>
  );
}

/* =========================================================================
   STATS + CHANGELOG
   ========================================================================= */

function StatsAndChangelog() {
  return (
    <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.2fr]">
      <AppStats />
      <Changelog />
    </section>
  );
}

function AppStats() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[14px] font-semibold text-fg">App stats</h3>
        <p className="mt-0.5 text-[11.5px] text-fg-muted">Across the chronark workspace · last 30 days</p>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-3">
        <StatCard lbl="Installs" v="8.2k" sub="across the team" />
        <StatCard lbl="Avg ack from mobile" v="3m 14s" sub="vs 8m on web" />
        <StatCard lbl="Resolved on mobile" v="412" sub="incidents · 30d" />
        <StatCard lbl="iOS / Android" v="63 / 37" sub="% split" />
        <StatCard lbl="Watch users" v="142" sub="with watch app" />
        <StatCard lbl="App rating" v="4.8" sub="2,128 reviews · App Store" />
      </div>
    </div>
  );
}

function StatCard({ lbl, v, sub }: { lbl: string; v: string; sub: string }) {
  return (
    <div className="bg-surface px-4 py-3.5">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className="mono-num mt-1 text-[20px] font-semibold tracking-tight text-fg">{v}</div>
      <div className="mt-0.5 text-[10.5px] text-fg-muted">{sub}</div>
    </div>
  );
}

function Changelog() {
  const versions = [
    {
      v: "v3.4.0",
      date: "Apr 28",
      notes: [
        "FaceID-protected key reveal · biometric required",
        "Apple Watch app GA — ack pages from your wrist",
        "Lock-screen push actions (ack / page / snooze)",
      ],
    },
    {
      v: "v3.3.1",
      date: "Apr 14",
      notes: [
        "Workspace switcher with biometric re-auth",
        "Fixed crash on iPad in landscape",
      ],
    },
    {
      v: "v3.3.0",
      date: "Apr 02",
      notes: [
        "Live status banner on home",
        "Recent activity feed (compressed Pulse)",
        "Slack thread replies inline",
      ],
    },
    {
      v: "v3.2.0",
      date: "Mar 18",
      notes: ["Native widgets for iOS and Android home screens", "Dark mode parity"],
    },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold text-fg">What's new</h3>
          <p className="mt-0.5 text-[11.5px] text-fg-muted">Mobile app changelog</p>
        </div>
        <Link to="/app/changelog" className="text-[11px] text-fg-muted hover:text-fg">
          All releases →
        </Link>
      </div>
      <div>
        {versions.map((r) => (
          <div key={r.v} className="border-b border-line px-5 py-3.5 last:border-b-0">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[12px] font-semibold text-fg">{r.v}</span>
              <span className="font-mono text-[10px] text-fg-dim">· {r.date}</span>
              {r.v === "v3.4.0" && (
                <span className="ml-1 rounded-full border border-cyan/30 bg-cyan/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
                  current
                </span>
              )}
            </div>
            <ul className="mt-1.5 space-y-0.5">
              {r.notes.map((n, i) => (
                <li key={i} className="flex items-start gap-1.5 text-[11.5px] text-fg-muted">
                  <span className="text-fg-dim">·</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
