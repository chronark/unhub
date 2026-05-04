import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/tokens")({
  component: TokensPage,
});

function TokensPage() {
  return (
    <div className="flex min-w-0 flex-col gap-14 pb-24">
      <Header />
      <Insight />
      <Overview />
      <TokensTable />
      <UsageChart />
      <CreateTokenFlow />
      <BestPractices />
    </div>
  );
}

/* ---------- Header ---------- */

function Header() {
  return (
    <section className="flex items-end justify-between gap-8">
      <div className="max-w-2xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Settings / Security
        </div>
        <h2 className="mt-3 text-[28px] font-semibold leading-[1.05] tracking-tight">
          API tokens
        </h2>
        <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
          Programmatic credentials for managing this workspace. Scope tightly, rotate often, and
          treat any leak as an incident.
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Link
          to="/v2/audit"
          className="rounded-md px-3 py-2 text-[13px] font-medium text-fg-muted hover:text-fg"
        >
          View audit
        </Link>
        <button className="rounded-md bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Create token
        </button>
      </div>
    </section>
  );
}

/* ---------- Lead insight ---------- */

function Insight() {
  return (
    <section className="border-l-2 border-amber/70 pl-5">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
        Needs attention
      </div>
      <div className="mt-2 text-[18px] font-medium leading-snug tracking-tight text-fg">
        One token expires in <span className="mono-num">4 days</span> and one root token has not
        been rotated for <span className="mono-num">47 days</span>.
      </div>
      <div className="mt-2 text-[13px] text-fg-muted">
        <span className="text-fg">audit-export · datadog</span> is approaching expiry. Schedule a
        rotation window or extend the policy before traffic stops.
      </div>
    </section>
  );
}

/* ---------- Overview ---------- */

