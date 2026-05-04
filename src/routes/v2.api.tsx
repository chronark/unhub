import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/api")({
  component: ApiDetail,
});

function ApiDetail() {
  return (
    <div className="mx-auto max-w-[1200px] px-2 py-6">
      <Header />
      <Hero />
      <Stats />
      <KeysSection />
    </div>
  );
}

function Header() {
  return (
    <section className="mb-12">
      <div className="mb-3 flex items-center gap-2 text-[11px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span>APIs</span>
      </div>
      <div className="flex items-start justify-between gap-8">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">production-api</h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-green/25 bg-green/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-green">
              <span className="size-1.5 rounded-full bg-green" />
              live
            </span>
          </div>
          <p className="mt-3 max-w-[640px] text-[15px] leading-relaxed text-fg-muted">
            The primary public API serving 2,847 active keys across customer integrations.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Settings</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Create key</button>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-fg-muted">
        <span><span className="text-fg-dim">id</span> <span className="text-fg">api_4xKf2pNm9bQrSw</span></span>
        <span><span className="text-fg-dim">prefix</span> <span className="text-fg">unkey_live_</span></span>
        <span><span className="text-fg-dim">byte length</span> <span className="text-fg mono-num">24</span></span>
        <span><span className="text-fg-dim">created</span> <span className="text-fg">Mar 12, 2026</span></span>
        <span><span className="text-fg-dim">by</span> <span className="text-fg">chronark</span></span>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="mb-12">
      <div className="mb-4 font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">Last 24 hours</div>
      <div className="rounded-2xl border border-line bg-surface p-8">
        <div className="flex items-end justify-between gap-8">
          <div>
            <div className="text-[13px] text-fg-muted">Verifications</div>
            <div className="mono-num mt-2 text-[56px] font-semibold leading-none tracking-tighter text-fg">12.4M</div>
            <div className="mono-num mt-3 inline-flex items-center gap-2 text-[13px] text-green">
              <span>+8.0%</span>
              <span className="text-fg-dim">vs previous 24h</span>
            </div>
          </div>
          <svg className="h-24 w-[420px] max-w-[55%]" viewBox="0 0 420 96" preserveAspectRatio="none">
            <defs>
              <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-fg)" stopOpacity="0.18" />
                <stop offset="100%" stopColor="var(--color-fg)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,72 L30,68 L60,70 L90,62 L120,55 L150,58 L180,48 L210,42 L240,46 L270,36 L300,28 L330,32 L360,22 L390,16 L420,12 L420,96 L0,96 Z"
              fill="url(#heroGrad)"
            />
            <path
              d="M0,72 L30,68 L60,70 L90,62 L120,55 L150,58 L180,48 L210,42 L240,46 L270,36 L300,28 L330,32 L360,22 L390,16 L420,12"
              fill="none"
              stroke="var(--color-fg)"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="mb-14">
      <div className="mb-4 font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">Health</div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <Stat label="Active keys" value="2,847" delta="+12 today" tone="green" />
        <Stat label="Ratelimit hits" value="28.4k" delta="0.23% of total" tone="amber" />
        <Stat label="Errors" value="1,247" delta="0.01% error rate" tone="muted" />
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  delta,
  tone,
}: {
  label: string;
  value: string;
  delta: string;
  tone: "green" | "amber" | "muted";
}) {
  const toneCls =
    tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg-muted";
  return (
    <div className="bg-surface px-7 py-7">
      <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mono-num mt-3 text-[32px] font-semibold leading-none tracking-tighter text-fg">{value}</div>
      <div className={`mono-num mt-3 text-[13px] ${toneCls}`}>{delta}</div>
    </div>
  );
}

function KeysSection() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">Keys</div>
          <h2 className="mt-1 text-[20px] font-semibold tracking-tight">Recent activity</h2>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">View all 2,847 keys</a>
      </div>
      <FilterBar />
      <KeysTable />
    </section>
  );
}

