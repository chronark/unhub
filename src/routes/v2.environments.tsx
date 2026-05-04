import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/environments")({
  component: EnvironmentsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function EnvironmentsPage() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      <Header />
      <Hero />
      <EnvironmentsSection />
      <PromotionFlowSection />
      <PromotionsSection />
      <PoliciesSection />
      <CustomEnvsSection />
    </div>
  );
}

/* =========================================================================
   EYEBROW
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center gap-2 text-[13px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Environments</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Environments</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Three protected environments and forty-seven preview environments. Promotion flows are
            healthy, with v2.0.132-rc1 ready to graduate from staging.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Promotion log
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New environment
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section className="flex flex-col gap-5">
      <Eyebrow>Now</Eyebrow>
      <div className="rounded-2xl border border-cyan/30 bg-cyan/[0.04] p-8 ring-1 ring-cyan/15">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-cyan" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan">
                Ready to promote
              </span>
            </div>
            <h2 className="font-mono text-[32px] font-semibold leading-tight tracking-tight text-fg">
              v2.0.132-rc1
            </h2>
            <p className="text-[15px] leading-relaxed text-fg-muted">
              Soaking on staging for 4m 32s with zero errors. Auto-promote to canary will fire when
              the soak window completes (5m + 0 errors).
            </p>
            <div className="mt-2 flex items-center gap-3">
              <button className="rounded-md border border-cyan bg-cyan/[0.1] px-4 py-2 text-[13px] font-semibold text-cyan hover:bg-cyan/15">
                Promote to canary
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:text-fg">
                Configure flow
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
            <HeroStat label="Production" value="Healthy" tone="green" sub="2,184 req/s · 5/5 regions" />
            <HeroStat label="Active previews" value="47" tone="cyan" sub="↑ 6 this week" />
            <HeroStat label="Stale previews" value="14" tone="amber" sub="≥30d · auto-clean queued" />
            <HeroStat label="Cost MTD" value="$1,847" sub="prod $1,412 · prev $312" />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "green" | "amber" | "cyan";
}) {
  const valueCls =
    tone === "green" ? "text-green"
      : tone === "amber" ? "text-amber"
      : tone === "cyan" ? "text-cyan"
      : "text-fg";
  return (
    <div className="flex flex-col gap-1.5 bg-surface px-5 py-5">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className={`mono-num text-[24px] font-semibold leading-none tracking-tight ${valueCls}`}>
        {value}
      </div>
      <div className="mono-num text-[12px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   ENVIRONMENT CARDS
   ========================================================================= */

type EnvCard = {
  id: "production" | "staging" | "canary";
  badgeText: string;
  badgeTone: "green" | "amber" | "purple";
  version: string;
  versionDim?: boolean;
  deployedAt: string;
  deployer: keyof typeof AV;
  rps: string;
  p99: string;
  errPct: string;
  errTone: "green" | "amber" | "red";
  instances: string;
  regions: { code: string; ok: "ok" | "amber" | "red" }[];
  promotionRule: string;
  autoPromote: "enabled" | "disabled";
  protections: string[];
  secrets: number;
  envVars: number;
  primary: string;
  primaryTone?: "fg" | "cyan" | "amber";
};

