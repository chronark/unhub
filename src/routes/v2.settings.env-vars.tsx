import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/env-vars")({
  component: EnvVarsPage,
});

function EnvVarsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-14 py-2">
      <Header />
      <Insight />
      <VarsSection />
      <BulkSection />
      <DeploysSection />
      <PoliciesSection />
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">{children}</div>
  );
}

function Header() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Settings · secrets</Eyebrow>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <h1 className="text-[28px] font-semibold leading-[1.05] tracking-tight">Environment variables</h1>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            Workspace-wide configuration for runtime, build, and integrations &mdash; encrypted at rest and audited on read.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Pull .env</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Add variable</button>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-10 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
        <Stat k="Total vars" v="47" />
        <Stat k="Encrypted" v="12" sub="of 47" />
        <Stat k="Environments" v="3" sub="prod · preview · dev" />
        <Stat k="Expiring soon" v="1" sub="VAULT_TOKEN · 6d" tone="amber" />
      </dl>
    </section>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub?: string; tone?: "amber" }) {
  const valueClass = tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">{k}</dt>
      <dd className={`mono-num text-[24px] font-semibold leading-none tracking-tight ${valueClass}`}>{v}</dd>
      {sub && <div className="font-mono text-[11px] text-fg-dim">{sub}</div>}
    </div>
  );
}

