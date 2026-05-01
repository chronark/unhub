import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/env-vars")({
  component: EnvVarsPage,
});

function EnvVarsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <FilterBar />
      <VarsTable />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <BulkImportExport />
        <UsedByDeploys />
      </div>
      <AuditPanel />
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.1] tracking-tighter">Environment variables</h2>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="mono-num text-fg">47</span> vars</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num">12</span> secrets</span>
          <span className="text-fg-dim">·</span>
          <span>across <span className="mono-num">3</span> environments</span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber">1 expiring</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Pull · .env</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Add variable</button>
      </div>
    </section>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["Production", "32", true], ["Preview", "28"], ["Development", "24"], ["All", "47"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by key · regex supported
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Type · all</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Source · all</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Sort</a>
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

function VarsTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Variables</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">{VARS.length} of 47 · click to view value or edit</div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤴ Bulk import</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Export</button>
        </div>
      </div>
      <div className="grid grid-cols-[200px_1fr_90px_160px_180px_140px_110px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>key</span>
        <span>value</span>
        <span>type</span>
        <span>environments</span>
        <span>source</span>
        <span>updated</span>
        <span className="text-right">actions</span>
      </div>
      {VARS.map((v) => <VarRow key={v.key} v={v} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">{VARS.length}</strong> of 47 vars</span>
        <div className="flex gap-1">
          {["←", "1", "2", "3", "→"].map((p, i) => (
            <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

function VarRow({ v }: { v: Var }) {
  const enc = v.type === "encrypted";
  return (
    <div className={`grid grid-cols-[200px_1fr_90px_160px_180px_140px_110px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${v.warn ? "bg-amber/[0.02]" : ""}`}>
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="truncate font-mono text-[11px] text-fg">{v.key}</span>
        {v.warn && <span className="rounded border border-amber/30 bg-amber/[0.05] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-amber">expiring 6d</span>}
      </span>
      <span className="flex min-w-0 items-center gap-2">
        <code className={`min-w-0 truncate rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[10px] ${enc ? "text-fg-muted" : "text-fg"}`}>{v.value}</code>
        {enc && <button className="shrink-0 font-mono text-[10px] text-fg-muted hover:text-fg" title="Decrypt">👁</button>}
        <button className="shrink-0 font-mono text-[10px] text-fg-muted hover:text-fg" title="Copy">⧉</button>
      </span>
      <span>
        <span className={`inline-flex items-center gap-1 rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${enc ? "border-purple/30 bg-purple/[0.06] text-purple" : "border-line-strong bg-surface-2 text-fg-muted"}`}>
          {enc ? "encrypted" : "plain"}
        </span>
      </span>
      <span className="flex flex-wrap gap-1">
        {(["prod", "preview", "dev"] as Env[]).map((e) => {
          const on = v.envs.includes(e);
          const cls = on
            ? e === "prod" ? "border-cyan/40 bg-cyan/[0.08] text-cyan" :
              e === "preview" ? "border-line-strong bg-surface-2 text-fg" :
              "border-line-strong bg-surface-2 text-fg-muted"
            : "border-line bg-surface-2/40 text-fg-dim line-through";
          return (
            <span key={e} className={`rounded border px-1.5 py-px font-mono text-[10px] ${cls}`}>{e}</span>
          );
        })}
      </span>
      <span className="truncate font-mono text-[10px] text-fg-muted">{v.source}</span>
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="grid size-4 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[9px] text-fg">{v.byInitial}</span>
        <span className="truncate font-mono text-[10px] text-fg-muted">{v.by}</span>
        <span className="text-fg-dim">·</span>
        <span className="font-mono text-[10px] text-fg-dim">{v.when}</span>
      </span>
      <span className="flex items-center justify-end gap-1">
        <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">edit</button>
        <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">↻</button>
        <button className="rounded border border-red/30 bg-red/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-red hover:bg-red/15">×</button>
      </span>
    </div>
  );
}

function BulkImportExport() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Bulk import / export</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Move env vars between providers · safe for secrets</div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">import</div>
          <textarea
            className="w-full rounded-md border border-line-strong bg-surface-2 p-2.5 font-mono text-[11px] text-fg placeholder:text-fg-dim"
            rows={6}
            placeholder={`# paste a .env file here\nDATABASE_URL=postgres://...\nSTRIPE_SECRET_KEY=sk_live_...\nLOG_LEVEL=info`}
          />
          <div className="mt-2 flex items-center gap-2">
            <select className="rounded-md border border-line-strong bg-surface px-2 py-1 text-[11px]">
              <option>target · production</option>
              <option>preview</option>
              <option>development</option>
              <option>all environments</option>
            </select>
            <label className="flex items-center gap-1.5 text-[11px] text-fg-muted">
              <input type="checkbox" defaultChecked className="size-3 rounded border-line-strong" />
              encrypt secrets
            </label>
            <button className="ml-auto rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">Parse &amp; import</button>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[
              ["▲", "from Vercel", "#000000"],
              ["A", "from AWS Secrets Manager", "#FF9900"],
              ["G", "from GCP Secret Manager", "#4285F4"],
              ["U", "from Upstash", "#00E9A3"],
              ["1P", "from 1Password", "#0572EC"],
              ["D", "from Doppler", "#3D2D8C"],
            ].map(([i, l, bg]) => (
              <button key={l} className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2 py-1 text-[11px] hover:bg-surface-2">
                <span className="grid size-3.5 place-items-center rounded-sm font-mono text-[8px] font-semibold text-white" style={{ background: bg }}>{i}</span>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="p-5">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">export</div>
          <div className="flex flex-col gap-2">
            {[
              { f: ".env file", desc: "secrets are zeroed in plaintext, replaced with `<encrypted>`", icon: "📄" },
              { f: ".env.local · with secrets", desc: "decrypt at export · audited · requires step-up MFA", icon: "🔓" },
              { f: "JSON · {key:value}", desc: "useful for runtime injection or local scripts", icon: "{ }" },
              { f: "Sync to Vercel project", desc: "push to chronark/api · Production environment", icon: "▲" },
              { f: "Sync to AWS Secrets Manager", desc: "namespace unkey/prod/* · last sync 14h ago", icon: "A" },
            ].map((e) => (
              <button key={e.f} className="flex items-center gap-3 rounded-md border border-line bg-surface-2 px-3 py-2 text-left hover:border-line-strong">
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-line-strong font-mono text-[12px] text-fg">{e.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[12px] font-medium text-fg">{e.f}</div>
                  <div className="mt-0.5 truncate text-[10px] text-fg-muted">{e.desc}</div>
                </div>
                <span className="text-fg-dim">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function UsedByDeploys() {
  return (
    <aside className="flex flex-col gap-4">
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <h4 className="mb-3 flex items-center justify-between text-[12px] font-semibold">
          Used by deploys
          <span className="font-mono text-[10px] font-normal text-fg-dim">last 7 days</span>
        </h4>
        <div className="flex flex-col gap-2">
          {[
            { d: "edge-fra1-2842", env: "prod", refs: 18, ago: "12m", ok: true },
            { d: "edge-iad1-2841", env: "prod", refs: 18, ago: "12m", ok: true },
            { d: "preview-pr-218", env: "preview", refs: 14, ago: "2h", ok: true },
            { d: "preview-pr-217", env: "preview", refs: 14, ago: "5h", ok: true },
            { d: "edge-iad1-2818", env: "prod", refs: 17, ago: "1d", ok: false },
          ].map((d) => (
            <div key={d.d} className="flex items-center justify-between gap-2 rounded border border-line bg-surface-2 px-2.5 py-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className={`size-1.5 rounded-full ${d.ok ? "bg-green" : "bg-red"}`} />
                  <span className="truncate font-mono text-[11px] text-fg">{d.d}</span>
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{d.env} · {d.ago} ago</div>
              </div>
              <span className="mono-num shrink-0 rounded-full border border-line-strong bg-surface px-2 py-px font-mono text-[10px] text-fg-muted">{d.refs} refs</span>
            </div>
          ))}
        </div>
        <div className="mt-3 border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
          <div className="flex justify-between"><span>most-referenced</span><span className="text-fg">DATABASE_URL · 47×</span></div>
          <div className="mt-0.5 flex justify-between"><span>least-referenced</span><span className="text-fg">VAULT_TOKEN · 1×</span></div>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Quick stats</h4>
        <div className="flex flex-col gap-1.5 text-[11px]">
          <KV k="encrypted" v="12 / 47" mono />
          <KV k="prod-only" v="9" mono />
          <KV k="auto-synced" v="8" mono />
          <KV k="never rotated" v="3" mono warn />
          <KV k="missing in dev" v="11" mono />
        </div>
      </div>
    </aside>
  );
}

function AuditPanel() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Audit &amp; rotation policies</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Workspace-wide defaults for secret hygiene</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Edit</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3">
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">default secret expiry</div>
          <div className="mt-2 flex flex-col gap-1.5 text-[11px]">
            {[
              ["never", false],
              ["30 days", false],
              ["90 days", true],
              ["180 days", false],
              ["custom", false],
            ].map(([l, on]) => (
              <label key={l as string} className={`flex items-center gap-2 rounded border px-2.5 py-1.5 ${on ? "border-fg/40 bg-surface-2 text-fg" : "border-line bg-surface-2 text-fg-muted"}`}>
                <span className={`size-3 rounded-full border ${on ? "border-fg bg-fg" : "border-line-strong"}`} />
                <span className="font-medium">{l}</span>
                {on && <span className="ml-auto font-mono text-[10px] text-fg-dim">default</span>}
              </label>
            ))}
          </div>
        </div>

        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">force-rotation timeline</div>
          <div className="mt-2 flex flex-col gap-1.5 text-[11px] text-fg-muted">
            <Stage day="0d" desc="created · usable" tone="ok" />
            <Stage day="60d" desc="warn in dashboard" tone="ok" />
            <Stage day="75d" desc="email reminder to owner" tone="ok" />
            <Stage day="90d" desc="must rotate · paged on-call" tone="warn" />
            <Stage day="100d" desc="auto-disable · deploys fail" tone="bad" />
          </div>
          <div className="mt-3 rounded border border-amber/30 bg-amber/[0.04] px-2.5 py-2 text-[10px] text-amber">
            <span className="font-medium">VAULT_TOKEN</span> hits stage 4 in <span className="mono-num">6 days</span>.
            Rotate now to avoid deploy failures.
          </div>
        </div>

        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">who can read encrypted vars</div>
          <div className="mt-2 flex flex-col gap-1.5">
            {[
              { role: "owner", n: 1, can: true },
              { role: "admin", n: 2, can: true },
              { role: "developer", n: 5, can: false },
              { role: "billing", n: 1, can: false },
              { role: "viewer", n: 4, can: false },
              { role: "ci-runner", n: "—", can: true, note: "scoped to prod-only" },
            ].map((r) => (
              <div key={r.role} className="flex items-center justify-between gap-2 rounded border border-line bg-surface-2 px-2.5 py-1.5 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className={`size-1.5 rounded-full ${r.can ? "bg-green" : "bg-fg-dim"}`} />
                  <span className="font-mono text-fg">{r.role}</span>
                  <span className="rounded border border-line-strong bg-surface px-1 py-px font-mono text-[9px] text-fg-dim">{r.n}</span>
                </span>
                <span className={`font-mono text-[10px] uppercase tracking-wider ${r.can ? "text-green" : "text-fg-dim"}`}>
                  {r.can ? "allow" : "deny"}
                  {r.note && <span className="ml-1 font-normal lowercase text-fg-muted"> · {r.note}</span>}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[10px] text-fg-muted">
            <div className="flex items-center justify-between">
              <span>step-up MFA on read</span>
              <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px text-green">required</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span>each read is audit-logged</span>
              <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px text-green">always</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stage({ day, desc, tone }: { day: string; desc: string; tone: "ok" | "warn" | "bad" }) {
  const c = tone === "ok" ? "text-fg-muted" : tone === "warn" ? "text-amber" : "text-red";
  const dot = tone === "ok" ? "bg-fg-dim" : tone === "warn" ? "bg-amber" : "bg-red";
  return (
    <div className="flex items-center gap-2 rounded border border-line bg-surface-2 px-2.5 py-1.5 font-mono">
      <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
      <span className="mono-num w-10 shrink-0 text-fg">{day}</span>
      <span className={`truncate ${c}`}>{desc}</span>
    </div>
  );
}

function KV({ k, v, mono, warn }: { k: string; v: string; mono?: boolean; warn?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="text-fg-muted">{k}</span>
      <span className={`${mono ? "font-mono" : ""} ${warn ? "text-amber" : "text-fg"}`}>{v}</span>
    </div>
  );
}