const ENVS: EnvCard[] = [
  {
    id: "production",
    badgeText: "Production",
    badgeTone: "green",
    version: "v2.0.131",
    deployedAt: "promoted 4h 12m ago",
    deployer: "chronark",
    rps: "2,184",
    p99: "42ms",
    errPct: "0.012%",
    errTone: "green",
    instances: "24",
    regions: [
      { code: "iad1", ok: "ok" },
      { code: "lhr1", ok: "ok" },
      { code: "bom1", ok: "ok" },
      { code: "gru1", ok: "ok" },
      { code: "sin1", ok: "ok" },
    ],
    promotionRule: "manual approval · 2 reviewers · runs in deploy window",
    autoPromote: "disabled",
    protections: ["Required reviewers: 2", "Locked during freeze window", "Requires status checks"],
    secrets: 47,
    envVars: 84,
    primary: "Open in deploys",
    primaryTone: "fg",
  },
  {
    id: "staging",
    badgeText: "Staging",
    badgeTone: "amber",
    version: "v2.0.132-rc1",
    versionDim: true,
    deployedAt: "deployed 4m 32s ago · soaking",
    deployer: "ga",
    rps: "184",
    p99: "38ms",
    errPct: "0.000%",
    errTone: "green",
    instances: "6",
    regions: [
      { code: "iad1", ok: "ok" },
      { code: "lhr1", ok: "ok" },
      { code: "bom1", ok: "ok" },
      { code: "gru1", ok: "ok" },
      { code: "sin1", ok: "amber" },
    ],
    promotionRule: "auto-promote staging → canary after 5min soak + 0 errors",
    autoPromote: "enabled",
    protections: ["Auto-promote on green soak", "Synthetic must pass"],
    secrets: 47,
    envVars: 82,
    primary: "Promote to canary",
    primaryTone: "cyan",
  },
  {
    id: "canary",
    badgeText: "Canary",
    badgeTone: "purple",
    version: "v2.0.131",
    deployedAt: "promoted 4h 06m ago · 10% slice",
    deployer: "perkinsjr",
    rps: "242",
    p99: "44ms",
    errPct: "0.018%",
    errTone: "amber",
    instances: "4",
    regions: [
      { code: "iad1", ok: "ok" },
      { code: "lhr1", ok: "ok" },
      { code: "bom1", ok: "amber" },
      { code: "gru1", ok: "ok" },
      { code: "sin1", ok: "ok" },
    ],
    promotionRule: "auto-promote canary 10% → 50% after 30min · zero error budget",
    autoPromote: "enabled",
    protections: ["On-call approval >10%", "Block during incident"],
    secrets: 47,
    envVars: 84,
    primary: "Rollback",
    primaryTone: "amber",
  },
];

function EnvironmentsSection() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Eyebrow>Protected environments</Eyebrow>
          <h2 className="text-[20px] font-semibold tracking-tight">Three stages, one promotion path</h2>
        </div>
        <div className="text-[13px] text-fg-muted">
          Production · Staging · Canary
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {ENVS.map((e) => (
          <EnvironmentCardEl key={e.id} e={e} />
        ))}
      </div>
    </section>
  );
}

function badgeCls(tone: "green" | "amber" | "purple") {
  if (tone === "green") return "border-green/30 bg-green/[0.08] text-green";
  if (tone === "amber") return "border-amber/30 bg-amber/[0.08] text-amber";
  return "border-purple/30 bg-purple/[0.08] text-purple";
}