function FilterBar() {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <div className="flex gap-1 rounded-md border border-line bg-surface p-[3px]">
        {([
          ["Active", "2,847", true],
          ["Expired", "412", false],
          ["Revoked", "128", false],
        ] as const).map(([l, n, a]) => (
          <a
            key={l}
            href="#"
            className={`inline-flex items-center gap-2 rounded px-3 py-1 text-[12px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
          >
            {l}
            <span className="mono-num font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] text-fg-muted">
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-fg-dim"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        Search keys
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
    </div>
  );
}

const KEYS = [
  { id: "k_3xQv9LpZ8nFx72mV", identity: "fireworks-ai", customer: "Fireworks", meta: "machine_id=node-32 · region=us-east-1", lastUsed: "now", req: "412k", rl: "5k/m", expiry: "—", status: "active" as const },
  { id: "k_8nR2TqWfPa9dKp3", identity: "cal.com", customer: "Cal.com", meta: "tenant=enterprise · plan=growth", lastUsed: "now", req: "284k", rl: "5k/m", expiry: "—", status: "active" as const },
  { id: "k_4mKfJa6Bv2Lh8Yn", identity: "midday", customer: "Midday", meta: "tenant=startup · plan=starter", lastUsed: "1m", req: "84k", rl: "1k/m", expiry: "in 8 days", status: "active" as const, warn: true },
  { id: "k_2pLwSm9aQ4nMxBr", identity: "—", customer: "—", meta: "internal · machine=migrator-01", lastUsed: "26m", req: "12.4k", rl: "100/m", expiry: "—", status: "ratelimited" as const },
  { id: "k_7zJmRb1xYqWp4Ns", identity: "papermark", customer: "Papermark", meta: "—", lastUsed: "1h", req: "8.2k", rl: "2k/m", expiry: "—", status: "active" as const, leaked: true },
  { id: "k_5xVnPlKj4tBhWf2", identity: "dub", customer: "Dub", meta: "tenant=enterprise · plan=team", lastUsed: "1h", req: "12k", rl: "5k/m", expiry: "—", status: "active" as const },
  { id: "k_9wQrKn3vMa8Tx6L", identity: "mintlify", customer: "Mintlify", meta: "—", lastUsed: "2h", req: "21k", rl: "5k/m", expiry: "—", status: "active" as const },
  { id: "k_6kGhFs2rPx5Db1Q", identity: "midday", customer: "Midday", meta: "tenant=enterprise", lastUsed: "3h", req: "47k", rl: "5k/m", expiry: "—", status: "active" as const },
  { id: "k_1aBcDeFgHi2Jk3L", identity: "fireworks-ai", customer: "Fireworks", meta: "machine_id=node-12", lastUsed: "yesterday", req: "0", rl: "5k/m", expiry: "in 3 days", status: "active" as const, warn: true },
  { id: "k_old_test_xx_42a", identity: "—", customer: "—", meta: "test/staging", lastUsed: "2 weeks ago", req: "0", rl: "100/m", expiry: "—", status: "stale" as const },
  { id: "k_4mfJa6BvqRBeAsN", identity: "formbricks", customer: "Formbricks", meta: "—", lastUsed: "3d", req: "312", rl: "1k/m", expiry: "—", status: "active" as const },
  { id: "k_revoked_old_3xz", identity: "—", customer: "—", meta: "—", lastUsed: "30d", req: "—", rl: "—", expiry: "revoked", status: "revoked" as const },
];

function KeysTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid grid-cols-[1.6fr_1fr_100px_100px_100px] gap-6 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <span>Key</span>
        <span>Identity</span>
        <span className="text-right">Req / 24h</span>
        <span className="text-right">Last used</span>
        <span className="text-right">Status</span>
      </div>
      {KEYS.map((k) => (
        <KeyRow key={k.id} k={k} />
      ))}
      <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[12px] text-fg-muted">
        <span>
          Showing <span className="text-fg">12</span> of <span className="mono-num">2,847</span>
        </span>
        <div className="flex items-center gap-1">
          <a href="#" className="rounded px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">Prev</a>
          <span className="mono-num font-mono text-[11px] text-fg-dim">1 / 238</span>
          <a href="#" className="rounded px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">Next</a>
        </div>
      </div>
    </div>
  );
}

function KeyRow({ k }: { k: (typeof KEYS)[number] }) {
  const statusTone =
    k.status === "active"
      ? { dot: "bg-green", text: "text-fg-muted" }
      : k.status === "ratelimited"
        ? { dot: "bg-amber", text: "text-amber" }
        : k.status === "revoked"
          ? { dot: "bg-fg-dim", text: "text-fg-dim" }
          : { dot: "bg-fg-dim", text: "text-fg-dim" };

  return (
    <Link
      to="/v2/key"
      className="grid grid-cols-[1.6fr_1fr_100px_100px_100px] items-center gap-6 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="truncate font-mono text-[12px] text-fg">{k.id}</span>
          {k.leaked && (
            <span className="rounded border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">
              leaked
            </span>
          )}
          {k.warn && !k.leaked && (
            <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">
              expires
            </span>
          )}
        </div>
        <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">{k.meta}</div>
      </div>
      <div className="min-w-0">
        <div className="truncate text-fg">{k.identity}</div>
        <div className="truncate text-[11px] text-fg-dim">{k.customer}</div>
      </div>
      <span className="mono-num text-right text-fg">{k.req}</span>
      <span className="mono-num text-right font-mono text-[12px] text-fg-muted">{k.lastUsed}</span>
      <span className={`inline-flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-wider ${statusTone.text}`}>
        <span className={`size-1.5 rounded-full ${statusTone.dot}`} />
        {k.status}
      </span>
    </Link>
  );
}
