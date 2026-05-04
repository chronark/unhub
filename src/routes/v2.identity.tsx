import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/identity")({
  component: IdentityProfile,
});

function IdentityProfile() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <UsageSection />
      <KeysSection />
      <ActivitySection />
      <DetailsSection />
    </div>
  );
}

function Header() {
  return (
    <section>
      <div className="mb-6 flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span>Identities</span>
      </div>
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">fireworks-ai</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Enterprise customer running production AI inference across 142 keys. Healthy traffic, no anomalies, approaching plan limit.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-fg-muted">
            <span className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg">id_2x8Nm9pQrSt4Vw</span>
            <span>Enterprise plan</span>
            <span className="text-fg-dim">·</span>
            <span>Joined Jan 14, 2026</span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">View in CRM</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Issue key</button>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section>
      <div className="mb-5 font-mono text-[11px] uppercase tracking-wider text-fg-muted">At a glance</div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        <div className="bg-surface px-7 py-8">
          <div className="text-[13px] text-fg-muted">Quota used this period</div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="mono-num text-[36px] font-semibold tracking-tighter text-amber">78</span>
            <span className="text-[18px] font-normal text-fg-muted">%</span>
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-amber" style={{ width: "78%" }} />
          </div>
          <div className="mt-3 mono-num text-[13px] text-fg-muted">2.34M of 3M · 22 days into period</div>
        </div>
        <div className="bg-surface px-7 py-8">
          <div className="text-[13px] text-fg-muted">Verifications · 24h</div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="mono-num text-[36px] font-semibold tracking-tighter">2.13</span>
            <span className="text-[18px] font-normal text-fg-muted">M</span>
          </div>
          <div className="mt-4 mono-num text-[13px] text-green">+8.2% vs prev 24h</div>
          <div className="mt-1 mono-num text-[13px] text-fg-muted">98% via production-api</div>
        </div>
        <div className="bg-surface px-7 py-8">
          <div className="text-[13px] text-fg-muted">Spend · 30 days</div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="mono-num text-[36px] font-semibold tracking-tighter">$483</span>
            <span className="text-[18px] font-normal text-fg-muted">.21</span>
          </div>
          <div className="mt-4 mono-num text-[13px] text-green">+12% MoM</div>
          <div className="mt-1 mono-num text-[13px] text-fg-muted">Est. period end · $612</div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-fg-muted">
        <span><span className="mono-num text-fg">142</span> keys total · <span className="mono-num text-fg">12</span> active · <span className="mono-num text-amber">14</span> ratelimited</span>
        <span>Risk score <span className="mono-num text-fg">24/100</span> · no anomalies</span>
      </div>
    </section>
  );
}

function UsageSection() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Usage</div>
          <h2 className="mt-1.5 text-[18px] font-medium">Verifications by API</h2>
        </div>
        <div className="flex gap-4 font-mono text-[11px] text-fg-muted">
          <span className="flex items-center gap-1.5"><span className="inline-block size-2 rounded-sm bg-fg" />production-api</span>
          <span className="flex items-center gap-1.5"><span className="inline-block size-2 rounded-sm bg-fg-muted" />sdk-issued</span>
        </div>
      </div>
      <div className="rounded-2xl border border-line bg-surface p-6">
        <svg className="h-[220px] w-full" viewBox="0 0 600 200" preserveAspectRatio="none">
          {[30, 75, 120, 165].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
          <text x="32" y="34" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">3M</text>
          <text x="32" y="79" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">2M</text>
          <text x="32" y="124" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">1M</text>
          <path d="M40,170 L100,168 L160,168 L220,166 L280,164 L340,162 L400,160 L460,158 L520,156 L600,154 L600,180 L40,180 Z" fill="rgba(161,161,170,0.18)" />
          <path d="M40,160 L100,148 L160,138 L220,128 L280,118 L340,102 L400,88 L460,72 L520,58 L600,42 L600,180 L40,180 Z" fill="rgba(250,250,250,0.06)" />
          <path d="M40,160 L100,148 L160,138 L220,128 L280,118 L340,102 L400,88 L460,72 L520,58 L600,42" fill="none" stroke="var(--color-fg)" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M40,170 L100,168 L160,168 L220,166 L280,164 L340,162 L400,160 L460,158 L520,156 L600,154" fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M40,30 L600,30" stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
          <text x="595" y="24" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-amber)">3M plan limit</text>
        </svg>
      </div>
    </section>
  );
}

