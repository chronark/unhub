import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/tokens")({
  component: TokensPage,
});

function TokensPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <BestPractices />
      <KpiStrip />
      <TokensTable />
      <UsageChart />
      <CreateTokenFlow />
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.1] tracking-tighter">API tokens</h2>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span>Programmatic access to manage this workspace</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">4</span> active</span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber"><span className="mono-num">1</span> expiring</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link to="/app/audit" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">View audit</Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Create token</button>
      </div>
    </section>
  );
}

function BestPractices() {
  return (
    <section className="flex items-start gap-3 rounded-xl border border-amber/30 bg-amber/[0.04] px-4 py-3">
      <span className="mt-px text-amber">⚠</span>
      <div className="flex-1 text-[12px] leading-relaxed text-fg-muted">
        <span className="font-medium text-fg">Best practices.</span>{" "}
        Rotate root tokens at least every <span className="text-fg">90 days</span>. Scope tokens to the
        smallest set of permissions that the workload needs — never use a workspace-wide root token
        from CI. Tokens are revealed exactly once on creation; if a secret leaks rotate immediately.
        Never commit tokens to git or share over chat — prefer your secret manager.
      </div>
      <a href="#" className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-amber hover:text-fg">read docs</a>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Active tokens", v: "4", delta: "1 expiring · 1 revoked", spark: "M0,15 L20,15 L40,14 L60,12 L80,12" },
    { lbl: "Calls · 24h", v: "184k", delta: "↑ 12% vs prev", up: true, spark: "M0,18 L20,16 L40,12 L60,9 L80,7" },
    { lbl: "Failed auth · 24h", v: "28", delta: "0.015% rate", color: "amber" as const, spark: "M0,16 L20,15 L40,16 L60,14 L80,15" },
    { lbl: "Days since rotation", v: "47", delta: "policy 90d", spark: "M0,7 L20,9 L40,11 L60,13 L80,15" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>{x.v}</div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

type TokenStatus = "active" | "expiring" | "expired" | "revoked";

type Token = {
  id: string;
  name: string;
  prefix: string;
  scopes: string[];
  by: string;
  byInitial: string;
  lastUsed: string;
  region: string;
  ip: string;
  rate: string;
  expires: string;
  status: TokenStatus;
  warn?: boolean;
};

const TOKENS: Token[] = [
  { id: "root_a1", name: "chronark · personal", prefix: "uk_root_8nR2…", scopes: ["*"], by: "chronark", byInitial: "C", lastUsed: "now", region: "iad1", ip: "73.42.18.221", rate: "84,128", expires: "in 312d", status: "active" },
  { id: "root_a2", name: "ci · github-actions", prefix: "uk_root_4mKf…", scopes: ["keys.create", "keys.revoke", "apis.read"], by: "github-actions", byInitial: "G", lastUsed: "2m", region: "iad1", ip: "140.82.112.0", rate: "62,418", expires: "never", status: "active" },
  { id: "root_a3", name: "terraform · prod", prefix: "uk_root_2pLw…", scopes: ["apis.*", "keys.*"], by: "tf-runner", byInitial: "T", lastUsed: "14m", region: "fra1", ip: "3.5.140.42", rate: "12,418", expires: "in 89d", status: "active" },
  { id: "root_a4", name: "audit-export · datadog", prefix: "uk_root_7zJm…", scopes: ["audit.export", "audit.read"], by: "datadog-sa", byInitial: "D", lastUsed: "1h", region: "iad1", ip: "54.84.21.0", rate: "412", expires: "in 4d", status: "expiring", warn: true },
  { id: "root_a5", name: "internal-migration", prefix: "uk_root_5xVn…", scopes: ["keys.read", "identities.read"], by: "andreas", byInitial: "A", lastUsed: "6h", region: "iad1", ip: "73.42.18.221", rate: "212", expires: "in 240d", status: "active" },
  { id: "root_a6", name: "old · pre-launch", prefix: "uk_root_9wQr…", scopes: ["*"], by: "chronark", byInitial: "C", lastUsed: "30d", region: "—", ip: "—", rate: "—", expires: "revoked", status: "revoked" },
];

function TokensTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">All tokens</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 total · 4 active · 1 expiring · 1 revoked</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {[["Active", "4", true], ["Expiring", "1"], ["Revoked", "1"], ["All", "6"]].map(([l, n, a]) => (
              <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
              </a>
            ))}
          </div>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">⤓ Export</button>
        </div>
      </div>
      <div className="grid grid-cols-[180px_160px_1fr_120px_140px_90px_90px_90px_120px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>name</span>
        <span>prefix</span>
        <span>scopes</span>
        <span>created by</span>
        <span>last used</span>
        <span className="text-right">calls/24h</span>
        <span className="text-right">expires</span>
        <span className="text-right">status</span>
        <span className="text-right">actions</span>
      </div>
      {TOKENS.map((t) => <TokenRow key={t.id} t={t} />)}
    </div>
  );
}

