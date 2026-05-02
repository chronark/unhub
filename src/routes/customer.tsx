import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicHeader, type PublicNavItem } from "~/components/PublicHeader";
import { UnkeyLogo } from "~/components/UnkeyLogo";

export const Route = createFileRoute("/customer")({
  component: CustomerPortal,
});

const NAV: PublicNavItem[] = [
  { label: "Dashboard", to: "/customer" },
  { label: "API keys", to: "/customer" },
  { label: "Usage", to: "/customer" },
  { label: "Billing", to: "/customer" },
  { label: "Settings", to: "/customer" },
  { label: "Docs", to: "/customer", external: true },
];

function CustomerPortal() {
  return (
    <div className="min-h-screen">
      <PublicHeader
        eyebrow="portal"
        active="/customer"
        nav={NAV}
        cta={{ label: "+ Issue new key", href: "#new-key" }}
        workspace={{
          name: "Fireworks AI",
          plan: "Enterprise",
          id: "ws_fwks_a8x7•••",
        }}
      />
      <main className="mx-auto max-w-[1280px] px-6 pb-32">
        <Welcome />
        <Kpis />
        <QuickActions />
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
          <LiveVerifications />
          <YourApis />
        </div>
        <RecentKeys />
        <UsageChart />
        <BillingSnapshot />
        <Notifications />
        <HelpResources />
        <WorkspaceSettings />
      </main>
      <PortalFooter />
    </div>
  );
}

/* =========================================================================
   WELCOME STRIP
   ========================================================================= */

