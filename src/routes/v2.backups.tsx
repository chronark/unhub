import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/backups")({
  component: BackupsPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function BackupsPage() {
  return (
    <div className="mx-auto max-w-[1200px] pb-20">
      <Header />
      <Hero />
      <ResourcesSection />
      <RestoreSection />
      <ActivitySection />
      <ResilienceSection />
      <DRSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-14 pt-2">
      <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Backups</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Backups</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Continuous protection for{" "}
            <Link to="/v2/databases" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">4 databases</Link>{" "}
            and{" "}
            <Link to="/v2/buckets" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">12 buckets</Link>,
            verified end-to-end.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Policies</button>
          <Link to="/v2/runbooks" className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Runbooks</Link>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Trigger snapshot</button>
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
    <section className="mb-16">
      <div className="mb-5 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Posture</div>
      <div className="rounded-2xl border border-line bg-surface p-10">
        <div className="flex items-start gap-5">
          <div className="grid size-10 shrink-0 place-items-center rounded-full border border-green/40 bg-green/10">
            <svg className="size-5 text-green" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm3.78 6.28a.75.75 0 0 0-1.06-1.06L7 8.94 5.28 7.22a.75.75 0 1 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.06 0l4.25-4.25Z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-[32px] font-semibold leading-[1.1] tracking-tighter text-green">All backups healthy</h2>
            <p className="mt-2 text-[16px] leading-relaxed text-fg-muted">
              Last failure <span className="text-fg">28 days ago</span>. Latest weekly test-restore passed{" "}
              <span className="text-fg">4 days ago</span>, checksums matched.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 border-t border-line pt-8 sm:grid-cols-3">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Success rate · 7d</div>
            <div className="mono-num mt-3 text-[32px] font-semibold leading-none tracking-tighter text-fg">
              99.97<span className="text-[18px] font-normal text-fg-muted">%</span>
            </div>
            <div className="mono-num mt-2 text-[13px] text-green">+0.02 vs prev week</div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">PITR window</div>
            <div className="mono-num mt-3 text-[32px] font-semibold leading-none tracking-tighter text-cyan">
              7<span className="text-[18px] font-normal text-fg-muted">d</span>
            </div>
            <div className="mono-num mt-2 text-[13px] text-fg-muted">WAL retention · all databases</div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Storage used</div>
            <div className="mono-num mt-3 text-[32px] font-semibold leading-none tracking-tighter text-fg">
              84<span className="text-[18px] font-normal text-fg-muted">GB</span>
            </div>
            <div className="mono-num mt-2 text-[13px] text-fg-muted">compressed · 4.2× dedup</div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-6 font-mono text-[11px] text-fg-muted">
          <div>
            <span className="text-fg-dim uppercase tracking-wider">RPO target</span>
            <span className="ml-2 mono-num text-fg">5m</span>
          </div>
          <div>
            <span className="text-fg-dim uppercase tracking-wider">RTO target</span>
            <span className="ml-2 mono-num text-fg">15m</span>
          </div>
          <div>
            <span className="text-fg-dim uppercase tracking-wider">SLA</span>
            <span className="ml-2 mono-num text-green">99.99%</span>
          </div>
          <div>
            <span className="text-fg-dim uppercase tracking-wider">Daily snapshots</span>
            <span className="ml-2 mono-num text-fg">412</span>
          </div>
          <div>
            <span className="text-fg-dim uppercase tracking-wider">Tested · 30d</span>
            <span className="ml-2 mono-num text-green">4 / 4 PASS</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PROTECTED RESOURCES TABLE
   ========================================================================= */

type Resource = {
  name: string;
  to: "/v2/database" | "/v2/buckets" | "/v2/kv" | "/v2/edge-config";
  kind: "db" | "object-store" | "kv" | "edge-config";
  policy: string;
  last: string;
  ok: boolean;
  ephemeral?: boolean;
  testRestore: "PASS" | "FAIL" | "—";
  testAge: string;
  compliance?: boolean;
};

const RESOURCES: Resource[] = [
  { name: "prod-postgres-iad", to: "/v2/database", kind: "db", policy: "Continuous PITR", last: "14m ago", ok: true, testRestore: "PASS", testAge: "4d" },
  { name: "prod-postgres-lhr", to: "/v2/database", kind: "db", policy: "Continuous PITR", last: "14m ago", ok: true, testRestore: "PASS", testAge: "4d" },
  { name: "billing-postgres", to: "/v2/database", kind: "db", policy: "Daily 30d", last: "1h ago", ok: true, testRestore: "PASS", testAge: "11d" },
  { name: "clickhouse-analytics", to: "/v2/database", kind: "db", policy: "Hourly 7d", last: "32m ago", ok: true, testRestore: "PASS", testAge: "4d" },
  { name: "redis-session-cache", to: "/v2/database", kind: "db", policy: "Daily 7d", last: "8h ago", ok: true, testRestore: "—", testAge: "ephemeral", ephemeral: true },
  { name: "kv-namespace-prod-config", to: "/v2/kv", kind: "kv", policy: "Continuous", last: "2m ago", ok: true, testRestore: "PASS", testAge: "4d" },
  { name: "kv-namespace-feature-flags", to: "/v2/kv", kind: "kv", policy: "Continuous", last: "2m ago", ok: true, testRestore: "PASS", testAge: "11d" },
  { name: "edge-config-prod", to: "/v2/edge-config", kind: "edge-config", policy: "Continuous", last: "47s ago", ok: true, testRestore: "PASS", testAge: "4d" },
  { name: "unkey-prod-uploads", to: "/v2/buckets", kind: "object-store", policy: "Daily 90d via lifecycle", last: "4h ago", ok: true, testRestore: "PASS", testAge: "18d" },
  { name: "unkey-cdn-images", to: "/v2/buckets", kind: "object-store", policy: "Weekly 365d", last: "2d ago", ok: true, testRestore: "PASS", testAge: "30d" },
  { name: "unkey-backups-daily", to: "/v2/buckets", kind: "object-store", policy: "Cross-region replicate", last: "12m ago", ok: true, testRestore: "PASS", testAge: "11d" },
  { name: "audit-archive-2025", to: "/v2/buckets", kind: "object-store", policy: "Locked retention 7y", last: "1h ago", ok: true, testRestore: "PASS", testAge: "30d", compliance: true },
];

function ResourcesSection() {
  return (
    <section className="mb-16">
      <SectionHeader
        eyebrow="Protected resources"
        title="12 resources, all encrypted"
        meta={
          <>
            Envelope encryption via{" "}
            <Link to="/v2/secrets" className="text-cyan hover:underline">KMS</Link>
          </>
        }
        action={
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
            Protect resource
          </button>
        }
      />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_1fr_140px_120px] gap-4 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>Resource</span>
          <span>Policy</span>
          <span>Last successful</span>
          <span className="text-right">Test restore</span>
        </div>
        {RESOURCES.map((r) => <ResourceRow key={r.name} r={r} />)}
      </div>
    </section>
  );
}

function ResourceRow({ r }: { r: Resource }) {
  const kindLbl =
    r.kind === "db" ? "DB" :
    r.kind === "object-store" ? "object-store" :
    r.kind === "kv" ? "KV namespace" :
    "Edge config";
  return (
    <div className="grid grid-cols-[1.6fr_1fr_140px_120px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2">
      <Link to={r.to} className="flex min-w-0 items-center gap-3">
        <span className={`size-1.5 shrink-0 rounded-full ${r.ok ? "bg-green" : "bg-red"}`} />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate font-mono text-[13px] text-fg">{r.name}</span>
            {r.compliance && (
              <span className="shrink-0 rounded border border-purple/40 bg-purple/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-purple">
                compliance
              </span>
            )}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{kindLbl}</div>
        </div>
      </Link>
      <span className="truncate font-mono text-[12px] text-fg-muted">{r.policy}</span>
      <span className="font-mono text-[12px] text-fg-muted">{r.last}</span>
      <span className="flex items-center justify-end gap-2 font-mono text-[11px]">
        {r.ephemeral ? (
          <span className="text-fg-dim">ephemeral</span>
        ) : (
          <>
            <span className={`${r.testRestore === "PASS" ? "text-green" : "text-red"} uppercase tracking-wider`}>
              {r.testRestore}
            </span>
            <span className="text-fg-dim">· {r.testAge}</span>
          </>
        )}
      </span>
    </div>
  );
}

/* =========================================================================
   RESTORE WIZARD
   ========================================================================= */

function RestoreSection() {
  return (
    <section className="mb-16">
      <SectionHeader
        eyebrow="Point-in-time restore"
        title="Restore wizard"
        meta="Recover any protected resource to any point in the last 7 days"
      />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
          <WizardStep n={1} status="done" label="Select source">
            <select className="w-full rounded-md border border-line-strong bg-surface-2 px-3 py-2 font-mono text-[13px] text-fg focus:border-fg focus:outline-none">
              <option>prod-postgres-iad</option>
              <option>prod-postgres-lhr</option>
              <option>billing-postgres</option>
              <option>clickhouse-analytics</option>
              <option>kv-namespace-prod-config</option>
              <option>unkey-prod-uploads</option>
            </select>
            <dl className="mt-5 space-y-3 font-mono text-[12px]">
              <KV k="Type" v="postgres 15.6" />
              <KV k="Size" v="3.2 GB" />
              <KV k="Region" v="iad1 (primary)" />
              <KV k="PITR" v={<span className="text-cyan">7d · WAL granularity</span>} />
              <KV k="Compression" v="zstd · 4.2×" />
            </dl>
          </WizardStep>

          <WizardStep n={2} status="active" label="Pick point in time">
            <TimeScrubber />
          </WizardStep>

          <WizardStep n={3} status="pending" label="Choose target">
            <div className="space-y-2.5">
              <label className="flex cursor-pointer items-start gap-3 rounded-md border border-cyan/40 bg-cyan/[0.04] px-4 py-3">
                <input type="radio" defaultChecked className="mt-1 size-3 accent-cyan" />
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[13px] text-fg">New instance</div>
                  <div className="mt-1 font-mono text-[11px] text-fg-muted">staging-restore-7</div>
                  <div className="mt-1.5 font-mono text-[11px] text-fg-dim">isolated · no impact on production</div>
                </div>
              </label>
              <label className="flex cursor-not-allowed items-start gap-3 rounded-md border border-line bg-surface-2/40 px-4 py-3 opacity-60">
                <input type="radio" disabled className="mt-1 size-3" />
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[13px] text-fg">Overwrite existing</div>
                  <div className="mt-1 font-mono text-[11px] text-fg-muted">prod-postgres-iad</div>
                  <div className="mt-1.5 font-mono text-[11px] text-red">locked · admin approval required</div>
                </div>
              </label>
            </div>

            <div className="mt-5 flex gap-6 border-t border-line pt-5 font-mono text-[11px]">
              <div>
                <div className="text-fg-dim uppercase tracking-wider">Est. cost</div>
                <div className="mono-num mt-1.5 text-[18px] font-semibold text-fg">$0.84</div>
              </div>
              <div>
                <div className="text-fg-dim uppercase tracking-wider">Est. duration</div>
                <div className="mono-num mt-1.5 text-[18px] font-semibold text-fg">4m 12s</div>
              </div>
            </div>

            <button className="mt-5 w-full rounded-md border border-cyan bg-cyan px-3 py-2.5 text-[13px] font-semibold text-canvas hover:bg-cyan/90">
              Begin restore
            </button>
          </WizardStep>
        </div>
      </div>
    </section>
  );
}

function WizardStep({ n, status, label, children }: { n: number; status: "done" | "active" | "pending"; label: string; children: React.ReactNode }) {
  const dot =
    status === "done" ? "bg-green text-canvas" :
    status === "active" ? "bg-cyan text-canvas" :
    "bg-surface-2 text-fg-dim border border-line-strong";
  const meta =
    status === "done" ? "complete" :
    status === "active" ? "in progress" :
    "pending";
  const tone =
    status === "active" ? "text-cyan" :
    status === "done" ? "text-green" :
    "text-fg-dim";
  return (
    <div className="bg-surface px-6 py-6">
      <div className="mb-5 flex items-center gap-2.5">
        <span className={`grid size-5 shrink-0 place-items-center rounded-full font-mono text-[11px] font-semibold ${dot}`}>
          {status === "done" ? "✓" : n}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg">{label}</span>
        <span className={`ml-auto font-mono text-[11px] uppercase tracking-wider ${tone}`}>{meta}</span>
      </div>
      {children}
    </div>
  );
}

function KV({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[100px_1fr] gap-3">
      <dt className="text-fg-dim">{k}</dt>
      <dd className="text-fg">{v}</dd>
    </div>
  );
}

function TimeScrubber() {
  const days = ["Apr 24", "Apr 25", "Apr 26", "Apr 27", "Apr 28", "Apr 29", "Apr 30"];
  const markers = [
    { x: 8, kind: "deploy" as const, label: "v2.0.128" },
    { x: 22, kind: "deploy" as const, label: "v2.0.129" },
    { x: 31, kind: "incident" as const, label: "INC-204" },
    { x: 38, kind: "deploy" as const, label: "v2.0.130" },
    { x: 50, kind: "deploy" as const, label: "v2.0.131" },
    { x: 64, kind: "incident" as const, label: "INC-205" },
    { x: 78, kind: "deploy" as const, label: "v2.0.132" },
    { x: 92, kind: "deploy" as const, label: "live" },
  ];
  const cursor = 42;

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-mono text-[13px] text-cyan">Apr 27 14:18 UTC</span>
        <span className="font-mono text-[11px] text-fg-dim">4d 22h ago</span>
      </div>

      <div className="rounded-md border border-line bg-surface-2/40 px-3 py-4">
        <div className="relative h-[60px]">
          <div className="absolute left-0 right-0 top-[28px] h-px bg-line-strong" />
          {markers.map((m, i) => (
            <div key={i} className="absolute" style={{ left: `${m.x}%`, top: 0 }}>
              <div className={`size-1.5 -translate-x-1/2 rounded-full ${m.kind === "incident" ? "bg-red" : "bg-fg-muted"}`} style={{ marginTop: "24px" }} />
              <div className={`absolute left-0 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-wider ${m.kind === "incident" ? "text-red" : "text-fg-dim"}`} style={{ top: "38px" }}>
                {m.label}
              </div>
            </div>
          ))}
          <div className="absolute -translate-x-1/2" style={{ left: `${cursor}%`, top: 0 }}>
            <div className="h-[30px] w-px bg-cyan" />
            <div className="grid size-3 -translate-x-1/2 translate-y-[-7px] place-items-center rounded-full border-2 border-cyan bg-canvas">
              <span className="size-1 rounded-full bg-cyan" />
            </div>
          </div>
        </div>

        <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
          {days.map((d) => <span key={d}>{d}</span>)}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <input
          type="text"
          defaultValue="2026-04-27 14:18:42"
          className="rounded-md border border-line-strong bg-surface-2 px-3 py-2 font-mono text-[11px] text-fg focus:border-cyan focus:outline-none"
        />
        <input
          type="text"
          defaultValue="UTC · ms precision"
          readOnly
          className="rounded-md border border-line-strong bg-surface-2 px-3 py-2 font-mono text-[11px] text-fg-muted focus:outline-none"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px]">
        {["1m ago", "1h ago", "1d ago", "before INC-205", "before INC-204"].map((l, i) => (
          <button
            key={l}
            className={`rounded border px-2 py-1 ${i === 4 ? "border-cyan/40 bg-cyan/[0.06] text-cyan" : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"}`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="mt-3 font-mono text-[10px] text-fg-dim">WAL offset 0x2c4f</div>
    </div>
  );
}

/* =========================================================================
   ACTIVITY — recent restores
   ========================================================================= */

type Restore = {
  when: string;
  source: string;
  point: string;
  target: string;
  duration: string;
  who: string;
  avatar?: string;
  outcome: "success" | "failed" | "partial" | "cancelled";
};

const RESTORES: Restore[] = [
  { when: "4d ago", source: "prod-postgres-iad", point: "Apr 27 14:18", target: "staging-restore-6", duration: "4m 11s", who: "system · weekly test", outcome: "success" },
  { when: "11d ago", source: "kv-namespace-prod-config", point: "Apr 20 09:42", target: "staging-restore-5", duration: "47s", who: "system · weekly test", outcome: "success" },
  { when: "12d ago", source: "billing-postgres", point: "Apr 19 04:18", target: "billing-restore-1", duration: "8m 22s", who: "perkinsjr", avatar: A.perkinsjr, outcome: "success" },
  { when: "14d ago", source: "unkey-prod-uploads", point: "Apr 17 — folder /exports/", target: "staging-bucket-7", duration: "14m 02s", who: "chronark", avatar: A.chronark, outcome: "success" },
  { when: "18d ago", source: "prod-postgres-iad", point: "Apr 13 06:32", target: "staging-restore-4", duration: "4m 18s", who: "system · weekly test", outcome: "success" },
  { when: "21d ago", source: "clickhouse-analytics", point: "Apr 10 21:14", target: "ch-restore-1", duration: "12m 04s", who: "ogzhanolguncu", avatar: A.ogzhan, outcome: "partial" },
  { when: "25d ago", source: "kv-namespace-feature-flags", point: "Apr 06 — single key", target: "in-place", duration: "2s", who: "Flo4604", avatar: A.flo, outcome: "success" },
  { when: "28d ago", source: "prod-postgres-lhr", point: "Apr 03 18:47", target: "staging-restore-3", duration: "—", who: "system · weekly test", outcome: "failed" },
];

function ActivitySection() {
  return (
    <section className="mb-16">
      <SectionHeader
        eyebrow="Activity"
        title="Recent restores"
        meta="Last 30 days · 4 automated · 4 manual"
        action={
          <Link to="/v2/audit" className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">
            Audit log
          </Link>
        }
      />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[80px_1fr_180px_100px] gap-4 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>When</span>
          <span>Source → target</span>
          <span>By</span>
          <span className="text-right">Outcome</span>
        </div>
        {RESTORES.map((r, i) => <RestoreRow key={i} r={r} />)}
      </div>
    </section>
  );
}

function RestoreRow({ r }: { r: Restore }) {
  const tone =
    r.outcome === "success" ? "text-green" :
    r.outcome === "partial" ? "text-amber" :
    r.outcome === "cancelled" ? "text-fg-muted" :
    "text-red";
  return (
    <div className="grid grid-cols-[80px_1fr_180px_100px] items-center gap-4 border-t border-line px-6 py-3.5 hover:bg-surface-2">
      <span className="font-mono text-[12px] text-fg-dim">{r.when}</span>
      <div className="min-w-0">
        <div className="flex items-center gap-2 truncate font-mono text-[13px]">
          <span className="text-fg">{r.source}</span>
          <span className="text-fg-dim">→</span>
          <span className="text-fg-muted">{r.target}</span>
        </div>
        <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{r.point} · {r.duration}</div>
      </div>
      <div className="flex items-center gap-2 truncate font-mono text-[12px] text-fg-muted">
        {r.avatar ? (
          <img src={r.avatar} alt={r.who} className="size-5 rounded-full" />
        ) : (
          <span className="grid size-5 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[9px] text-fg-dim">S</span>
        )}
        <span className="truncate">{r.who}</span>
      </div>
      <span className={`text-right font-mono text-[11px] uppercase tracking-wider ${tone}`}>{r.outcome}</span>
    </div>
  );
}

/* =========================================================================
   RESILIENCE — test schedule + cross-region + compliance
   ========================================================================= */

function ResilienceSection() {
  return (
    <section className="mb-16">
      <SectionHeader
        eyebrow="Resilience"
        title="Verification & geography"
        meta="Weekly test-restores, cross-region replication, and regulatory retention"
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <TestRestoreSchedule />
        <CrossRegionMap />
      </div>

      <div className="mt-5">
        <Compliance />
      </div>
    </section>
  );
}

function TestRestoreSchedule() {
  const weeks = [
    { wk: "wk-17", date: "Apr 27", source: "prod-postgres-iad", duration: "4m 11s", check: "PASS" },
    { wk: "wk-16", date: "Apr 20", source: "kv-namespace-prod-config", duration: "47s", check: "PASS" },
    { wk: "wk-15", date: "Apr 13", source: "prod-postgres-iad", duration: "4m 18s", check: "PASS" },
    { wk: "wk-14", date: "Apr 06", source: "clickhouse-analytics", duration: "12m 04s", check: "PASS" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-5">
        <h3 className="text-[16px] font-medium tracking-tight">Test-restore schedule</h3>
        <p className="mt-1 text-[13px] text-fg-muted">Weekly · ephemeral · auto-verified · auto-deleted</p>
      </div>

      <div>
        {weeks.map((w) => (
          <div key={w.wk} className="flex items-center gap-4 border-b border-line px-6 py-3.5 font-mono text-[13px] last:border-b-0">
            <span className="w-12 shrink-0 text-fg-dim">{w.wk}</span>
            <span className="w-16 shrink-0 text-fg-muted">{w.date}</span>
            <span className="min-w-0 flex-1 truncate text-fg">{w.source}</span>
            <span className="shrink-0 mono-num text-[12px] text-fg-dim">{w.duration}</span>
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-green">{w.check}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 border-t border-line px-6 py-5">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">4-week record</div>
          <div className="mono-num mt-1.5 text-[20px] font-semibold tracking-tighter text-green">4 / 4</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Next test</div>
          <div className="mono-num mt-1.5 text-[20px] font-semibold tracking-tighter text-fg">2d 18h</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Checksums</div>
          <div className="mono-num mt-1.5 text-[20px] font-semibold tracking-tighter text-fg">all match</div>
        </div>
      </div>
    </div>
  );
}

function CrossRegionMap() {
  const regions = [
    { code: "iad", city: "Ashburn", count: 16, status: "primary", lag: "0ms" },
    { code: "lhr", city: "London", count: 16, status: "ok", lag: "84ms" },
    { code: "bom", city: "Mumbai", count: 14, status: "ok", lag: "412ms" },
    { code: "gru", city: "São Paulo", count: 12, status: "ok", lag: "184ms" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-start justify-between border-b border-line px-6 py-5">
        <div>
          <h3 className="text-[16px] font-medium tracking-tight">Cross-region replication</h3>
          <p className="mt-1 text-[13px] text-fg-muted">4 regions · async · envelope-encrypted</p>
        </div>
        <Link to="/v2/topology" className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">
          Topology
        </Link>
      </div>

      <div>
        {regions.map((r) => (
          <div key={r.code} className="flex items-center gap-4 border-b border-line px-6 py-4 last:border-b-0">
            <span className={`size-2 shrink-0 rounded-full ${r.status === "primary" ? "bg-cyan ring-3 ring-cyan/15" : "bg-green"}`} />
            <div className="w-32 shrink-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[14px] font-semibold text-fg">{r.code}</span>
                {r.status === "primary" && (
                  <span className="rounded border border-cyan/40 bg-cyan/[0.06] px-1 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
                    primary
                  </span>
                )}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{r.city}</div>
            </div>
            <div className="flex flex-1 gap-px overflow-hidden rounded-sm">
              {Array.from({ length: 16 }).map((_, i) => (
                <span
                  key={i}
                  className={`block h-2 flex-1 ${i < r.count ? (r.status === "primary" ? "bg-cyan" : "bg-green") : "bg-line-strong"}`}
                />
              ))}
            </div>
            <div className="w-20 shrink-0 text-right">
              <div className={`mono-num text-[13px] ${r.status === "primary" ? "text-cyan" : "text-fg"}`}>{r.lag}</div>
              <div className="font-mono text-[10px] text-fg-dim">{r.count} resources</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Compliance() {
  const rows = [
    { reg: "SOX", cat: "Financial records", current: "7y · locked", evidence: "audit-archive-2024", to: "/v2/buckets" as const },
    { reg: "SOC 2 CC6.1", cat: "Audit logs", current: "7y · WORM", evidence: "audit-archive-2025", to: "/v2/buckets" as const },
    { reg: "GDPR Art. 17", cat: "Customer data post-delete", current: "90d", evidence: "kv-namespace-prod-config", to: "/v2/kv" as const },
    { reg: "ISO 27001 A.12.4", cat: "System logs", current: "30d", evidence: "log-drains", to: "/v2/drains" as const },
    { reg: "HIPAA §164.316", cat: "PHI access logs", current: "6y · encrypted", evidence: "audit-archive-2025", to: "/v2/audit" as const },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-start justify-between border-b border-line px-6 py-5">
        <div>
          <h3 className="text-[16px] font-medium tracking-tight">Compliance retention</h3>
          <p className="mt-1 text-[13px] text-fg-muted">All 5 regulations met</p>
        </div>
        <Link to="/v2/compliance" className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">
          Full posture
        </Link>
      </div>

      <div className="grid grid-cols-[160px_1fr_140px_1fr] gap-4 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <span>Regulation</span>
        <span>Category</span>
        <span>Current</span>
        <span>Evidence</span>
      </div>
      {rows.map((r) => (
        <div key={r.reg} className="grid grid-cols-[160px_1fr_140px_1fr] items-center gap-4 border-t border-line px-6 py-3.5">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-green" />
            <span className="font-mono text-[12px] text-fg">{r.reg}</span>
          </div>
          <span className="truncate text-[13px] text-fg-muted">{r.cat}</span>
          <span className="font-mono text-[12px] text-fg">{r.current}</span>
          <Link to={r.to} className="truncate font-mono text-[12px] text-cyan hover:underline">
            {r.evidence}
          </Link>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   DR FOOTER
   ========================================================================= */

function DRSection() {
  return (
    <section className="mb-4">
      <SectionHeader
        eyebrow="Disaster recovery"
        title="Failover playbook"
        meta="Promote prod-postgres-lhr to primary if iad becomes unreachable"
      />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
          <div className="bg-surface px-8 py-7">
            <h3 className="text-[20px] font-semibold leading-tight tracking-tight text-fg">
              Database failover · iad → lhr
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
              Step-by-step playbook covering DNS cutover, connection draining, and verification.
              Drilled monthly with full team participation.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link to="/v2/runbooks" className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
                Open runbook
              </Link>
              <Link to="/v2/incidents" className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] hover:bg-surface-2">
                Incidents
              </Link>
              <Link to="/v2/timeline" className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] hover:bg-surface-2">
                Timeline
              </Link>
            </div>
          </div>

          <div className="bg-surface px-8 py-7">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">DR metrics</div>
            <div className="mt-5 grid grid-cols-2 gap-6">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">MTTD est.</div>
                <div className="mono-num mt-1.5 text-[28px] font-semibold leading-none tracking-tighter text-fg">2m 14s</div>
                <div className="mono-num mt-2 text-[12px] text-green">−18% vs Q1</div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">MTTR est.</div>
                <div className="mono-num mt-1.5 text-[28px] font-semibold leading-none tracking-tighter text-fg">11m 42s</div>
                <div className="mono-num mt-2 text-[12px] text-green">−22% vs Q1</div>
              </div>
            </div>
            <dl className="mt-6 space-y-2.5 border-t border-line pt-5 font-mono text-[12px]">
              <div className="flex justify-between">
                <dt className="text-fg-dim">Last drill</dt>
                <dd className="text-fg">14d ago · PASS</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fg-dim">Next drill</dt>
                <dd className="text-fg">in 16d</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fg-dim">Owner</dt>
                <dd className="text-fg">@chronark</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SHARED — section header
   ========================================================================= */

function SectionHeader({
  eyebrow,
  title,
  meta,
  action,
}: {
  eyebrow: string;
  title: string;
  meta?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{eyebrow}</div>
        <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-fg">{title}</h2>
        {meta && <p className="mt-1.5 text-[14px] text-fg-muted">{meta}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