function Insight() {
  return (
    <section className="flex flex-col gap-4 rounded-xl border border-amber/30 bg-amber/[0.04] px-6 py-5">
      <Eyebrow>Heads up</Eyebrow>
      <div className="flex flex-col gap-2">
        <p className="text-[18px] font-medium leading-snug tracking-tight text-fg">
          <span className="font-mono text-[16px] text-amber">VAULT_TOKEN</span> auto-disables in <span className="mono-num text-amber">6 days</span>.
        </p>
        <p className="text-[14px] leading-relaxed text-fg-muted">
          Production deploys will fail once it crosses stage four of the rotation policy. Rotate it now, or extend the secret expiry default below.
        </p>
      </div>
      <div className="flex gap-2">
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">Rotate now</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] font-medium hover:bg-surface-2">View policy</button>
      </div>
    </section>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex gap-1">
        {[["Production", "32", true], ["Preview", "28"], ["Development", "24"], ["All", "47"]].map(([l, n, a]) => (
          <a
            key={l as string}
            href="#"
            className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-[13px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
          >
            {l}
            <span className="font-mono text-[11px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by key &middot; regex supported
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[11px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="text-[13px] text-fg-muted hover:text-fg">Type</a>
      <a href="#" className="text-[13px] text-fg-muted hover:text-fg">Source</a>
      <a href="#" className="text-[13px] text-fg-muted hover:text-fg">Sort</a>
    </div>
  );
}

type Env = "prod" | "preview" | "dev";

type Var = {
  key: string;
  value: string;
  type: "plain" | "encrypted";
  envs: Env[];
  source: string;
  by: string;
  byInitial: string;
  when: string;
  warn?: boolean;
  rotated?: string;
};

const VARS: Var[] = [
  { key: "DATABASE_URL", value: "●●●●●●●", type: "encrypted", envs: ["prod", "preview", "dev"], source: "manual", by: "chronark", byInitial: "C", when: "2d" },
  { key: "STRIPE_SECRET_KEY", value: "●●●●●●●", type: "encrypted", envs: ["prod"], source: "synced from Stripe", by: "stripe-bot", byInitial: "$", when: "12h" },
  { key: "STRIPE_PUBLISHABLE_KEY", value: "pk_live_51LpZ8nFx72mV…", type: "plain", envs: ["prod", "preview", "dev"], source: "synced from Stripe", by: "stripe-bot", byInitial: "$", when: "12h" },
  { key: "REDIS_URL", value: "●●●●●●●", type: "encrypted", envs: ["prod", "preview", "dev"], source: "synced from Upstash", by: "upstash-bot", byInitial: "U", when: "4d" },
  { key: "JWT_SECRET", value: "●●●●●●●", type: "encrypted", envs: ["prod"], source: "manual · rotated", by: "andreas", byInitial: "A", when: "9d", rotated: "rotated 9d ago" },
  { key: "NODE_ENV", value: "production", type: "plain", envs: ["prod"], source: "manual", by: "chronark", byInitial: "C", when: "32d" },
  { key: "LOG_LEVEL", value: "info", type: "plain", envs: ["prod", "preview", "dev"], source: "manual", by: "andreas", byInitial: "A", when: "14d" },
  { key: "SENTRY_DSN", value: "●●●●●●●", type: "encrypted", envs: ["prod", "preview", "dev"], source: "synced from Sentry", by: "sentry-bot", byInitial: "S", when: "32d" },
  { key: "FEATURE_FLAGS", value: "{\"newAuth\":true,\"v2Drains\":false}", type: "plain", envs: ["prod", "preview"], source: "manual", by: "max", byInitial: "M", when: "6h" },
  { key: "AWS_ACCESS_KEY_ID", value: "●●●●●●●", type: "encrypted", envs: ["prod"], source: "synced from AWS SM", by: "aws-sync", byInitial: "A", when: "21d" },
  { key: "AWS_SECRET_ACCESS_KEY", value: "●●●●●●●", type: "encrypted", envs: ["prod"], source: "synced from AWS SM", by: "aws-sync", byInitial: "A", when: "21d", rotated: "rotated 14d ago" },
  { key: "CLICKHOUSE_URL", value: "●●●●●●●", type: "encrypted", envs: ["prod", "preview"], source: "manual", by: "chronark", byInitial: "C", when: "84d" },
  { key: "KAFKA_BROKERS", value: "kafka-0.fly.dev:9092,kafka-1.fly.dev:9092", type: "plain", envs: ["prod", "preview"], source: "manual", by: "chronark", byInitial: "C", when: "84d" },
  { key: "VAULT_TOKEN", value: "●●●●●●●", type: "encrypted", envs: ["prod"], source: "manual · expiring", by: "ops-bot", byInitial: "O", when: "84d", warn: true },
  { key: "OPENAI_API_KEY", value: "●●●●●●●", type: "encrypted", envs: ["prod", "preview", "dev"], source: "manual", by: "andreas", byInitial: "A", when: "12d" },
  { key: "RESEND_API_KEY", value: "●●●●●●●", type: "encrypted", envs: ["prod", "preview"], source: "synced from Vercel", by: "vercel-sync", byInitial: "▲", when: "8d" },
  { key: "POSTHOG_KEY", value: "phc_8nR2TqWfPa9d…", type: "plain", envs: ["prod", "preview", "dev"], source: "manual", by: "andreas", byInitial: "A", when: "60d" },
  { key: "GITHUB_APP_PRIVATE_KEY", value: "●●●●●●●", type: "encrypted", envs: ["prod"], source: "manual", by: "chronark", byInitial: "C", when: "120d" },
];

function VarsSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Eyebrow>Variables</Eyebrow>
        <h2 className="text-[20px] font-semibold leading-tight tracking-tight">All keys across environments</h2>
        <p className="text-[13px] text-fg-muted">Click any key to reveal, edit, or rotate. Encrypted values require step-up MFA.</p>
      </div>

      <FilterBar />

      <VarsTable />
    </section>
  );
}

function VarsTable() {
  return (
    <div>
      <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1.6fr)_120px_140px_120px] items-end gap-6 border-b border-line px-1 pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
        <span>Key</span>
        <span>Value</span>
        <span>Environments</span>
        <span>Updated</span>
        <span className="text-right">Actions</span>
      </div>
      {VARS.map((v) => <VarRow key={v.key} v={v} />)}
      <div className="mt-6 flex items-center justify-between text-[13px] text-fg-muted">
        <span>Showing <span className="text-fg">{VARS.length}</span> of 47</span>
        <div className="flex items-center gap-4 font-mono text-[12px]">
          <a href="#" className="text-fg-dim hover:text-fg">Prev</a>
          <span className="mono-num text-fg">1 / 3</span>
          <a href="#" className="text-fg-muted hover:text-fg">Next</a>
        </div>
      </div>
    </div>
  );
}

function VarRow({ v }: { v: Var }) {
  const enc = v.type === "encrypted";
  return (
    <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1.6fr)_120px_140px_120px] items-center gap-6 border-b border-line px-1 py-4 text-[13px] hover:bg-surface-2/50">
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate font-mono text-[14px] text-fg">{v.key}</span>
          {enc && <span className="font-mono text-[11px] text-purple">enc</span>}
        </div>
        <div className="truncate font-mono text-[11px] text-fg-dim">{v.source}</div>
      </div>

      <div className="flex min-w-0 items-center gap-2">
        <code className={`min-w-0 truncate font-mono text-[12px] ${enc ? "text-fg-muted" : "text-fg"}`}>{v.value}</code>
        {v.warn && <span className="shrink-0 rounded-sm bg-amber/15 px-1.5 py-px font-mono text-[11px] text-amber">expiring 6d</span>}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(["prod", "preview", "dev"] as Env[]).map((e) => {
          const on = v.envs.includes(e);
          if (!on) return <span key={e} className="font-mono text-[11px] text-fg-dim/60 line-through">{e}</span>;
          const tone =
            e === "prod" ? "text-cyan" :
            e === "preview" ? "text-fg" :
            "text-fg-muted";
          return <span key={e} className={`font-mono text-[11px] ${tone}`}>{e}</span>;
        })}
      </div>

      <div className="flex min-w-0 items-center gap-2 font-mono text-[12px] text-fg-muted">
        <span className="grid size-4 shrink-0 place-items-center rounded-full bg-line-strong text-[10px] text-fg">{v.byInitial}</span>
        <span className="truncate">{v.when}</span>
      </div>

      <div className="flex items-center justify-end gap-3 font-mono text-[12px]">
        <button className="text-fg-muted hover:text-fg">Edit</button>
        <button className="text-fg-muted hover:text-fg">Rotate</button>
        <button className="text-red/80 hover:text-red">Delete</button>
      </div>
    </div>
  );
}

function BulkSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Eyebrow>Bulk transfer</Eyebrow>
        <h2 className="text-[20px] font-semibold leading-tight tracking-tight">Move env vars between providers</h2>
        <p className="text-[13px] text-fg-muted">Paste a .env to import, or push to Vercel, AWS, GCP, Upstash, 1Password, and Doppler. Secrets stay encrypted in transit.</p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <ImportPane />
        <ExportPane />
      </div>
    </section>
  );
}

function ImportPane() {
  return (
    <div className="flex flex-col gap-4">
      <Eyebrow>Import</Eyebrow>
      <textarea
        className="w-full rounded-md border border-line bg-surface p-3 font-mono text-[12px] text-fg placeholder:text-fg-dim"
        rows={6}
        placeholder={`# paste a .env file here\nDATABASE_URL=postgres://...\nSTRIPE_SECRET_KEY=sk_live_...\nLOG_LEVEL=info`}
      />
      <div className="flex flex-wrap items-center gap-3">
        <select className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-[12px]">
          <option>target · production</option>
          <option>preview</option>
          <option>development</option>
          <option>all environments</option>
        </select>
        <label className="flex items-center gap-2 text-[12px] text-fg-muted">
          <input type="checkbox" defaultChecked className="size-3 rounded border-line-strong" />
          encrypt secrets
        </label>
        <button className="ml-auto rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">Parse &amp; import</button>
      </div>

      <div className="flex flex-col gap-3 pt-2">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">or pull from</div>
        <div className="flex flex-wrap gap-2">
          {[
            ["▲", "Vercel", "#000000"],
            ["A", "AWS Secrets Manager", "#FF9900"],
            ["G", "GCP Secret Manager", "#4285F4"],
            ["U", "Upstash", "#00E9A3"],
            ["1P", "1Password", "#0572EC"],
            ["D", "Doppler", "#3D2D8C"],
          ].map(([i, l, bg]) => (
            <button key={l} className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-2.5 py-1.5 text-[12px] hover:bg-surface-2">
              <span className="grid size-3.5 place-items-center rounded-sm font-mono text-[9px] font-semibold text-white" style={{ background: bg }}>{i}</span>
              {l}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExportPane() {
  const items = [
    { f: ".env file", desc: "Secrets are zeroed in plaintext, replaced with <encrypted>" },
    { f: ".env.local with secrets", desc: "Decrypt at export · audited · requires step-up MFA" },
    { f: "JSON · {key:value}", desc: "Useful for runtime injection or local scripts" },
    { f: "Sync to Vercel project", desc: "Push to chronark/api · Production environment" },
    { f: "Sync to AWS Secrets Manager", desc: "Namespace unkey/prod/* · last sync 14h ago" },
  ];
  return (
    <div className="flex flex-col gap-4">
      <Eyebrow>Export</Eyebrow>
      <div className="flex flex-col">
        {items.map((e, i) => (
          <button key={e.f} className={`flex items-center justify-between gap-4 py-3 text-left hover:text-fg ${i !== 0 ? "border-t border-line" : ""}`}>
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-medium text-fg">{e.f}</div>
              <div className="mt-1 truncate text-[12px] text-fg-muted">{e.desc}</div>
            </div>
            <span className="font-mono text-[14px] text-fg-dim">&rarr;</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function DeploysSection() {
  const deploys = [
    { d: "edge-fra1-2842", env: "prod", refs: 18, ago: "12m", ok: true },
    { d: "edge-iad1-2841", env: "prod", refs: 18, ago: "12m", ok: true },
    { d: "preview-pr-218", env: "preview", refs: 14, ago: "2h", ok: true },
    { d: "preview-pr-217", env: "preview", refs: 14, ago: "5h", ok: true },
    { d: "edge-iad1-2818", env: "prod", refs: 17, ago: "1d", ok: false },
  ];

  const stats: Array<{ k: string; v: string; warn?: boolean }> = [
    { k: "Encrypted", v: "12 / 47" },
    { k: "Prod-only", v: "9" },
    { k: "Auto-synced", v: "8" },
    { k: "Never rotated", v: "3", warn: true },
    { k: "Missing in dev", v: "11" },
  ];

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Eyebrow>Usage · last 7 days</Eyebrow>
        <h2 className="text-[20px] font-semibold leading-tight tracking-tight">Used by deploys</h2>
        <p className="text-[13px] text-fg-muted">
          Most-referenced: <span className="font-mono text-fg">DATABASE_URL</span> &middot; 47&times; &nbsp; · &nbsp;
          Least: <span className="font-mono text-fg">VAULT_TOKEN</span> &middot; 1&times;
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
        <div className="flex flex-col">
          {deploys.map((d, i) => (
            <div key={d.d} className={`flex items-center justify-between gap-4 py-3 ${i !== 0 ? "border-t border-line" : ""}`}>
              <div className="flex min-w-0 items-center gap-3">
                <span className={`size-1.5 rounded-full ${d.ok ? "bg-green" : "bg-red"}`} />
                <span className="truncate font-mono text-[13px] text-fg">{d.d}</span>
                <span className="font-mono text-[11px] text-fg-dim">{d.env} &middot; {d.ago} ago</span>
              </div>
              <span className="mono-num shrink-0 font-mono text-[12px] text-fg-muted">{d.refs} refs</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <Eyebrow>Quick stats</Eyebrow>
          <dl className="flex flex-col">
            {stats.map((s, i) => (
              <div key={s.k} className={`flex items-baseline justify-between gap-2 py-2.5 text-[13px] ${i !== 0 ? "border-t border-line" : ""}`}>
                <dt className="text-fg-muted">{s.k}</dt>
                <dd className={`mono-num font-mono ${s.warn ? "text-amber" : "text-fg"}`}>{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function PoliciesSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <Eyebrow>Policies</Eyebrow>
          <h2 className="text-[20px] font-semibold leading-tight tracking-tight">Audit &amp; rotation defaults</h2>
          <p className="text-[13px] text-fg-muted">Workspace-wide defaults for secret hygiene. Each policy applies to encrypted vars unless overridden.</p>
        </div>
        <button className="shrink-0 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] font-medium hover:bg-surface-2">Edit</button>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        <ExpiryPane />
        <RotationPane />
        <AccessPane />
      </div>
    </section>
  );
}

function ExpiryPane() {
  const opts: Array<[string, boolean]> = [
    ["never", false],
    ["30 days", false],
    ["90 days", true],
    ["180 days", false],
    ["custom", false],
  ];
  return (
    <div className="flex flex-col gap-4">
      <Eyebrow>Default secret expiry</Eyebrow>
      <div className="flex flex-col">
        {opts.map(([l, on], i) => (
          <label key={l} className={`flex items-center gap-3 py-2.5 text-[13px] ${i !== 0 ? "border-t border-line" : ""} ${on ? "text-fg" : "text-fg-muted"}`}>
            <span className={`size-3 rounded-full border ${on ? "border-fg bg-fg" : "border-line-strong"}`} />
            <span className="font-medium">{l}</span>
            {on && <span className="ml-auto font-mono text-[11px] text-fg-dim">default</span>}
          </label>
        ))}
      </div>
    </div>
  );
}

function RotationPane() {
  return (
    <div className="flex flex-col gap-4">
      <Eyebrow>Force-rotation timeline</Eyebrow>
      <div className="flex flex-col">
        <Stage day="0d" desc="Created &middot; usable" tone="ok" />
        <Stage day="60d" desc="Warn in dashboard" tone="ok" />
        <Stage day="75d" desc="Email reminder to owner" tone="ok" />
        <Stage day="90d" desc="Must rotate &middot; pages on-call" tone="warn" />
        <Stage day="100d" desc="Auto-disable &middot; deploys fail" tone="bad" />
      </div>
    </div>
  );
}

function AccessPane() {
  const roles = [
    { role: "owner", n: 1, can: true },
    { role: "admin", n: 2, can: true },
    { role: "developer", n: 5, can: false },
    { role: "billing", n: 1, can: false },
    { role: "viewer", n: 4, can: false },
    { role: "ci-runner", n: "—" as string | number, can: true, note: "scoped to prod-only" as string | undefined },
  ];

  return (
    <div className="flex flex-col gap-4">
      <Eyebrow>Who can read encrypted vars</Eyebrow>
      <div className="flex flex-col">
        {roles.map((r, i) => (
          <div key={r.role} className={`flex items-center justify-between gap-3 py-2.5 text-[13px] ${i !== 0 ? "border-t border-line" : ""}`}>
            <div className="flex min-w-0 items-center gap-3">
              <span className={`size-1.5 rounded-full ${r.can ? "bg-green" : "bg-fg-dim"}`} />
              <span className="font-mono text-fg">{r.role}</span>
              <span className="font-mono text-[11px] text-fg-dim">{r.n}</span>
            </div>
            <div className="flex min-w-0 items-center gap-2 text-right">
              <span className={`font-mono text-[11px] uppercase tracking-[0.14em] ${r.can ? "text-green" : "text-fg-dim"}`}>
                {r.can ? "allow" : "deny"}
              </span>
              {r.note && <span className="truncate font-mono text-[11px] text-fg-muted">&middot; {r.note}</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2 border-t border-line pt-4 font-mono text-[12px]">
        <div className="flex items-center justify-between text-fg-muted">
          <span>Step-up MFA on read</span>
          <span className="text-green">Required</span>
        </div>
        <div className="flex items-center justify-between text-fg-muted">
          <span>Each read is audit-logged</span>
          <span className="text-green">Always</span>
        </div>
      </div>
    </div>
  );
}

function Stage({ day, desc, tone }: { day: string; desc: string; tone: "ok" | "warn" | "bad" }) {
  const c = tone === "ok" ? "text-fg" : tone === "warn" ? "text-amber" : "text-red";
  const dot = tone === "ok" ? "bg-fg-dim" : tone === "warn" ? "bg-amber" : "bg-red";
  return (
    <div className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0 first:pt-0">
      <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
      <span className="mono-num w-12 shrink-0 font-mono text-[12px] text-fg-muted">{day}</span>
      <span className={`truncate font-mono text-[12px] ${c}`} dangerouslySetInnerHTML={{ __html: desc }} />
    </div>
  );
}