const KEYS = [
  { id: "k_3xQv9Lp…", machine: "node-32 · us-east-1", req: "412k", lastUsed: "now", state: "active" },
  { id: "k_8nR2Tq…", machine: "node-12 · us-east-1", req: "284k", lastUsed: "1m", state: "active" },
  { id: "k_9wQrKn…", machine: "node-09 · eu-west-1", req: "184k", lastUsed: "2m", state: "active" },
  { id: "k_4mKfJa…", machine: "node-14 · us-east-1", req: "98k", lastUsed: "5m", state: "active" },
  { id: "k_7zJmRb…", machine: "node-22 · ap-south-1", req: "68k", lastUsed: "12m", state: "active" },
  { id: "k_5xVnPl…", machine: "node-17 · eu-west-1", req: "42k", lastUsed: "1h", state: "active" },
  { id: "k_1aBcDe…", machine: "training · us-east-1", req: "0", lastUsed: "3d", state: "stale" },
];

function KeysSection() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Keys</div>
          <h2 className="mt-1.5 text-[18px] font-medium">Top traffic · 142 issued</h2>
        </div>
        <Link to="/v2/api" className="text-[13px] text-fg-muted hover:text-fg">View all</Link>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_140px_100px] items-center gap-4 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Key</span>
          <span className="text-right">Requests</span>
          <span className="text-right">Last used</span>
        </div>
        {KEYS.map((k) => (
          <Link
            key={k.id}
            to="/v2/key"
            className="grid grid-cols-[1fr_140px_100px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className={`size-1.5 shrink-0 rounded-full ${k.state === "stale" ? "bg-fg-dim" : "bg-green"}`} />
              <div className="min-w-0">
                <div className="font-mono text-[13px] text-fg">{k.id}</div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-fg-muted">{k.machine}</div>
              </div>
            </div>
            <span className="mono-num text-right text-[14px] text-fg">{k.req}</span>
            <span className="font-mono text-right text-[12px] text-fg-muted">{k.lastUsed}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ActivitySection() {
  const events = [
    { ts: "10:42", body: <>verified key <code className="font-mono text-[12px] text-fg">k_3xQv9Lp…</code> on <code className="font-mono text-[12px] text-fg">production-api</code> from <code className="font-mono text-[12px]">iad1</code></>, repeat: "412 verifications in last hour" },
    { ts: "09:14", body: <>upgraded plan <span className="text-fg">starter to enterprise</span> · quota <span className="text-fg">100k to 3M</span></>, by: "perkinsjr" },
    { ts: "yesterday", body: <>created key <Link to="/v2/key" className="font-mono text-[12px] text-fg hover:underline">k_3xQv9Lp…</Link> via API · <code className="font-mono text-[12px]">node-32 us-east-1</code></> },
    { ts: "yesterday", body: <>ratelimit <span className="text-amber">spike</span> on <code className="font-mono text-[12px]">k_2pLwSm…</code> · 412 hits in 1m</> },
    { ts: "2d ago", body: <>auto-rotated stale key <code className="font-mono text-[12px]">k_old_2pLw…</code> after 30d unused</> },
  ];
  return (
    <section>
      <div className="mb-5">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Activity</div>
        <h2 className="mt-1.5 text-[18px] font-medium">Recent events</h2>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {events.map((e, i) => (
          <div key={i} className={`grid grid-cols-[100px_1fr] gap-6 px-6 py-5 text-[13px] ${i > 0 ? "border-t border-line" : ""}`}>
            <span className="font-mono text-[12px] text-fg-dim mono-num">{e.ts}</span>
            <div>
              <div className="text-fg-muted leading-relaxed">{e.body}</div>
              {e.repeat && <div className="mt-1.5 font-mono text-[11px] text-fg-dim">{e.repeat}</div>}
              {e.by && <div className="mt-1.5 font-mono text-[11px] text-fg-dim">by {e.by}</div>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function DetailsSection() {
  return (
    <section>
      <div className="mb-5">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Details</div>
        <h2 className="mt-1.5 text-[18px] font-medium">Plan, regions & integrations</h2>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <DetailBox eyebrow="Plan & billing" right={<a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">Manage</a>}>
          <div className="space-y-3 text-[13px]">
            <Row label="Plan" value="Enterprise" />
            <Row label="Quota" value="3M / month" />
            <Row label="Overage rate" value="$0.20 / 1k" />
            <Row label="MTD spend" value="$483.21" />
            <Row label="Estimated period end" value="$612" emphasis />
          </div>
        </DetailBox>

        <DetailBox eyebrow="Geographic distribution">
          <div className="space-y-3">
            {[
              ["us-east-1", "iad", 68],
              ["eu-west-1", "lhr", 22],
              ["ap-south-1", "bom", 8],
              ["sa-east-1", "gru", 2],
            ].map(([n, , p]) => (
              <div key={n as string} className="flex items-center gap-4 text-[13px]">
                <span className="font-mono text-[12px] text-fg w-24 shrink-0">{n as string}</span>
                <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-fg-muted" style={{ width: `${p as number}%` }} />
                </span>
                <span className="mono-num w-10 text-right text-[12px] text-fg-muted">{p as number}%</span>
              </div>
            ))}
          </div>
        </DetailBox>

        <DetailBox eyebrow="Top APIs">
          <div className="space-y-3 text-[13px]">
            {[
              ["production-api", "2.09M", 98],
              ["sdk-issued", "42k", 2],
            ].map(([n, v, p]) => (
              <div key={n as string} className="flex items-center justify-between">
                <span className="font-mono text-[13px] text-fg">{n as string}</span>
                <span className="font-mono text-[12px] text-fg-muted">
                  {v as string} <span className="text-fg-dim">· {p as number}%</span>
                </span>
              </div>
            ))}
          </div>
        </DetailBox>

        <DetailBox eyebrow="Webhooks">
          <div className="space-y-3 text-[13px]">
            {[
              ["key.created", "delivering", "green"],
              ["key.revoked", "delivering", "green"],
              ["ratelimit.exceeded", "delivering", "green"],
              ["identity.quota_warn", "disabled", "dim"],
            ].map(([n, s, t]) => (
              <div key={n as string} className="flex items-center justify-between">
                <code className="font-mono text-[13px] text-fg">{n as string}</code>
                <span className={`font-mono text-[11px] uppercase tracking-wider ${t === "green" ? "text-green" : "text-fg-dim"}`}>
                  {s as string}
                </span>
              </div>
            ))}
          </div>
        </DetailBox>

        <DetailBox eyebrow="Tags" className="lg:col-span-2">
          <div className="flex flex-wrap gap-2">
            {["enterprise", "ai-inference", "production-cluster", "us-east", "eu-west", "high-volume"].map((t) => (
              <span key={t} className="pill">{t}</span>
            ))}
          </div>
        </DetailBox>
      </div>
    </section>
  );
}

function Row({ label, value, emphasis }: { label: string; value: string; emphasis?: boolean }) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-fg-muted">{label}</span>
      <span className={`font-mono text-[13px] ${emphasis ? "text-fg font-medium" : "text-fg"}`}>{value}</span>
    </div>
  );
}

function DetailBox({
  eyebrow,
  right,
  className,
  children,
}: {
  eyebrow: string;
  right?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`rounded-2xl border border-line bg-surface px-6 py-6 ${className ?? ""}`}>
      <div className="mb-5 flex items-center justify-between">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{eyebrow}</div>
        {right}
      </div>
      {children}
    </div>
  );
}