function Welcome() {
  return (
    <section className="mt-8 mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3.5">
        <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-cyan/40 to-purple/30 font-mono text-[14px] font-semibold uppercase text-canvas">
          FW
        </span>
        <div>
          <h1 className="text-[24px] font-semibold leading-tight tracking-tight">
            Welcome back, Fireworks AI
          </h1>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-[12px] text-fg-muted">
            <span className="font-mono">ws_fwks_a8x7zt2k0p•••</span>
            <span className="text-fg-dim">·</span>
            <span>3 members</span>
            <span className="text-fg-dim">·</span>
            <span>us-east region</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/[0.06] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-cyan">
          <span className="size-1.5 rounded-full bg-cyan" />
          Enterprise
        </span>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2"
        >
          Switch workspace
          <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor">
            <path d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" />
          </svg>
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI GRID
   ========================================================================= */

function Kpis() {
  const tiles = [
    {
      label: "Verifications · this period",
      value: "4.2",
      unit: "M",
      delta: "↑ 14% vs last period",
      tone: "green" as const,
      spark: "M0,18 L10,17 L20,16 L30,14 L40,15 L50,12 L60,11 L70,9 L80,7",
    },
    {
      label: "Active keys",
      value: "142",
      unit: "",
      delta: "+8 in last 30 days",
      tone: "cyan" as const,
      spark: "M0,16 L10,15 L20,15 L30,14 L40,13 L50,13 L60,11 L70,11 L80,10",
    },
    {
      label: "Quota used",
      value: "47",
      unit: "%",
      delta: "of 10M / month",
      tone: "cyan" as const,
      progress: 0.47,
    },
    {
      label: "Spend · this period",
      value: "$1,284",
      unit: "",
      delta: "↑ $112 vs last period",
      tone: "amber" as const,
      spark: "M0,16 L10,14 L20,15 L30,12 L40,11 L50,10 L60,9 L70,8 L80,6",
    },
  ];
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map((t) => (
        <div key={t.label} className="relative bg-surface px-5 py-5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            {t.label}
          </div>
          <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter">
            {t.value}
            {t.unit && (
              <span className="ml-1 text-[18px] font-normal text-fg-muted tracking-tight">
                {t.unit}
              </span>
            )}
          </div>
          <div
            className={`mono-num mt-2 text-[11px] ${
              t.tone === "green"
                ? "text-green"
                : t.tone === "amber"
                  ? "text-amber"
                  : "text-cyan"
            }`}
          >
            {t.delta}
          </div>
          {t.progress !== undefined && (
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line-strong">
              <div
                className="h-full rounded-full bg-cyan"
                style={{ width: `${t.progress * 100}%` }}
              />
            </div>
          )}
          {t.spark && (
            <svg className="absolute bottom-3 right-4 h-7 w-24" viewBox="0 0 80 22">
              <path
                d={t.spark}
                fill="none"
                stroke={
                  t.tone === "green"
                    ? "var(--color-green)"
                    : t.tone === "amber"
                      ? "var(--color-amber)"
                      : "var(--color-cyan)"
                }
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   QUICK ACTIONS
   ========================================================================= */

function QuickActions() {
  const actions = [
    {
      label: "Issue new key",
      icon: (
        <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 2.75a.75.75 0 0 1 .75.75v3.75h3.75a.75.75 0 0 1 0 1.5H8.75v3.75a.75.75 0 0 1-1.5 0V8.75H3.5a.75.75 0 0 1 0-1.5h3.75V3.5A.75.75 0 0 1 8 2.75Z" />
        </svg>
      ),
      tone: "fg",
    },
    {
      label: "Copy verify URL",
      icon: (
        <svg
          width="13"
          height="13"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <rect x="4" y="2.5" width="9" height="11" rx="1" />
          <rect x="2.5" y="4" width="9" height="11" rx="1" />
        </svg>
      ),
    },
    {
      label: "Open API playground",
      icon: (
        <svg
          width="13"
          height="13"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M5 4l-3 4 3 4M11 4l3 4-3 4" />
        </svg>
      ),
    },
    {
      label: "Upgrade plan",
      icon: (
        <svg
          width="13"
          height="13"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M8 13V3M4 7l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];
  return (
    <section className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {actions.map((a, i) => (
        <button
          key={a.label}
          type="button"
          className={`inline-flex items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-[12.5px] font-medium ${
            i === 0
              ? "border-fg bg-fg text-canvas hover:bg-fg/90"
              : "border-line-strong bg-surface text-fg hover:bg-surface-2"
          }`}
        >
          {a.icon}
          {a.label}
        </button>
      ))}
    </section>
  );
}

/* =========================================================================
   LIVE VERIFICATIONS
   ========================================================================= */

const LIVE_VERIFICATIONS = [
  { ts: "12:42:11.812", key: "fwks_pk_4Aj…q2", status: "valid", lat: "8 ms", region: "iad" },
  { ts: "12:42:11.611", key: "fwks_pk_xQz…7m", status: "valid", lat: "11 ms", region: "iad" },
  { ts: "12:42:11.402", key: "fwks_pk_T1f…aD", status: "valid", lat: "9 ms", region: "lhr" },
  { ts: "12:42:11.214", key: "fwks_pk_kRm…9p", status: "ratelimited", lat: "6 ms", region: "iad" },
  { ts: "12:42:10.987", key: "fwks_pk_4Aj…q2", status: "valid", lat: "10 ms", region: "iad" },
  { ts: "12:42:10.812", key: "fwks_pk_eL2…wB", status: "valid", lat: "12 ms", region: "syd" },
  { ts: "12:42:10.601", key: "fwks_pk_8jn…qK", status: "expired", lat: "7 ms", region: "iad" },
  { ts: "12:42:10.401", key: "fwks_pk_xQz…7m", status: "valid", lat: "11 ms", region: "iad" },
];

function LiveVerifications() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13.5px] font-medium">Live verifications</h3>
          <div className="mt-0.5 font-mono text-[10.5px] text-fg-muted">
            real-time tail · last 8
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-green">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          live
        </span>
      </div>
      <div className="divide-y divide-line">
        {LIVE_VERIFICATIONS.map((v, i) => {
          const tone =
            v.status === "valid"
              ? "text-green border-green/30 bg-green/[0.06]"
              : v.status === "ratelimited"
                ? "text-amber border-amber/30 bg-amber/[0.06]"
                : "text-red border-red/30 bg-red/[0.06]";
          return (
            <div
              key={i}
              className="grid grid-cols-[125px_1fr_92px_60px_36px] items-center gap-3 px-5 py-2.5 font-mono text-[11px]"
            >
              <span className="text-fg-dim">{v.ts}</span>
              <span className="truncate text-fg">{v.key}</span>
              <span
                className={`inline-flex justify-self-start rounded-full border px-2 py-px text-[9.5px] uppercase tracking-wider ${tone}`}
              >
                {v.status}
              </span>
              <span className="mono-num text-right text-fg-muted">{v.lat}</span>
              <span className="text-right text-fg-dim">{v.region}</span>
            </div>
          );
        })}
      </div>
      <div className="border-t border-line px-5 py-3 text-right">
        <a href="#" className="text-[11.5px] text-cyan hover:underline">
          View full event log →
        </a>
      </div>
    </div>
  );
}

/* =========================================================================
   YOUR APIS
   ========================================================================= */

function YourApis() {
  const apis = [
    {
      name: "production-api",
      env: "production",
      envTone: "green" as const,
      keys: 98,
      reqs: "2.1M",
      p99: "11ms",
    },
    {
      name: "staging-api",
      env: "staging",
      envTone: "amber" as const,
      keys: 32,
      reqs: "186k",
      p99: "9ms",
    },
    {
      name: "edge-internal",
      env: "internal",
      envTone: "cyan" as const,
      keys: 12,
      reqs: "43k",
      p99: "6ms",
    },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <h3 className="text-[13.5px] font-medium">Your APIs</h3>
        <a href="#" className="text-[11.5px] text-cyan hover:underline">
          Manage →
        </a>
      </div>
      <ul className="divide-y divide-line">
        {apis.map((a) => (
          <li key={a.name} className="flex items-center justify-between gap-4 px-5 py-3.5">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-medium">{a.name}</span>
                <span
                  className={`rounded-full border px-2 py-px font-mono text-[9.5px] uppercase tracking-wider ${
                    a.envTone === "green"
                      ? "border-green/30 bg-green/[0.06] text-green"
                      : a.envTone === "amber"
                        ? "border-amber/30 bg-amber/[0.06] text-amber"
                        : "border-cyan/30 bg-cyan/[0.06] text-cyan"
                  }`}
                >
                  {a.env}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-3 font-mono text-[10.5px] text-fg-muted">
                <span>
                  <span className="text-fg">{a.keys}</span> keys
                </span>
                <span className="text-fg-dim">·</span>
                <span>
                  <span className="text-fg">{a.reqs}</span> reqs / 24h
                </span>
                <span className="text-fg-dim">·</span>
                <span>
                  p99 <span className="text-fg">{a.p99}</span>
                </span>
              </div>
            </div>
            <a href="#" className="text-[12px] text-fg-muted hover:text-fg">
              Manage →
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =========================================================================
   RECENT KEYS
   ========================================================================= */

const RECENT_KEYS: {
  prefix: string;
  name: string;
  identity: string;
  reqs: string;
  used: string;
  expires: string;
  status: "active" | "disabled" | "expired";
}[] = [
  {
    prefix: "fwks_pk_4Aj•••q2",
    name: "production · server",
    identity: "team@fireworks.ai",
    reqs: "1.2M",
    used: "2s ago",
    expires: "—",
    status: "active",
  },
  {
    prefix: "fwks_pk_xQz•••7m",
    name: "edge · cf worker",
    identity: "edge-deployer",
    reqs: "842k",
    used: "12s ago",
    expires: "—",
    status: "active",
  },
  {
    prefix: "fwks_pk_T1f•••aD",
    name: "ci · prod-deploy",
    identity: "ci@fireworks.ai",
    reqs: "31k",
    used: "8m ago",
    expires: "Aug 12, 2026",
    status: "active",
  },
  {
    prefix: "fwks_pk_kRm•••9p",
    name: "rate-test",
    identity: "ci@fireworks.ai",
    reqs: "3.8k",
    used: "32m ago",
    expires: "May 14, 2026",
    status: "active",
  },
  {
    prefix: "fwks_pk_eL2•••wB",
    name: "syd · regional cache",
    identity: "edge-deployer",
    reqs: "11k",
    used: "1h ago",
    expires: "—",
    status: "active",
  },
  {
    prefix: "fwks_pk_8jn•••qK",
    name: "demo · expired",
    identity: "demo@fireworks.ai",
    reqs: "0",
    used: "yesterday",
    expires: "Apr 30, 2026",
    status: "expired",
  },
  {
    prefix: "fwks_pk_p7L•••rN",
    name: "internal · debugger",
    identity: "perkinsjr-eng",
    reqs: "2.4k",
    used: "2h ago",
    expires: "—",
    status: "disabled",
  },
  {
    prefix: "fwks_pk_aH3•••gZ",
    name: "support-tools",
    identity: "support@fireworks.ai",
    reqs: "189",
    used: "3h ago",
    expires: "Jul 02, 2026",
    status: "active",
  },
  {
    prefix: "fwks_pk_uV8•••xM",
    name: "mobile-ios",
    identity: "fwks-mobile",
    reqs: "52k",
    used: "now",
    expires: "—",
    status: "active",
  },
  {
    prefix: "fwks_pk_zJ4•••pQ",
    name: "mobile-android",
    identity: "fwks-mobile",
    reqs: "47k",
    used: "now",
    expires: "—",
    status: "active",
  },
  {
    prefix: "fwks_pk_oM9•••vS",
    name: "billing-webhook",
    identity: "system",
    reqs: "6",
    used: "4h ago",
    expires: "—",
    status: "active",
  },
  {
    prefix: "fwks_pk_dC2•••bF",
    name: "legacy · soft-deprecated",
    identity: "team@fireworks.ai",
    reqs: "342",
    used: "2d ago",
    expires: "Jun 15, 2026",
    status: "disabled",
  },
];

function RecentKeys() {
  return (
    <section className="mt-6">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
          Recent keys
        </h2>
        <a href="#" className="text-[11.5px] text-cyan hover:underline">
          View all (142) →
        </a>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead className="border-b border-line bg-surface-2 text-fg-muted">
              <tr>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Key
                </th>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Name
                </th>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Identity
                </th>
                <th className="px-4 py-2.5 text-right font-mono text-[10px] font-medium uppercase tracking-wider">
                  Reqs · 24h
                </th>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Last used
                </th>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Expires
                </th>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {RECENT_KEYS.map((k) => (
                <tr
                  key={k.prefix}
                  className="border-t border-line text-[12.5px] hover:bg-surface-2"
                >
                  <td className="px-4 py-2.5 font-mono text-[11.5px] text-fg">
                    {k.prefix}
                  </td>
                  <td className="px-4 py-2.5 text-fg">{k.name}</td>
                  <td className="px-4 py-2.5 text-fg-muted">{k.identity}</td>
                  <td className="mono-num px-4 py-2.5 text-right tabular-nums text-fg-muted">
                    {k.reqs}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[11px] text-fg-muted">
                    {k.used}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[11px] text-fg-muted">
                    {k.expires}
                  </td>
                  <td className="px-4 py-2.5">
                    <KeyStatus status={k.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function KeyStatus({ status }: { status: "active" | "disabled" | "expired" }) {
  const cfg = {
    active: { label: "Active", cls: "border-green/30 bg-green/[0.06] text-green", dot: "bg-green" },
    disabled: {
      label: "Disabled",
      cls: "border-line-strong bg-surface-2 text-fg-muted",
      dot: "bg-fg-dim",
    },
    expired: { label: "Expired", cls: "border-red/30 bg-red/[0.06] text-red", dot: "bg-red" },
  } as const;
  const c = cfg[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${c.cls}`}
    >
      <span className={`size-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}

/* =========================================================================
   USAGE CHART
   ========================================================================= */

function UsageChart() {
  // 30-day, 3-series usage chart
  const days = 30;
  const series = [
    { name: "production-api", color: "var(--color-cyan)" },
    { name: "staging-api", color: "var(--color-purple)" },
    { name: "edge-internal", color: "var(--color-green)" },
  ];

  // generate stacked daily values
  const values = Array.from({ length: days }, (_, i) => {
    const a = 60 + Math.abs(Math.sin(i * 0.6)) * 25 + i * 0.6;
    const b = 12 + Math.abs(Math.cos(i * 0.7)) * 6 + i * 0.1;
    const c = 4 + Math.abs(Math.sin(i * 1.1)) * 2;
    return [a, b, c];
  });

  const stacked = values.map((v) => v[0] + v[1] + v[2]);
  const max = 120;
  const planLimit = 100;

  const w = 800;
  const h = 200;
  const xOf = (i: number) => (i / (days - 1)) * w;
  const yOf = (v: number) => h - (v / max) * h;

  // build cumulative paths per series for stacking
  const stackedAt = (i: number, depth: number) =>
    values[i].slice(0, depth + 1).reduce((s, x) => s + x, 0);

  const areaPath = (depth: number) => {
    const top = values.map((_, i) => `${xOf(i)},${yOf(stackedAt(i, depth))}`);
    const bottom = values
      .map((_, i) => {
        const below = depth === 0 ? 0 : stackedAt(i, depth - 1);
        return `${xOf(i)},${yOf(below)}`;
      })
      .reverse();
    return `M${top.join(" L")} L${bottom.join(" L")} Z`;
  };

  // projection
  const last = stacked[stacked.length - 1];
  const projection = `M${xOf(days - 1)},${yOf(last)} L${xOf(days - 1) + 80},${yOf(
    last + 18,
  )} L${xOf(days - 1) + 160},${yOf(last + 32)}`;

  return (
    <section className="mt-8">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
            Usage · last 30 days
          </h2>
          <div className="mt-1 font-mono text-[11px] text-fg-muted">
            Plan limit <span className="text-fg">10M</span> verifications · projected end of
            period <span className="text-cyan">~9.4M</span>
          </div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10.5px] text-fg-muted">
          {series.map((s) => (
            <span key={s.name} className="inline-flex items-center gap-1.5">
              <span
                className="size-2 rounded-full"
                style={{ background: s.color }}
              />
              {s.name}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5">
            <span className="h-px w-3 border-t border-dashed border-cyan" />
            projection
          </span>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface px-5 py-5">
        <svg viewBox={`0 0 ${w + 180} ${h + 30}`} className="w-full">
          {/* horizontal grid */}
          {[0.25, 0.5, 0.75].map((p) => (
            <line
              key={p}
              x1={0}
              x2={w + 180}
              y1={h - p * h}
              y2={h - p * h}
              stroke="var(--color-line)"
              strokeWidth="1"
            />
          ))}
          {/* plan limit line */}
          <line
            x1={0}
            x2={w + 180}
            y1={yOf(planLimit)}
            y2={yOf(planLimit)}
            stroke="var(--color-amber)"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.6"
          />
          <text
            x={w + 178}
            y={yOf(planLimit) - 4}
            textAnchor="end"
            className="fill-amber font-mono"
            fontSize="9"
          >
            plan limit
          </text>
          {/* stacked areas */}
          {series.map((s, depth) => (
            <path key={s.name} d={areaPath(depth)} fill={s.color} opacity="0.5" />
          ))}
          {/* current period highlight on last 7 days */}
          <rect
            x={xOf(days - 7)}
            y={0}
            width={xOf(days - 1) - xOf(days - 7)}
            height={h}
            fill="var(--color-fg)"
            opacity="0.04"
          />
          {/* projection */}
          <path
            d={projection}
            stroke="var(--color-cyan)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            fill="none"
          />
          <circle
            cx={xOf(days - 1) + 160}
            cy={yOf(last + 32)}
            r="3"
            fill="var(--color-cyan)"
          />
          {/* x ticks */}
          {[0, 7, 14, 21, 29].map((i) => (
            <text
              key={i}
              x={xOf(i)}
              y={h + 18}
              textAnchor="middle"
              className="fill-fg-dim font-mono"
              fontSize="9"
            >
              {`d-${days - 1 - i}`}
            </text>
          ))}
        </svg>
      </div>
    </section>
  );
}

/* =========================================================================
   BILLING SNAPSHOT
   ========================================================================= */

function BillingSnapshot() {
  const breakdown = [
    { label: "Verifications · 4.2M", amount: "$840" },
    { label: "KV operations · 2.1M", amount: "$210" },
    { label: "Audit log storage · 18 GB", amount: "$54" },
    { label: "Enterprise base", amount: "$180" },
  ];
  return (
    <section className="mt-8">
      <Eyebrow text="Billing" right="Period · Apr 1 → May 1" />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-surface px-5 py-5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            Spend breakdown · this period
          </div>
          <ul className="mt-3 divide-y divide-line">
            {breakdown.map((b) => (
              <li key={b.label} className="flex items-center justify-between py-2.5">
                <span className="text-[13px] text-fg">{b.label}</span>
                <span className="mono-num text-[13px] font-medium text-fg">{b.amount}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <span className="text-[13px] font-medium">Subtotal</span>
            <span className="mono-num text-[18px] font-semibold tracking-tight">
              $1,284
            </span>
          </div>
          <div className="mt-2 font-mono text-[11px] text-fg-muted">
            Tax estimated separately at invoice time.
          </div>
        </div>
        <div className="bg-surface px-5 py-5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            Next invoice
          </div>
          <div className="mono-num mt-2 text-[28px] font-semibold leading-none tracking-tight">
            $1,412
          </div>
          <div className="mt-1.5 font-mono text-[11px] text-fg-muted">
            Estimated · invoice in <span className="text-fg">8 days</span>
          </div>
          <div className="mt-4 rounded-md border border-cyan/30 bg-cyan/[0.05] px-3 py-2.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-cyan">
              Plan
            </div>
            <div className="mt-1 text-[13px] font-medium">Enterprise · $1,000/mo + usage</div>
            <div className="mt-1 font-mono text-[10.5px] text-fg-muted">
              Renews Jul 14, 2026
            </div>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-md border border-fg bg-fg px-3 py-2 text-[12.5px] font-semibold text-canvas hover:bg-fg/90"
            >
              Open billing portal
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[12.5px] font-medium text-fg hover:bg-surface-2"
            >
              Upgrade or downgrade
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   NOTIFICATIONS
   ========================================================================= */

function Notifications() {
  const items = [
    {
      tone: "amber" as const,
      title: "Quota usage at 47%",
      body: "You're tracking ~9.4M of your 10M plan limit by month-end. Consider upgrading to avoid throttling.",
      cta: "Upgrade",
    },
    {
      tone: "cyan" as const,
      title: "New region available · ap-south-1",
      body: "Mumbai is live. Enable in Settings → Data residency to start serving traffic from there.",
      cta: "Enable",
    },
    {
      tone: "purple" as const,
      title: "Your DPA expires in 14 months",
      body: "Auto-renews unless you opt out. We'll email you 30 days before renewal.",
      cta: "Review",
    },
  ];
  return (
    <section className="mt-8">
      <Eyebrow text="Notifications" right="3 unread" />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {items.map((n) => {
          const ring =
            n.tone === "amber"
              ? "border-amber/30 bg-amber/[0.04]"
              : n.tone === "cyan"
                ? "border-cyan/30 bg-cyan/[0.04]"
                : "border-purple/30 bg-purple/[0.04]";
          const accent =
            n.tone === "amber"
              ? "text-amber"
              : n.tone === "cyan"
                ? "text-cyan"
                : "text-purple";
          return (
            <div
              key={n.title}
              className={`flex flex-col rounded-xl border p-4 ${ring}`}
            >
              <div className={`font-mono text-[10px] uppercase tracking-wider ${accent}`}>
                Notification
              </div>
              <div className="mt-2 text-[13.5px] font-medium">{n.title}</div>
              <p className="mt-1.5 flex-1 text-[12.5px] leading-relaxed text-fg-muted">
                {n.body}
              </p>
              <button
                type="button"
                className={`mt-3 inline-flex items-center gap-1.5 self-start rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium ${accent} hover:bg-surface-2`}
              >
                {n.cta}
                <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M7.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 1 1-1.06-1.06L9.69 8.5H3.75a.75.75 0 0 1 0-1.5h5.94L7.22 5.28a.75.75 0 0 1 0-1.06Z" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   HELP & RESOURCES
   ========================================================================= */

function HelpResources() {
  const cards = [
    {
      label: "Docs",
      desc: "API reference, guides and SDKs",
      href: "https://unkey.com/docs",
      tone: "cyan",
    },
    {
      label: "Community Slack",
      desc: "Chat with the team and other builders",
      href: "#",
      tone: "purple",
    },
    {
      label: "Status page",
      desc: "Live availability and incidents",
      to: "/status",
      tone: "green",
    },
    {
      label: "Contact support",
      desc: "Enterprise plans · 1h response SLA",
      href: "mailto:support@unkey.com",
      tone: "amber",
    },
  ] as const;
  return (
    <section className="mt-8">
      <Eyebrow text="Help & resources" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const inner = (
            <>
              <div
                className={`font-mono text-[10px] uppercase tracking-wider ${
                  c.tone === "cyan"
                    ? "text-cyan"
                    : c.tone === "purple"
                      ? "text-purple"
                      : c.tone === "green"
                        ? "text-green"
                        : "text-amber"
                }`}
              >
                {c.label}
              </div>
              <p className="mt-2 text-[12.5px] text-fg-muted">{c.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-fg">
                Open
                <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M7.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 1 1-1.06-1.06L9.69 8.5H3.75a.75.75 0 0 1 0-1.5h5.94L7.22 5.28a.75.75 0 0 1 0-1.06Z" />
                </svg>
              </span>
            </>
          );
          const cls =
            "rounded-xl border border-line bg-surface px-4 py-4 hover:border-line-strong hover:bg-surface-2";
          return "to" in c ? (
            <Link key={c.label} to={c.to} className={cls}>
              {inner}
            </Link>
          ) : (
            <a key={c.label} href={c.href} className={cls}>
              {inner}
            </a>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   WORKSPACE SETTINGS PREVIEW
   ========================================================================= */

function WorkspaceSettings() {
  const items = [
    {
      label: "Members",
      value: "4 members · 1 admin",
      icon: "users",
      tone: "fg",
    },
    {
      label: "Roles",
      value: "Owner · Admin · Developer · Viewer",
      icon: "shield",
      tone: "fg",
    },
    { label: "SSO", value: "Okta connected · SAML 2.0", icon: "lock", tone: "green" },
    { label: "API tokens", value: "3 tokens · 0 expired", icon: "key", tone: "fg" },
    { label: "Webhooks", value: "2 endpoints · all healthy", icon: "hook", tone: "fg" },
    {
      label: "Data residency",
      value: "us-east-1 · iad1",
      icon: "globe",
      tone: "cyan",
    },
    {
      label: "Account deletion",
      value: "Permanent · 30-day soft delete first",
      icon: "trash",
      tone: "red",
    },
  ];
  return (
    <section className="mt-8">
      <Eyebrow text="Workspace settings" right="quick access" />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {items.map((s, i) => (
          <a
            key={s.label}
            href="#"
            className={`flex items-center gap-4 px-5 py-3.5 hover:bg-surface-2 ${
              i === 0 ? "" : "border-t border-line"
            }`}
          >
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-md border border-line-strong bg-surface-2 ${
                s.tone === "cyan"
                  ? "text-cyan"
                  : s.tone === "green"
                    ? "text-green"
                    : s.tone === "red"
                      ? "text-red"
                      : "text-fg-muted"
              }`}
            >
              <SettingIcon kind={s.icon} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium">{s.label}</div>
              <div className="font-mono text-[11px] text-fg-muted">{s.value}</div>
            </div>
            <span className="text-fg-dim">→</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function SettingIcon({ kind }: { kind: string }) {
  const c = {
    width: "14",
    height: "14",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.4",
  } as const;
  switch (kind) {
    case "users":
      return (
        <svg {...c}>
          <circle cx="6" cy="6" r="2.5" />
          <path d="M2 13c0-2.5 2-4 4-4s4 1.5 4 4" />
          <path d="M11 9c1.7 0 3 1.3 3 3v1" />
          <circle cx="11" cy="6" r="1.7" />
        </svg>
      );
    case "shield":
      return (
        <svg {...c}>
          <path d="M8 1.5l5.5 1.8v4.4c0 3.4-2.4 5.6-5.5 6.7-3.1-1.1-5.5-3.3-5.5-6.7V3.3L8 1.5Z" />
        </svg>
      );
    case "lock":
      return (
        <svg {...c}>
          <rect x="3" y="7" width="10" height="7" rx="1" />
          <path d="M5 7V5a3 3 0 0 1 6 0v2" />
        </svg>
      );
    case "key":
      return (
        <svg {...c}>
          <circle cx="11" cy="6" r="3" />
          <path d="M9 8 3 14M5 12l2 2" />
        </svg>
      );
    case "hook":
      return (
        <svg {...c}>
          <path d="M6 12c0 1.5 1 2.5 2.5 2.5h3c2 0 3.5-1.5 3.5-3.5s-1.5-3.5-3.5-3.5" />
          <circle cx="4" cy="6" r="1.5" />
          <path d="M5 7l3 3" />
        </svg>
      );
    case "globe":
      return (
        <svg {...c}>
          <circle cx="8" cy="8" r="6" />
          <path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12" />
        </svg>
      );
    case "trash":
      return (
        <svg {...c}>
          <path d="M3 5h10M6 3h4v2H6V3ZM4.5 5l.5 9h6l.5-9" />
        </svg>
      );
    default:
      return <svg {...c}><circle cx="8" cy="8" r="3" /></svg>;
  }
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function PortalFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1280px] px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              aria-label="unkey"
              className="flex h-[18px] items-center text-fg-muted"
            >
              <UnkeyLogo />
            </Link>
            <span className="font-mono text-[11px] text-fg-dim">© 2026 Unkey, Inc.</span>
          </div>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-fg-muted">
            <a href="#" className="hover:text-fg">
              Terms
            </a>
            <a href="#" className="hover:text-fg">
              Privacy
            </a>
            <Link to="/trust" className="hover:text-fg">
              Trust
            </Link>
            <Link to="/status" className="hover:text-fg">
              Status
            </Link>
            <a href="#" className="hover:text-fg">
              Docs
            </a>
            <a href="#" className="hover:text-fg">
              Sign out
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================================
   SHARED
   ========================================================================= */

function Eyebrow({ text, right }: { text: string; right?: string }) {
  return (
    <div className="mb-3 flex items-end justify-between">
      <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
        {text}
      </h2>
      {right && <span className="font-mono text-[10px] text-fg-dim">{right}</span>}
    </div>
  );
}