function Overview() {
  const k = [
    { lbl: "Active tokens", v: "4", delta: "1 expiring  ·  1 revoked" },
    { lbl: "Calls · 24h", v: "184k", delta: "+12% vs prev", up: true },
    { lbl: "Failed auth · 24h", v: "28", delta: "0.015% rate", color: "amber" as const },
    { lbl: "Days since rotation", v: "47", delta: "policy 90d" },
  ];
  return (
    <section>
      <SectionHead eyebrow="Overview" title="At a glance" />
      <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-8 lg:grid-cols-4">
        {k.map((x) => (
          <div key={x.lbl}>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
              {x.lbl}
            </div>
            <div
              className={`mono-num mt-3 text-[26px] font-semibold leading-none tracking-tight ${
                x.color === "amber" ? "text-amber" : "text-fg"
              }`}
            >
              {x.v}
            </div>
            <div
              className={`mono-num mt-2 text-[12px] ${
                x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"
              }`}
            >
              {x.delta}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Tokens table ---------- */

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
    <section>
      <SectionHead
        eyebrow="Tokens"
        title="All tokens"
        meta="6 total · 4 active · 1 expiring · 1 revoked"
        right={
          <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.12em]">
            {[["Active", "4", true], ["Expiring", "1"], ["Revoked", "1"], ["All", "6"]].map(
              ([l, n, a]) => (
                <a
                  key={l as string}
                  href="#"
                  className={`inline-flex items-center gap-1.5 ${
                    a ? "text-fg" : "text-fg-dim hover:text-fg-muted"
                  }`}
                >
                  {l}
                  <span className="font-mono text-[10px] text-fg-dim">{n}</span>
                </a>
              ),
            )}
          </div>
        }
      />

      <div className="mt-8">
        <div className="grid grid-cols-[minmax(200px,1.4fr)_minmax(180px,1fr)_minmax(160px,1.2fr)_120px_110px_110px_120px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          <span>Token</span>
          <span>Scopes</span>
          <span>Last used</span>
          <span>Created by</span>
          <span className="text-right">Calls / 24h</span>
          <span className="text-right">Expires</span>
          <span className="text-right">Status</span>
        </div>
        {TOKENS.map((t) => (
          <TokenRow key={t.id} t={t} />
        ))}
      </div>
    </section>
  );
}

function TokenRow({ t }: { t: Token }) {
  const statusCls =
    t.status === "active"
      ? "text-fg-muted"
      : t.status === "expiring"
        ? "text-amber"
        : t.status === "revoked"
          ? "text-fg-dim"
          : "text-red";
  const dotCls =
    t.status === "active"
      ? "bg-fg-muted"
      : t.status === "expiring"
        ? "bg-amber"
        : t.status === "revoked"
          ? "bg-fg-dim"
          : "bg-red";
  const isRevoked = t.status === "revoked";

  return (
    <div
      className={`group grid grid-cols-[minmax(200px,1.4fr)_minmax(180px,1fr)_minmax(160px,1.2fr)_120px_110px_110px_120px] items-center gap-6 border-b border-line/60 py-5 ${
        isRevoked ? "opacity-50" : ""
      }`}
    >
      <div className="min-w-0">
        <div
          className={`truncate text-[14px] ${
            isRevoked ? "text-fg-dim line-through" : "text-fg"
          }`}
        >
          {t.name}
        </div>
        <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">{t.prefix}</div>
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-1">
        {t.scopes.map((s) => (
          <span
            key={s}
            className={`font-mono text-[11px] ${
              s === "*" ? "text-red" : "text-fg-muted"
            }`}
          >
            {s}
          </span>
        ))}
      </div>

      <div className="min-w-0 truncate font-mono text-[12px]">
        <span className="mono-num text-fg">{t.lastUsed}</span>
        {t.region !== "—" && <span className="text-fg-dim"> · {t.region} · {t.ip}</span>}
      </div>

      <div className="flex min-w-0 items-center gap-2 truncate text-[13px] text-fg-muted">
        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-surface-2 font-mono text-[10px] text-fg">
          {t.byInitial}
        </span>
        <span className="truncate">{t.by}</span>
      </div>

      <div className="mono-num text-right text-[13px] text-fg">{t.rate}</div>

      <div
        className={`mono-num text-right text-[13px] ${
          t.warn ? "text-amber" : "text-fg-muted"
        }`}
      >
        {t.expires}
      </div>

      <div
        className={`flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] ${statusCls}`}
      >
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        {t.status}
      </div>
    </div>
  );
}

/* ---------- Usage chart ---------- */

function UsageChart() {
  const days = ["Apr 25", "Apr 26", "Apr 27", "Apr 28", "Apr 29", "Apr 30", "May 1"];
  const series = [
    { name: "personal", color: "var(--color-cyan)", values: [22, 28, 26, 31, 24, 32, 84] },
    { name: "github-actions", color: "var(--color-fg-muted)", values: [48, 52, 60, 58, 62, 64, 62] },
    { name: "terraform", color: "var(--color-purple)", values: [12, 14, 8, 16, 10, 12, 12] },
    { name: "audit-export", color: "var(--color-amber)", values: [4, 2, 6, 4, 2, 0, 0] },
  ];
  const max = 100;
  return (
    <section>
      <SectionHead
        eyebrow="Activity"
        title="Recent token usage"
        meta="API calls per token · last 7 days · stacked thousands"
        right={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-fg-muted">
            {series.map((s) => (
              <span key={s.name} className="flex items-center gap-2">
                <span className="size-2 rounded-sm" style={{ background: s.color }} />
                {s.name}
              </span>
            ))}
          </div>
        }
      />

      <div className="mt-10">
        <div className="grid grid-cols-7 gap-4">
          {days.map((d, i) => {
            const total = series.reduce((sum, s) => sum + s.values[i], 0);
            return (
              <div key={d} className="flex flex-col items-center gap-3">
                <div className="mono-num font-mono text-[12px] text-fg">{total}k</div>
                <div className="flex h-40 w-full flex-col-reverse overflow-hidden rounded-sm">
                  {series.map((s) => {
                    const h = (s.values[i] / max) * 100;
                    return (
                      <div
                        key={s.name}
                        style={{ height: `${h}%`, background: s.color, opacity: 0.9 }}
                        className="w-full"
                      />
                    );
                  })}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
                  {d}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Create-token flow ---------- */

function CreateTokenFlow() {
  return (
    <section>
      <SectionHead
        eyebrow="Create flow"
        title="Create token"
        meta="Preview · 4 steps · reveal once"
        right={
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
            <span>
              Step <span className="mono-num text-fg">1</span> / <span className="mono-num">4</span>
            </span>
            <button className="text-fg hover:text-fg-muted">Open</button>
          </div>
        }
      />

      <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-2">
        <Step n={1} title="Name & scopes" active>
          <div className="flex items-center gap-3 text-[13px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
              Name
            </span>
            <span className="font-mono text-fg">datadog-prod-export</span>
          </div>
          <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Permissions
          </div>
          <div className="mt-3 font-mono text-[12px]">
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
          <div className="mt-4 font-mono text-[11px] text-fg-muted">
            <span className="mono-num text-fg">3</span> of{" "}
            <span className="mono-num">9</span> selected · least-privilege
          </div>
        </Step>

        <Step n={2} title="Expiry policy">
          <div className="flex flex-col">
            {[
              ["never", false, "not recommended for root"],
              ["30 days", false, "high rotation cadence"],
              ["90 days", true, "default"],
              ["1 year", false, "long-lived"],
              ["custom", false, "pick a date"],
            ].map(([l, on, hint]) => (
              <label
                key={l as string}
                className={`flex items-center gap-3 border-b border-line/60 py-3 text-[13px] last:border-b-0 ${
                  on ? "text-fg" : "text-fg-muted"
                }`}
              >
                <span
                  className={`size-3 rounded-full border ${
                    on ? "border-fg bg-fg" : "border-line-strong"
                  }`}
                />
                <span className="font-medium">{l}</span>
                <span className="ml-auto font-mono text-[11px] text-fg-dim">{hint}</span>
              </label>
            ))}
          </div>
        </Step>

        <Step n={3} title="IP allowlist">
          <p className="text-[13px] text-fg-muted">
            Optional. Token only accepted from these CIDR ranges.
          </p>
          <div className="mt-4 flex flex-col font-mono text-[12px]">
            <CidrRow cidr="76.76.21.0/24" label="vercel" />
            <CidrRow cidr="3.5.140.0/22" label="aws-iad" />
            <CidrRow cidr="140.82.112.0/20" label="github-actions" />
          </div>
          <button className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted hover:text-fg">
            + Add CIDR
          </button>
        </Step>

        <Step n={4} title="Reveal once">
          <p className="text-[13px] leading-relaxed text-fg-muted">
            <span className="font-medium text-amber">Heads up.</span> The token is shown exactly
            once. We will never display or transmit it again — store it in your secret manager
            immediately.
          </p>
          <pre className="mt-5 overflow-x-auto border-l-2 border-line pl-4 font-mono text-[12px] leading-relaxed text-fg">
{`uk_root_8nR2TqWfPa9dKp3
  zXcVbNm0123456789ZxAa…`}
          </pre>
          <div className="mt-5 flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.12em]">
            <button className="text-fg hover:text-fg-muted">Copy</button>
            <button className="text-fg hover:text-fg-muted">Download</button>
            <span className="ml-auto text-fg-dim">SHA-256 fingerprint shown after</span>
          </div>
        </Step>
      </div>
    </section>
  );
}

/* ---------- Best practices ---------- */

function BestPractices() {
  return (
    <section>
      <SectionHead eyebrow="Guidance" title="Best practices" />
      <div className="mt-6 grid grid-cols-1 gap-x-12 gap-y-6 text-[13px] leading-relaxed text-fg-muted lg:grid-cols-3">
        <p>
          Rotate root tokens at least every <span className="text-fg">90 days</span>. Schedule
          rotation windows to avoid surprise expirations.
        </p>
        <p>
          Scope tokens to the smallest set of permissions the workload needs. Never use a
          workspace-wide root token from CI.
        </p>
        <p>
          Tokens are revealed exactly once. Store in your secret manager — never in git or chat. If
          a secret leaks, <span className="text-fg">rotate immediately</span>.
        </p>
      </div>
      <a
        href="#"
        className="mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-fg hover:text-fg-muted"
      >
        Read the docs →
      </a>
    </section>
  );
}

/* ---------- Primitives ---------- */

function SectionHead({
  eyebrow,
  title,
  meta,
  right,
}: {
  eyebrow: string;
  title: string;
  meta?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-5">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          {eyebrow}
        </div>
        <h3 className="mt-2 text-[20px] font-semibold leading-tight tracking-tight text-fg">
          {title}
        </h3>
        {meta && <div className="mt-2 text-[13px] text-fg-muted">{meta}</div>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

function Step({
  n,
  title,
  active,
  children,
}: {
  n: number;
  title: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={active ? "" : "opacity-70"}>
      <div className="flex items-center gap-3">
        <span
          className={`mono-num font-mono text-[11px] ${
            active ? "text-fg" : "text-fg-dim"
          }`}
        >
          0{n}
        </span>
        <span className="h-px flex-1 bg-line" />
        <span
          className={`text-[14px] font-medium ${active ? "text-fg" : "text-fg-muted"}`}
        >
          {title}
        </span>
      </div>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function PermNode({ label, depth, on }: { label: string; depth: number; on: boolean }) {
  return (
    <div
      style={{ paddingLeft: depth * 16 }}
      className="flex items-center gap-2 py-1.5"
    >
      <span
        className={`size-2 rounded-sm ${on ? "bg-fg" : "bg-line-strong"}`}
      />
      <span className={on ? "text-fg" : "text-fg-muted"}>{label}</span>
    </div>
  );
}

function CidrRow({ cidr, label }: { cidr: string; label: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line/60 py-3 last:border-b-0">
      <span className="text-fg">{cidr}</span>
      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
        {label}
      </span>
    </div>
  );
}