function TokenRow({ t }: { t: Token }) {
  const statusCls =
    t.status === "active" ? "text-fg-muted" :
    t.status === "expiring" ? "text-amber" :
    t.status === "revoked" ? "text-fg-dim line-through" :
    "text-red";
  const dotCls =
    t.status === "active" ? "bg-fg-muted" :
    t.status === "expiring" ? "bg-amber" :
    t.status === "revoked" ? "bg-fg-dim" :
    "bg-red";
  const rowOpacity = t.status === "revoked" ? "opacity-60" : "";

  return (
    <div className={`grid grid-cols-[180px_160px_1fr_120px_140px_90px_90px_90px_120px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${rowOpacity}`}>
      <span className={`truncate text-[12px] ${t.status === "revoked" ? "text-fg-dim line-through" : "text-fg"}`}>{t.name}</span>
      <span className="truncate font-mono text-[11px] text-fg-muted">{t.prefix}</span>
      <span className="flex min-w-0 flex-wrap items-center gap-1">
        {t.scopes.map((s) => (
          <span key={s} className={`rounded border px-1.5 py-px font-mono text-[10px] ${s === "*" ? "border-red/30 bg-red/[0.05] text-red" : "border-line-strong bg-surface-2 text-fg-muted"}`}>{s}</span>
        ))}
      </span>
      <span className="flex min-w-0 items-center gap-1.5 truncate text-fg-muted">
        <span className="grid size-4 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[9px] text-fg">{t.byInitial}</span>
        <span className="truncate">{t.by}</span>
      </span>
      <span className="min-w-0 truncate font-mono text-[10px] text-fg-dim">
        <span className="mono-num text-fg-muted">{t.lastUsed}</span>
        {t.region !== "—" && <span> · {t.region} · {t.ip}</span>}
      </span>
      <span className="mono-num text-right text-[11px] text-fg">{t.rate}</span>
      <span className={`mono-num text-right text-[11px] ${t.warn ? "text-amber" : "text-fg-muted"}`}>{t.expires}</span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1 rounded-full ${dotCls}`} />
        {t.status}
      </span>
      <span className="flex items-center justify-end gap-1">
        <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg" disabled={t.status === "revoked"}>↻</button>
        <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">⧉</button>
        <button className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${t.status === "revoked" ? "border-line bg-surface text-fg-dim" : "border-red/30 bg-red/[0.04] text-red hover:bg-red/15"}`} disabled={t.status === "revoked"}>×</button>
      </span>
    </div>
  );
}