function EnvironmentCardEl({ e }: { e: EnvCard }) {
  const errCls =
    e.errTone === "green" ? "text-green"
      : e.errTone === "amber" ? "text-amber"
      : "text-red";
  const primaryCls =
    e.primaryTone === "cyan" ? "border-cyan bg-cyan/[0.1] text-cyan hover:bg-cyan/15"
      : e.primaryTone === "amber" ? "border-amber/40 bg-amber/[0.08] text-amber hover:bg-amber/15"
      : "border-fg bg-fg text-canvas hover:bg-fg/90";
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-col gap-5 px-6 py-6">
        <span
          className={`inline-flex w-fit items-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${badgeCls(
            e.badgeTone,
          )}`}
        >
          {e.badgeText}
        </span>
        <div className="flex flex-col gap-2">
          <div
            className={`font-mono text-[28px] font-semibold leading-none tracking-tight ${
              e.versionDim ? "text-fg-muted" : "text-fg"
            }`}
          >
            {e.version}
          </div>
          <div className="flex items-center gap-2 text-[12px] text-fg-muted">
            <img
              src={AV[e.deployer]}
              alt=""
              className="size-4 rounded-full border border-white/10"
            />
            <span className="font-mono">{e.deployer}</span>
            <span className="text-fg-dim">·</span>
            <span>{e.deployedAt}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 border-t border-line">
        <CardStat label="req/s" value={e.rps} />
        <CardStat label="p99" value={e.p99} divider />
        <CardStat label="errors" value={e.errPct} valueCls={errCls} divider />
      </div>

      <div className="flex flex-col gap-2.5 border-t border-line px-6 py-5">
        <Eyebrow>Regions</Eyebrow>
        <div className="flex flex-wrap gap-1.5">
          {e.regions.map((r) => (
            <span
              key={r.code}
              className="inline-flex items-center gap-1.5 rounded border border-line bg-surface-2/60 px-2 py-1 font-mono text-[11px] text-fg-muted"
            >
              <span
                className={`size-1.5 rounded-full ${
                  r.ok === "ok" ? "bg-green" : r.ok === "amber" ? "bg-amber" : "bg-red"
                }`}
              />
              {r.code}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 border-t border-line px-6 py-5">
        <Eyebrow>Promotion rule</Eyebrow>
        <p className="text-[13px] leading-relaxed text-fg-muted">{e.promotionRule}</p>
        <div className="mt-1 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Auto-promote
          </span>
          <span
            className={`inline-flex items-center gap-2 ${
              e.autoPromote === "enabled" ? "text-green" : "text-fg-muted"
            }`}
          >
            <span
              className={`relative inline-block h-3 w-6 rounded-full ${
                e.autoPromote === "enabled" ? "bg-green/60" : "bg-line-strong"
              }`}
            >
              <span
                className={`absolute top-[1px] size-2.5 rounded-full bg-fg transition-all ${
                  e.autoPromote === "enabled" ? "left-[13px]" : "left-[1px]"
                }`}
              />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
              {e.autoPromote}
            </span>
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 border-t border-line px-6 py-5">
        <Eyebrow>Protections</Eyebrow>
        <ul className="flex flex-col gap-1.5 text-[13px] text-fg-muted">
          {e.protections.map((p) => (
            <li key={p} className="flex items-start gap-2">
              <span className="mt-1.5 size-1 shrink-0 rounded-full bg-fg-dim" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-2 border-t border-line">
        <Link
          to="/v2/secrets"
          className="flex flex-col gap-1 px-6 py-4 hover:bg-surface-2"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Linked secrets
          </span>
          <span className="mono-num text-[18px] font-semibold text-fg">{e.secrets}</span>
        </Link>
        <Link
          to="/v2/settings/env-vars"
          className="flex flex-col gap-1 border-l border-line px-6 py-4 hover:bg-surface-2"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Env vars
          </span>
          <span className="mono-num text-[18px] font-semibold text-fg">{e.envVars}</span>
        </Link>
      </div>

      <div className="mt-auto flex items-center gap-2 border-t border-line bg-surface-2/30 px-5 py-4">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] text-fg-muted hover:text-fg">
          Rollback
        </button>
        <Link
          to="/v2/deploys"
          className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] text-fg-muted hover:text-fg"
        >
          Open
        </Link>
        <button
          className={`ml-auto rounded-md border px-3.5 py-1.5 text-[12px] font-semibold ${primaryCls}`}
        >
          {e.primary}
        </button>
      </div>
    </div>
  );
}

function CardStat({
  label,
  value,
  valueCls = "text-fg",
  divider,
}: {
  label: string;
  value: string;
  valueCls?: string;
  divider?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-1.5 px-5 py-4 ${divider ? "border-l border-line" : ""}`}>
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className={`mono-num text-[18px] font-semibold tracking-tight ${valueCls}`}>{value}</div>
    </div>
  );
}

/* =========================================================================
   PROMOTION FLOW
   ========================================================================= */

function PromotionFlowSection() {
  const stages = [
    { id: "develop", label: "develop", x: 60 },
    { id: "staging", label: "staging", x: 260 },
    { id: "canary10", label: "canary 10%", x: 500 },
    { id: "canary50", label: "canary 50%", x: 740 },
    { id: "production", label: "production", x: 980 },
  ];
  const W = 1100;
  const H = 200;
  const Y = 110;
  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Eyebrow>Promotion flow</Eyebrow>
          <h2 className="text-[20px] font-semibold tracking-tight">
            v2.0.132-rc1 is at staging, two hops from production
          </h2>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
          Configure
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="relative overflow-x-auto bg-surface-2/20">
          <svg viewBox={`0 0 ${W} ${H}`} className="relative w-full" style={{ minWidth: 900 }}>
            <defs>
              <marker
                id="env-arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-dim)" />
              </marker>
              <marker
                id="env-arrow-cyan"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M0,0 L10,5 L0,10 z" fill="var(--color-cyan)" />
              </marker>
            </defs>

            {stages.slice(0, -1).map((s, i) => {
              const next = stages[i + 1];
              const ax = s.x + 80;
              const bx = next.x - 80;
              const isActive = i === 1;
              return (
                <g key={s.id}>
                  <line
                    x1={ax}
                    y1={Y}
                    x2={bx}
                    y2={Y}
                    stroke={isActive ? "var(--color-cyan)" : "var(--color-line-strong)"}
                    strokeWidth={isActive ? 2 : 1.4}
                    strokeDasharray={isActive ? "5 4" : undefined}
                    markerEnd={isActive ? "url(#env-arrow-cyan)" : "url(#env-arrow)"}
                  />
                </g>
              );
            })}

            {stages.map((s, i) => {
              const isCurrent = i === 1;
              const isProd = i === stages.length - 1;
              const isCanary = i === 2 || i === 3;
              const fill =
                isCurrent ? "color-mix(in srgb, var(--color-cyan) 12%, var(--color-surface))"
                  : isProd ? "color-mix(in srgb, var(--color-green) 10%, var(--color-surface))"
                  : isCanary ? "color-mix(in srgb, var(--color-purple) 8%, var(--color-surface))"
                  : "var(--color-surface)";
              const stroke =
                isCurrent ? "var(--color-cyan)"
                  : isProd ? "var(--color-green)"
                  : isCanary ? "var(--color-purple)"
                  : "var(--color-line-strong)";
              const labelColor =
                isCurrent ? "var(--color-cyan)"
                  : isProd ? "var(--color-green)"
                  : isCanary ? "var(--color-purple)"
                  : "var(--color-fg)";
              return (
                <g key={s.id}>
                  <rect
                    x={s.x - 80}
                    y={Y - 26}
                    width={160}
                    height={52}
                    rx={26}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isCurrent ? 1.8 : 1.2}
                  />
                  <text
                    x={s.x}
                    y={Y - 4}
                    textAnchor="middle"
                    fontSize="13"
                    fill={labelColor}
                    fontWeight="600"
                    className="font-mono"
                  >
                    {s.label}
                  </text>
                  <text
                    x={s.x}
                    y={Y + 12}
                    textAnchor="middle"
                    fontSize="9"
                    fill="var(--color-fg-muted)"
                    className="font-mono"
                  >
                    {isCurrent
                      ? "v2.0.132-rc1 · soaking 4m"
                      : isProd
                        ? "v2.0.131"
                        : isCanary
                          ? "v2.0.131"
                          : "main · 8c1f2"}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="grid grid-cols-1 border-t border-line sm:grid-cols-3">
          {[
            { label: "Median promote latency", value: "5m 42s", sub: "p99 14m" },
            { label: "Today's promotions", value: "12", sub: "1 rolled back" },
            { label: "Soak success rate", value: "98.4%", sub: "last 30 days" },
          ].map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-1.5 px-6 py-5 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0" : ""}`}
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
                {s.label}
              </div>
              <div className="mono-num text-[24px] font-semibold tracking-tight">{s.value}</div>
              <div className="font-mono text-[12px] text-fg-muted">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   RECENT PROMOTIONS
   ========================================================================= */

type Promotion = {
  ts: string;
  from: string;
  to: string;
  toneFrom: "muted" | "amber" | "purple" | "green";
  toneTo: "muted" | "amber" | "purple" | "green";
  version: string;
  who: keyof typeof AV;
  status: "succeeded" | "rolled-back" | "aborted";
  reason: string;
};

const PROMOTIONS: Promotion[] = [
  { ts: "12s ago", from: "develop", to: "staging", toneFrom: "muted", toneTo: "amber", version: "v2.0.132-rc1", who: "ga", status: "succeeded", reason: "auto · merge to main" },
  { ts: "4h 06m ago", from: "canary 10%", to: "canary 50%", toneFrom: "purple", toneTo: "purple", version: "v2.0.131", who: "perkinsjr", status: "succeeded", reason: "auto · soak passed (32m 04s)" },
  { ts: "4h 12m ago", from: "staging", to: "canary 10%", toneFrom: "amber", toneTo: "purple", version: "v2.0.131", who: "ga", status: "succeeded", reason: "auto · soak passed (8m 12s)" },
  { ts: "4h 38m ago", from: "develop", to: "staging", toneFrom: "muted", toneTo: "amber", version: "v2.0.131", who: "ga", status: "succeeded", reason: "auto · merge #5798" },
  { ts: "yesterday", from: "canary 50%", to: "production", toneFrom: "purple", toneTo: "green", version: "v2.0.130", who: "chronark", status: "succeeded", reason: "manual · approved by perkinsjr" },
  { ts: "yesterday", from: "staging", to: "canary 10%", toneFrom: "amber", toneTo: "purple", version: "v2.0.130-rc4", who: "ga", status: "succeeded", reason: "auto · soak passed" },
  { ts: "2d ago", from: "canary 10%", to: "production", toneFrom: "purple", toneTo: "green", version: "v2.0.129-hotfix", who: "ogzhan", status: "succeeded", reason: "manual · hotfix · CVE-2026-0142" },
  { ts: "2d ago", from: "canary 10%", to: "(rollback)", toneFrom: "purple", toneTo: "amber", version: "v2.0.129", who: "ga", status: "rolled-back", reason: "auto · err rate 1.4% > 0.1%" },
  { ts: "3d ago", from: "staging", to: "canary 10%", toneFrom: "amber", toneTo: "purple", version: "v2.0.129", who: "ga", status: "succeeded", reason: "auto · soak passed" },
  { ts: "3d ago", from: "develop", to: "staging", toneFrom: "muted", toneTo: "amber", version: "v2.0.129-rc2", who: "ga", status: "aborted", reason: "build failed · test step 4" },
  { ts: "4d ago", from: "canary 50%", to: "production", toneFrom: "purple", toneTo: "green", version: "v2.0.128", who: "chronark", status: "succeeded", reason: "manual · weekly cut" },
  { ts: "4d ago", from: "staging", to: "canary 10%", toneFrom: "amber", toneTo: "purple", version: "v2.0.128", who: "ga", status: "succeeded", reason: "auto · soak passed" },
];

const TONE_PILL: Record<"muted" | "amber" | "purple" | "green", string> = {
  muted: "border-line-strong bg-surface-2 text-fg-muted",
  amber: "border-amber/30 bg-amber/[0.06] text-amber",
  purple: "border-purple/30 bg-purple/[0.06] text-purple",
  green: "border-green/30 bg-green/[0.06] text-green",
};

function PromotionsSection() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Eyebrow>Recent promotions</Eyebrow>
          <h2 className="text-[20px] font-semibold tracking-tight">12 promotions in the last 7 days</h2>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
          View all 412 →
        </a>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[110px_1fr_160px_160px_140px] gap-4 border-b border-line bg-surface-2/40 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          <span>When</span>
          <span>Flow</span>
          <span>Version</span>
          <span>Who</span>
          <span>Status</span>
        </div>
        {PROMOTIONS.map((p, i) => (
          <PromotionRow key={i} p={p} />
        ))}
      </div>
    </section>
  );
}

function PromotionRow({ p }: { p: Promotion }) {
  const statusCls =
    p.status === "succeeded" ? "text-green"
      : p.status === "rolled-back" ? "text-amber"
      : "text-red";
  const dotCls =
    p.status === "succeeded" ? "bg-green"
      : p.status === "rolled-back" ? "bg-amber"
      : "bg-red";
  return (
    <div className="grid grid-cols-[110px_1fr_160px_160px_140px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2/40">
      <div className="flex flex-col gap-0.5">
        <span className="text-fg">{p.ts}</span>
        <span className="font-mono text-[11px] text-fg-dim">{p.reason}</span>
      </div>
      <span className="flex items-center gap-2 truncate">
        <span
          className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-[0.1em] ${TONE_PILL[p.toneFrom]}`}
        >
          {p.from}
        </span>
        <span className="text-fg-dim">→</span>
        <span
          className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-[0.1em] ${TONE_PILL[p.toneTo]}`}
        >
          {p.to}
        </span>
      </span>
      <span className="truncate font-mono text-[12px] text-fg">{p.version}</span>
      <span className="inline-flex items-center gap-2 truncate">
        <img src={AV[p.who]} alt="" className="size-5 rounded-full border border-white/10" />
        <span className="truncate text-fg-muted">{p.who}</span>
      </span>
      <span
        className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] ${statusCls}`}
      >
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        {p.status}
      </span>
    </div>
  );
}

/* =========================================================================
   POLICIES
   ========================================================================= */

type Policy = {
  title: string;
  rule: string;
  state: "active" | "triggered";
};

const POLICIES: Policy[] = [
  {
    title: "Friday deploy freeze",
    rule: "No deploys after 18:00 UTC Friday → Monday 09:00 UTC. Exemption requires VP approval.",
    state: "active",
  },
  {
    title: "Synthetic green required",
    rule: "Require synthetic check green for 5min before promote to canary or production.",
    state: "active",
  },
  {
    title: "On-call approval >10%",
    rule: "Require explicit approval from on-call engineer before exceeding canary 10%.",
    state: "active",
  },
  {
    title: "Block prod deploy during incident",
    rule: "Block any deploy to production while a SEV-1 or SEV-2 incident is open.",
    state: "triggered",
  },
];

function PoliciesSection() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Eyebrow>Environment policies</Eyebrow>
          <h2 className="text-[20px] font-semibold tracking-tight">
            Four guardrails enforced by the promotion controller
          </h2>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
          Edit policies →
        </a>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {POLICIES.map((p) => (
          <div
            key={p.title}
            className={`flex flex-col gap-3 rounded-xl border bg-surface px-6 py-5 ${
              p.state === "triggered" ? "border-red/35 ring-1 ring-red/15" : "border-line"
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full ${p.state === "triggered" ? "bg-red" : "bg-green"}`}
              />
              <span
                className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${
                  p.state === "triggered" ? "text-red" : "text-green"
                }`}
              >
                {p.state === "triggered" ? "Active · triggered" : "Active"}
              </span>
            </div>
            <div className="text-[16px] font-medium leading-snug text-fg">{p.title}</div>
            <p className="text-[13px] leading-relaxed text-fg-muted">{p.rule}</p>
            {p.state === "triggered" && (
              <div className="mt-1 rounded-md border border-red/30 bg-red/[0.05] px-3 py-2 font-mono text-[11px] text-red">
                Blocking auto-promote · SEV-2 INC-2026-0408 open
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   CUSTOM ENVS
   ========================================================================= */

type Custom = {
  name: string;
  tone: "cyan" | "amber" | "purple" | "muted";
  desc: string;
  ver: string;
  rps: string;
};

const CUSTOMS: Custom[] = [
  {
    name: "preview-base",
    tone: "muted",
    desc: "Baseline preview env · branched from main hourly",
    ver: "main · 4f12c",
    rps: "8",
  },
  {
    name: "demo",
    tone: "cyan",
    desc: "Sales demos · seeded data · resets at 00:00 UTC",
    ver: "v2.0.131",
    rps: "32",
  },
  {
    name: "sandbox",
    tone: "purple",
    desc: "Customer sandbox · per-tenant isolation",
    ver: "v2.0.131",
    rps: "412",
  },
  {
    name: "e2e-runner",
    tone: "amber",
    desc: "Always-live · runs e2e suite every 5min",
    ver: "main · 4f12c",
    rps: "—",
  },
];

function customDot(t: Custom["tone"]) {
  if (t === "cyan") return "bg-cyan";
  if (t === "amber") return "bg-amber";
  if (t === "purple") return "bg-purple";
  return "bg-fg-muted";
}

function CustomEnvsSection() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Eyebrow>Custom environments</Eyebrow>
          <h2 className="text-[20px] font-semibold tracking-tight">
            Four named envs outside the standard promote flow
          </h2>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
          Add custom
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {CUSTOMS.map((c) => (
          <div
            key={c.name}
            className="flex flex-col gap-4 rounded-xl border border-line bg-surface px-6 py-5"
          >
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${customDot(c.tone)}`} />
              <span className="font-mono text-[14px] font-semibold text-fg">{c.name}</span>
            </div>
            <p className="text-[13px] leading-relaxed text-fg-muted">{c.desc}</p>
            <div className="grid grid-cols-2 gap-6 border-t border-line pt-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
                  Version
                </span>
                <span className="mono-num text-[14px] text-fg">{c.ver}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
                  req/s
                </span>
                <span className="mono-num text-[14px] text-fg">{c.rps}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                to="/v2/deploys"
                className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg"
              >
                Open
              </Link>
              <a
                href="#"
                className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg"
              >
                Configure
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