function UsageChart() {
  // Per-token bar series across 7 days
  const days = ["Apr 25", "Apr 26", "Apr 27", "Apr 28", "Apr 29", "Apr 30", "May 1"];
  const series = [
    { name: "personal", color: "var(--color-cyan)", values: [22, 28, 26, 31, 24, 32, 84] },
    { name: "github-actions", color: "var(--color-fg-muted)", values: [48, 52, 60, 58, 62, 64, 62] },
    { name: "terraform", color: "var(--color-purple)", values: [12, 14, 8, 16, 10, 12, 12] },
    { name: "audit-export", color: "var(--color-amber)", values: [4, 2, 6, 4, 2, 0, 0] },
  ];
  const max = 100;
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Recent token usage</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">API calls per token · last 7 days · stacked thousands</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          {series.map((s) => (
            <span key={s.name} className="flex items-center gap-1.5">
              <span className="size-2 rounded-sm" style={{ background: s.color }} />
              {s.name}
            </span>
          ))}
        </div>
      </div>
      <div className="relative px-5 py-5">
        <div className="grid grid-cols-7 gap-3">
          {days.map((d, i) => {
            const total = series.reduce((sum, s) => sum + s.values[i], 0);
            return (
              <div key={d} className="flex flex-col items-center gap-1.5">
                <div className="relative flex h-32 w-full flex-col-reverse overflow-hidden rounded-md border border-line bg-surface-2">
                  {series.map((s) => {
                    const h = (s.values[i] / max) * 100;
                    return (
                      <div
                        key={s.name}
                        style={{ height: `${h}%`, background: s.color, opacity: 0.85 }}
                        className="w-full"
                      />
                    );
                  })}
                </div>
                <div className="font-mono text-[10px] text-fg-dim">{d}</div>
                <div className="mono-num font-mono text-[10px] text-fg">{total}k</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CreateTokenFlow() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-3">
          <h3 className="text-[13px] font-medium">Create token · preview flow</h3>
          <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted">collapsed</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-fg-muted">
          <span>Step <span className="font-mono text-fg">1</span> of <span className="font-mono">4</span></span>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Open ↗</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4">
        <Step n={1} title="Name & scopes" active>
          <div className="mb-2 flex items-center gap-2 rounded border border-line bg-surface-2 px-2.5 py-1.5">
            <span className="font-mono text-[10px] text-fg-dim">name</span>
            <span className="font-mono text-[11px] text-fg">datadog-prod-export</span>
          </div>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-fg-dim">permissions tree</div>
          <div className="rounded border border-line bg-surface-2 p-2 font-mono text-[11px]">
            <PermNode label="apis" depth={0} on={false} />
            <PermNode label="apis.read" depth={1} on />
            <PermNode label="apis.write" depth={1} on={false} />
            <PermNode label="keys" depth={0} on={false} />
            <PermNode label="keys.read" depth={1} on />
            <PermNode label="keys.create" depth={1} on={false} />
            <PermNode label="keys.revoke" depth={1} on={false} />
            <PermNode label="audit" depth={0} on />
            <PermNode label="audit.read" depth={1} on />
            <PermNode label="audit.export" depth={1} on />
          </div>
          <div className="mt-2 font-mono text-[10px] text-fg-muted">3 of 9 selected · least-privilege ✓</div>
        </Step>

        <Step n={2} title="Expiry policy">
          <div className="flex flex-col gap-1.5">
            {[
              ["never", false, "not recommended for root"],
              ["30 days", false, "high rotation cadence"],
              ["90 days", true, "default"],
              ["1 year", false, "long-lived"],
              ["custom", false, "pick a date"],
            ].map(([l, on, hint]) => (
              <label key={l as string} className={`flex items-center gap-2 rounded border px-2.5 py-1.5 text-[11px] ${on ? "border-fg/40 bg-surface-2 text-fg" : "border-line bg-surface-2 text-fg-muted"}`}>
                <span className={`size-3 rounded-full border ${on ? "border-fg bg-fg" : "border-line-strong"}`} />
                <span className="font-medium">{l}</span>
                <span className="ml-auto font-mono text-[10px] text-fg-dim">{hint}</span>
              </label>
            ))}
          </div>
        </Step>

        <Step n={3} title="IP allowlist">
          <div className="mb-2 text-[11px] text-fg-muted">Optional · token only accepted from these CIDR ranges.</div>
          <div className="flex flex-col gap-1 rounded border border-line bg-surface-2 p-2 font-mono text-[11px]">
            <CidrRow cidr="76.76.21.0/24" label="vercel" />
            <CidrRow cidr="3.5.140.0/22" label="aws-iad" />
            <CidrRow cidr="140.82.112.0/20" label="github-actions" />
            <button className="mt-1 self-start rounded border border-dashed border-line-strong px-2 py-px font-mono text-[10px] text-fg-dim hover:text-fg">+ add CIDR</button>
          </div>
        </Step>

        <Step n={4} title="Reveal once">
          <div className="rounded border border-amber/30 bg-amber/[0.04] p-2.5 text-[11px] text-fg-muted">
            <span className="font-medium text-amber">Heads up.</span> The token is shown exactly once.
            We will never display or transmit it again — store it in your secret manager immediately.
          </div>
          <pre className="mt-2 overflow-x-auto rounded border border-line bg-surface-2 p-2.5 font-mono text-[11px] text-fg">
{`uk_root_8nR2TqWfPa9dKp3
  zXcVbNm0123456789ZxAa…`}
          </pre>
          <div className="mt-2 flex items-center gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">⧉ copy</button>
            <button className="rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">⤓ download</button>
            <span className="ml-auto font-mono text-[10px] text-fg-dim">SHA-256 fingerprint shown after</span>
          </div>
        </Step>
      </div>
    </section>
  );
}

function Step({ n, title, active, children }: { n: number; title: string; active?: boolean; children: React.ReactNode }) {
  return (
    <div className={`border-line p-4 lg:border-r last:lg:border-r-0 ${active ? "bg-surface" : "bg-surface-2/40"}`}>
      <div className="mb-2 flex items-center gap-2">
        <span className={`grid size-5 place-items-center rounded-full font-mono text-[10px] ${active ? "bg-fg text-canvas" : "bg-line-strong text-fg-muted"}`}>{n}</span>
        <span className={`text-[12px] font-medium ${active ? "text-fg" : "text-fg-muted"}`}>{title}</span>
      </div>
      <div className="text-[11px]">{children}</div>
    </div>
  );
}

function PermNode({ label, depth, on }: { label: string; depth: number; on: boolean }) {
  return (
    <div style={{ paddingLeft: depth * 12 }} className="flex items-center gap-1.5 py-px text-[11px]">
      <span className="text-fg-dim">{depth === 0 ? "▾" : "·"}</span>
      <span className={`size-3 rounded-sm border ${on ? "border-fg bg-fg" : "border-line-strong"}`} />
      <span className={on ? "text-fg" : "text-fg-muted"}>{label}</span>
    </div>
  );
}

function CidrRow({ cidr, label }: { cidr: string; label: string }) {
  return (
    <div className="flex items-center justify-between gap-2 py-px">
      <span className="text-fg">{cidr}</span>
      <span className="text-[10px] text-fg-dim">{label}</span>
      <button className="text-fg-dim hover:text-red">×</button>
    </div>
  );
}
