import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/backups")({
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
    <>
      <Header />
      <PostureBanner />
      <KpiStrip />
      <ProtectedTable />
      <RestoreWizard />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <RecentRestores />
        <TestRestoreSchedule />
      </div>
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Compliance />
        <CrossRegionMap />
      </div>
      <DisasterRecoveryFooter />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Backups</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Backups</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          Continuous backups across <Link to="/app/databases" className="border-b border-fg-dim pb-px text-fg">4 databases</Link> + <Link to="/app/buckets" className="border-b border-fg-dim pb-px text-fg">12 buckets</Link> · last verified <span className="text-fg">14m ago</span>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Policies</button>
        <Link to="/app/runbooks" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↗ Runbooks</Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">⤓ Trigger snapshot</button>
      </div>
    </section>
  );
}

/* =========================================================================
   POSTURE BANNER
   ========================================================================= */

function PostureBanner() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-green/30 bg-green/[0.04]">
      <div className="flex items-center gap-4 px-5 py-4">
        <div className="grid size-10 shrink-0 place-items-center rounded-full border border-green/40 bg-green/10">
          <svg className="size-5 text-green" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm3.78 6.28a.75.75 0 0 0-1.06-1.06L7 8.94 5.28 7.22a.75.75 0 1 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.06 0l4.25-4.25Z" />
          </svg>
        </div>
        <div className="flex-1">
          <div className="font-mono text-[13px] font-semibold text-green">All backups healthy</div>
          <div className="mt-0.5 font-mono text-[11px] text-fg-muted">
            last failure <span className="text-fg">28d ago</span> · last test-restore <span className="text-fg">4d ago</span> (verified · checksums match)
          </div>
        </div>
        <div className="flex items-center gap-4 border-l border-line pl-4 font-mono text-[10px] text-fg-muted">
          <div className="text-center">
            <div className="text-fg-dim uppercase tracking-wider">RPO target</div>
            <div className="mono-num text-[14px] font-semibold text-fg">5m</div>
          </div>
          <div className="text-center">
            <div className="text-fg-dim uppercase tracking-wider">RTO target</div>
            <div className="mono-num text-[14px] font-semibold text-fg">15m</div>
          </div>
          <div className="text-center">
            <div className="text-fg-dim uppercase tracking-wider">SLA</div>
            <div className="mono-num text-[14px] font-semibold text-green">99.99%</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP — 6 tiles
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Protected resources", v: "16", delta: "4 db · 12 buckets · 4 KV", spark: "M0,18 L20,18 L40,18 L60,18 L80,18" },
    { lbl: "Daily snapshots", v: "412", delta: "across all sources", up: true, spark: "M0,16 L20,15 L40,17 L60,14 L80,12" },
    { lbl: "Success rate · 7d", v: "99.97", unit: "%", delta: "↑ 0.02 vs prev wk", up: true, spark: "M0,8 L20,7 L40,8 L60,7 L80,6" },
    { lbl: "Storage used", v: "84", unit: "GB", delta: "compressed · dedup 4.2×", spark: "M0,18 L20,17 L40,15 L60,12 L80,11" },
    { lbl: "PITR window", v: "7", unit: "d", delta: "WAL retention · all dbs", color: "cyan" as const, spark: "M0,16 L20,16 L40,16 L60,16 L80,16" },
    { lbl: "Tested restores · 30d", v: "4", delta: "all PASS · weekly cadence", color: "green" as const, spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "cyan" ? "text-cyan" : x.color === "green" ? "text-green" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "cyan" ? "text-cyan" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "cyan" ? "var(--color-cyan)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   PROTECTED RESOURCES TABLE
   ========================================================================= */

type Resource = {
  name: string;
  to: "/app/database" | "/app/buckets" | "/app/kv" | "/app/edge-config";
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
  { name: "prod-postgres-iad", to: "/app/database", kind: "db", policy: "Continuous PITR", last: "14m ago", ok: true, testRestore: "PASS", testAge: "4d" },
  { name: "prod-postgres-lhr", to: "/app/database", kind: "db", policy: "Continuous PITR", last: "14m ago", ok: true, testRestore: "PASS", testAge: "4d" },
  { name: "billing-postgres", to: "/app/database", kind: "db", policy: "Daily 30d", last: "1h ago", ok: true, testRestore: "PASS", testAge: "11d" },
  { name: "clickhouse-analytics", to: "/app/database", kind: "db", policy: "Hourly 7d", last: "32m ago", ok: true, testRestore: "PASS", testAge: "4d" },
  { name: "redis-session-cache", to: "/app/database", kind: "db", policy: "Daily 7d", last: "8h ago", ok: true, testRestore: "—", testAge: "ephemeral", ephemeral: true },
  { name: "kv-namespace-prod-config", to: "/app/kv", kind: "kv", policy: "Continuous", last: "2m ago", ok: true, testRestore: "PASS", testAge: "4d" },
  { name: "kv-namespace-feature-flags", to: "/app/kv", kind: "kv", policy: "Continuous", last: "2m ago", ok: true, testRestore: "PASS", testAge: "11d" },
  { name: "edge-config-prod", to: "/app/edge-config", kind: "edge-config", policy: "Continuous", last: "47s ago", ok: true, testRestore: "PASS", testAge: "4d" },
  { name: "unkey-prod-uploads", to: "/app/buckets", kind: "object-store", policy: "Daily 90d via lifecycle", last: "4h ago", ok: true, testRestore: "PASS", testAge: "18d" },
  { name: "unkey-cdn-images", to: "/app/buckets", kind: "object-store", policy: "Weekly 365d", last: "2d ago", ok: true, testRestore: "PASS", testAge: "30d" },
  { name: "unkey-backups-daily", to: "/app/buckets", kind: "object-store", policy: "Cross-region replicate", last: "12m ago", ok: true, testRestore: "PASS", testAge: "11d" },
  { name: "audit-archive-2025", to: "/app/buckets", kind: "object-store", policy: "Locked retention 7y", last: "1h ago", ok: true, testRestore: "PASS", testAge: "30d", compliance: true },
];

function ProtectedTable() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Resources protected</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 resources · all encrypted with envelope encryption via <Link to="/app/secrets" className="text-cyan">KMS</Link></div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Protect resource</button>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_120px_1fr_110px_60px_140px_120px] gap-3 border-b border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>resource</span>
        <span>kind</span>
        <span>policy</span>
        <span>last successful</span>
        <span className="text-right">status</span>
        <span>encryption</span>
        <span className="text-right">test-restore</span>
      </div>
      {RESOURCES.map((r) => <ResourceRow key={r.name} r={r} />)}
    </div>
  );
}

function ResourceRow({ r }: { r: Resource }) {
  const kindLbl =
    r.kind === "db" ? "DB" :
    r.kind === "object-store" ? "object-store" :
    r.kind === "kv" ? "KV namespace" :
    "Edge config";
  return (
    <div className="grid grid-cols-[1fr_120px_1fr_110px_60px_140px_120px] items-center gap-3 border-t border-line px-5 py-2 text-[11px] hover:bg-surface-2">
      <Link to={r.to} className="flex items-center gap-2 truncate">
        <span className={`size-1.5 rounded-full ${r.ok ? "bg-green" : "bg-red"}`} />
        <span className="truncate font-mono text-[12px] text-fg">{r.name}</span>
        {r.compliance && <span className="rounded border border-purple/40 bg-purple/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-purple">compliance</span>}
      </Link>
      <span className="font-mono text-[10px] text-fg-muted">{kindLbl}</span>
      <span className="truncate font-mono text-[11px] text-fg-muted">{r.policy}</span>
      <span className="font-mono text-[10px] text-fg-dim">{r.last}</span>
      <span className="text-right">
        {r.ok ? (
          <span className="font-mono text-[11px] text-green">✓</span>
        ) : (
          <span className="font-mono text-[11px] text-red">✕</span>
        )}
      </span>
      <span className="flex items-center gap-1 font-mono text-[10px] text-fg-muted">
        <Link to="/app/secrets" className="flex items-center gap-1 text-green hover:text-cyan">
          <span>✓</span>
          <span className="text-fg-muted">envelope</span>
        </Link>
      </span>
      <span className="flex items-center justify-end gap-2 font-mono text-[10px]">
        {r.ephemeral ? (
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-fg-dim">data is ephemeral</span>
        ) : (
          <>
            <span className={`rounded border px-1.5 py-px uppercase tracking-wider ${r.testRestore === "PASS" ? "border-green/30 bg-green/[0.06] text-green" : "border-red/30 bg-red/[0.06] text-red"}`}>{r.testRestore}</span>
            <span className="text-fg-dim">{r.testAge}</span>
          </>
        )}
      </span>
    </div>
  );
}

/* =========================================================================
   RESTORE WIZARD — centerpiece
   ========================================================================= */

function RestoreWizard() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Restore wizard <span className="ml-2 font-mono text-[10px] font-normal text-cyan">point-in-time</span></h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Restore any protected resource to any point in the last 7 days</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⌥ Cancel wizard</button>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        {/* Step 1 — Source */}
        <div className="bg-surface px-5 py-4">
          <StepHeader n={1} label="Select source" status="done" />
          <select className="w-full rounded border border-fg bg-surface-2 px-3 py-2 font-mono text-[12px] text-fg focus:outline-none">
            <option>prod-postgres-iad</option>
            <option>prod-postgres-lhr</option>
            <option>billing-postgres</option>
            <option>clickhouse-analytics</option>
            <option>kv-namespace-prod-config</option>
            <option>unkey-prod-uploads</option>
          </select>
          <div className="mt-3 grid grid-cols-[100px_1fr] gap-x-2 gap-y-1.5 font-mono text-[10px]">
            <span className="text-fg-dim">type</span>
            <span className="text-fg">postgres 15.6</span>
            <span className="text-fg-dim">size</span>
            <span className="text-fg">3.2 GB</span>
            <span className="text-fg-dim">region</span>
            <span className="text-fg">iad1 (primary)</span>
            <span className="text-fg-dim">PITR window</span>
            <span className="text-cyan">7d · WAL granularity</span>
            <span className="text-fg-dim">compression</span>
            <span className="text-fg">zstd · 4.2× ratio</span>
          </div>
        </div>

        {/* Step 2 — Time scrubber */}
        <div className="bg-surface px-5 py-4">
          <StepHeader n={2} label="Pick point-in-time" status="active" />
          <TimeScrubber />
        </div>

        {/* Step 3 — Target */}
        <div className="bg-surface px-5 py-4">
          <StepHeader n={3} label="Restore target" status="pending" />
          <div className="space-y-2">
            <label className="flex cursor-pointer items-start gap-2.5 rounded border border-cyan/40 bg-cyan/[0.04] px-3 py-2.5">
              <input type="radio" defaultChecked className="mt-0.5 size-3 accent-cyan" />
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[12px] text-fg">New instance</div>
                <div className="mt-0.5 font-mono text-[10px] text-fg-muted">staging-restore-7</div>
                <div className="mt-1.5 font-mono text-[10px] text-fg-dim">isolated · no impact on production</div>
              </div>
            </label>
            <label className="flex cursor-not-allowed items-start gap-2.5 rounded border border-line bg-surface-2/40 px-3 py-2.5 opacity-60">
              <input type="radio" disabled className="mt-0.5 size-3" />
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[12px] text-fg">Overwrite existing</div>
                <div className="mt-0.5 font-mono text-[10px] text-fg-muted">prod-postgres-iad</div>
                <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[10px] text-red">
                  <svg className="size-2.5" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm0 4v5l-.001.117a1 1 0 0 0 .858.876L9 10v.882l-.117-.006A2 2 0 0 1 7 9V4h1Z" /></svg>
                  locked · admin approval required
                </div>
              </div>
            </label>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3 font-mono text-[10px]">
            <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2">
              <div className="text-fg-dim">est. cost</div>
              <div className="mono-num text-[13px] font-semibold text-fg">$0.84</div>
            </div>
            <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2">
              <div className="text-fg-dim">est. duration</div>
              <div className="mono-num text-[13px] font-semibold text-fg">4m 12s</div>
            </div>
          </div>
          <button className="mt-3 w-full rounded-md border border-cyan bg-cyan px-3 py-2 text-[12px] font-semibold text-canvas hover:bg-cyan/90">Begin restore →</button>
        </div>
      </div>
    </section>
  );
}

function StepHeader({ n, label, status }: { n: number; label: string; status: "done" | "active" | "pending" }) {
  const dot =
    status === "done" ? "bg-green text-canvas" :
    status === "active" ? "bg-cyan text-canvas" :
    "bg-surface-2 text-fg-dim border border-line-strong";
  return (
    <div className="mb-3 flex items-center gap-2">
      <span className={`grid size-5 shrink-0 place-items-center rounded-full font-mono text-[11px] font-semibold ${dot}`}>
        {status === "done" ? "✓" : n}
      </span>
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg">{label}</span>
      <span className={`ml-auto font-mono text-[10px] ${status === "active" ? "text-cyan" : status === "done" ? "text-green" : "text-fg-dim"}`}>
        {status === "done" ? "complete" : status === "active" ? "in progress" : "pending"}
      </span>
    </div>
  );
}

function TimeScrubber() {
  const days = ["Apr 24", "Apr 25", "Apr 26", "Apr 27", "Apr 28", "Apr 29", "Apr 30"];
  // markers along x axis (0..100)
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
  const cursor = 42; // Apr 27 14:18

  return (
    <div>
      <div className="rounded border border-line bg-surface-2/40 px-3 py-3">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="font-mono text-[11px] text-cyan">Apr 27 14:18 UTC</span>
          <span className="font-mono text-[10px] text-fg-dim">4d 22h ago · WAL offset 0x2c4f</span>
        </div>

        {/* timeline */}
        <div className="relative h-[68px]">
          {/* axis */}
          <div className="absolute left-0 right-0 top-[34px] h-px bg-line-strong" />
          {/* markers */}
          {markers.map((m, i) => (
            <div key={i} className="absolute" style={{ left: `${m.x}%`, top: 0 }}>
              <div className={`size-1.5 -translate-x-1/2 rounded-full ${m.kind === "incident" ? "bg-red" : "bg-fg-muted"}`} style={{ marginTop: "30px" }} />
              <div className={`absolute left-0 -translate-x-1/2 whitespace-nowrap font-mono text-[8px] uppercase tracking-wider ${m.kind === "incident" ? "text-red" : "text-fg-dim"}`} style={{ top: "44px" }}>
                {m.label}
              </div>
            </div>
          ))}
          {/* cursor */}
          <div className="absolute -translate-x-1/2" style={{ left: `${cursor}%`, top: 0 }}>
            <div className="h-[36px] w-px bg-cyan" />
            <div className="grid size-3 -translate-x-1/2 translate-y-[-7px] place-items-center rounded-full border-2 border-cyan bg-canvas">
              <span className="size-1 rounded-full bg-cyan" />
            </div>
          </div>
        </div>

        {/* day labels */}
        <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
          {days.map((d) => <span key={d}>{d}</span>)}
        </div>
      </div>

      {/* time controls */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <input
          type="text"
          defaultValue="2026-04-27 14:18:42"
          className="rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 font-mono text-[10px] text-fg focus:border-cyan focus:outline-none"
        />
        <input
          type="text"
          defaultValue="UTC · ms precision"
          readOnly
          className="rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 font-mono text-[10px] text-fg-muted focus:outline-none"
        />
      </div>

      <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
        {["1m ago", "1h ago", "1d ago", "before INC-205", "before INC-204"].map((l, i) => (
          <button key={l} className={`rounded border px-2 py-0.5 ${i === 4 ? "border-cyan/40 bg-cyan/[0.06] text-cyan" : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"}`}>{l}</button>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   RECENT RESTORES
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

function RecentRestores() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recent restores</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 30 days · 4 automated · 4 manual</div>
        </div>
        <Link to="/app/audit" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">↗ Audit log</Link>
      </div>
      <div className="grid grid-cols-[60px_1fr_120px_140px_70px_70px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>when</span>
        <span>source · target</span>
        <span>point</span>
        <span>by</span>
        <span className="text-right">duration</span>
        <span className="text-right">outcome</span>
      </div>
      {RESTORES.map((r, i) => <RestoreRow key={i} r={r} />)}
    </div>
  );
}

function RestoreRow({ r }: { r: Restore }) {
  const tone =
    r.outcome === "success" ? "text-green" :
    r.outcome === "partial" ? "text-amber" :
    r.outcome === "cancelled" ? "text-fg-muted" :
    "text-red";
  return (
    <div className="grid grid-cols-[60px_1fr_120px_140px_70px_70px] items-center gap-3 border-t border-line px-5 py-1.5 text-[11px] hover:bg-surface-2">
      <span className="font-mono text-[10px] text-fg-dim">{r.when}</span>
      <span className="min-w-0 truncate">
        <span className="font-mono text-[11px] text-fg">{r.source}</span>
        <span className="px-1 text-fg-dim">→</span>
        <span className="font-mono text-[11px] text-fg-muted">{r.target}</span>
      </span>
      <span className="font-mono text-[10px] text-fg-muted">{r.point}</span>
      <span className="flex items-center gap-1.5 truncate font-mono text-[10px] text-fg-muted">
        {r.avatar ? (
          <img src={r.avatar} alt={r.who} />
        ) : (
          <span className="grid size-3.5 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[7px] text-fg-dim">S</span>
        )}
        <span className="truncate">{r.who}</span>
      </span>
      <span className="mono-num text-right font-mono text-[10px] text-fg-muted">{r.duration}</span>
      <span className={`text-right font-mono text-[10px] uppercase tracking-wider ${tone}`}>{r.outcome}</span>
    </div>
  );
}

/* =========================================================================
   TEST-RESTORE SCHEDULE
   ========================================================================= */

function TestRestoreSchedule() {
  const weeks = [
    { wk: "wk-17", date: "Apr 27", source: "prod-postgres-iad", duration: "4m 11s", check: "PASS" },
    { wk: "wk-16", date: "Apr 20", source: "kv-namespace-prod-config", duration: "47s", check: "PASS" },
    { wk: "wk-15", date: "Apr 13", source: "prod-postgres-iad", duration: "4m 18s", check: "PASS" },
    { wk: "wk-14", date: "Apr 06", source: "clickhouse-analytics", duration: "12m 04s", check: "PASS" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Test-restore schedule</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Weekly · ephemeral · auto-verify checksums · auto-delete</div>
      </div>
      <div className="space-y-px bg-line">
        {weeks.map((w) => (
          <div key={w.wk} className="flex items-center gap-3 bg-surface px-5 py-2.5 font-mono text-[11px]">
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-dim">{w.wk}</span>
            <span className="text-fg-muted">{w.date}</span>
            <span className="truncate text-fg">{w.source}</span>
            <span className="ml-auto shrink-0 mono-num text-fg-dim">{w.duration}</span>
            <span className="shrink-0 rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-green">{w.check}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2/40 px-5 py-3">
        <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
          <div>
            <div className="text-fg-dim uppercase tracking-wider">4-week record</div>
            <div className="mono-num text-[14px] font-semibold text-green">4 / 4</div>
          </div>
          <div>
            <div className="text-fg-dim uppercase tracking-wider">next test</div>
            <div className="mono-num text-[14px] font-semibold text-fg">2d 18h</div>
          </div>
          <div>
            <div className="text-fg-dim uppercase tracking-wider">checksums</div>
            <div className="mono-num text-[14px] font-semibold text-fg">✓ all match</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   COMPLIANCE
   ========================================================================= */

function Compliance() {
  const rows = [
    { reg: "SOX", cat: "financial records", current: "7y · locked", evidence: "audit-archive-2024", to: "/app/buckets" as const, ok: true },
    { reg: "SOC 2 CC6.1", cat: "audit logs", current: "7y · WORM", evidence: "audit-archive-2025", to: "/app/buckets" as const, ok: true },
    { reg: "GDPR Art. 17", cat: "customer data post-delete", current: "90d", evidence: "kv-namespace-prod-config", to: "/app/kv" as const, ok: true },
    { reg: "ISO 27001 A.12.4", cat: "system logs", current: "30d", evidence: "log-drains", to: "/app/drains" as const, ok: true },
    { reg: "HIPAA §164.316", cat: "PHI access logs", current: "6y · encrypted", evidence: "audit-archive-2025", to: "/app/audit" as const, ok: true },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Compliance</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Retention requirements per regulation</div>
      </div>
      <div className="grid grid-cols-[110px_1fr_120px_30px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>regulation</span>
        <span>category · current</span>
        <span>evidence</span>
        <span className="text-right">ok</span>
      </div>
      {rows.map((r) => (
        <div key={r.reg} className="grid grid-cols-[110px_1fr_120px_30px] items-center gap-3 border-t border-line px-5 py-2 text-[11px]">
          <span className="font-mono text-[11px] text-fg">{r.reg}</span>
          <span className="min-w-0 truncate">
            <span className="text-fg-muted">{r.cat}</span>
            <span className="px-1 text-fg-dim">·</span>
            <span className="font-mono text-[11px] text-fg">{r.current}</span>
          </span>
          <Link to={r.to} className="truncate font-mono text-[10px] text-cyan hover:underline">{r.evidence} ↗</Link>
          <span className="text-right font-mono text-[11px] text-green">✓</span>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2/40 px-5 py-2.5 font-mono text-[10px] text-fg-muted">
        <Link to="/app/compliance" className="hover:text-fg">View full compliance posture →</Link>
      </div>
    </div>
  );
}

/* =========================================================================
   CROSS-REGION REPLICATION MAP
   ========================================================================= */

function CrossRegionMap() {
  const regions = [
    { code: "iad", city: "Ashburn", lat: "primary", count: 16, status: "primary", lag: "0ms" },
    { code: "lhr", city: "London", lat: "84ms", count: 16, status: "ok", lag: "84ms" },
    { code: "bom", city: "Mumbai", lat: "412ms", count: 14, status: "ok", lag: "412ms" },
    { code: "gru", city: "São Paulo", lat: "184ms", count: 12, status: "ok", lag: "184ms" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Cross-region replication</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Backup destinations · 4 regions · async replication</div>
        </div>
        <Link to="/app/topology" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">↗ Topology</Link>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line">
        {regions.map((r) => (
          <div key={r.code} className="bg-surface px-5 py-4">
            <div className="mb-1 flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${r.status === "primary" ? "bg-cyan ring-3 ring-cyan/15" : "bg-green"}`} />
              <span className="font-mono text-[13px] font-semibold text-fg">{r.code}</span>
              <span className="font-mono text-[10px] text-fg-dim">{r.city}</span>
              {r.status === "primary" && <span className="rounded border border-cyan/40 bg-cyan/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">primary</span>}
            </div>
            <div className="mt-2 grid grid-cols-[80px_1fr] gap-x-2 gap-y-1 font-mono text-[10px]">
              <span className="text-fg-dim">resources</span>
              <span className="mono-num text-fg">{r.count} replicated</span>
              <span className="text-fg-dim">replication lag</span>
              <span className={`mono-num ${r.status === "primary" ? "text-cyan" : "text-fg"}`}>{r.lag}</span>
              <span className="text-fg-dim">last verify</span>
              <span className="text-fg-muted">14m ago</span>
            </div>
            <div className="mt-2 flex h-1 gap-px overflow-hidden rounded bg-surface-2">
              {Array.from({ length: 16 }).map((_, i) => (
                <span key={i} className={`block flex-1 ${i < r.count ? (r.status === "primary" ? "bg-cyan" : "bg-green") : "bg-line-strong"}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2/40 px-5 py-2.5 font-mono text-[10px] text-fg-muted">
        Continuous async · iad → [lhr · bom · gru] · all destinations envelope-encrypted
      </div>
    </div>
  );
}

/* =========================================================================
   DR FOOTER
   ========================================================================= */

function DisasterRecoveryFooter() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-surface px-5 py-4">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Disaster recovery runbook</div>
          <div className="mb-1 text-[14px] font-semibold text-fg">Database failover · iad → lhr</div>
          <div className="mb-3 font-mono text-[11px] text-fg-muted">
            Step-by-step playbook for promoting <span className="text-fg">prod-postgres-lhr</span> to primary if iad becomes unreachable. Includes DNS cutover, connection draining, and verification.
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/app/runbooks" className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">Open runbook →</Link>
            <Link to="/app/incidents" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">↗ Incidents</Link>
            <Link to="/app/timeline" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">↗ Timeline</Link>
          </div>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">DR metrics</div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded border border-line bg-surface-2/40 px-3 py-2.5">
              <div className="font-mono text-[10px] text-fg-dim uppercase tracking-wider">MTTD est.</div>
              <div className="mono-num text-[20px] font-semibold tracking-tighter text-fg">2m 14s</div>
              <div className="font-mono text-[10px] text-green">↓ 18% vs Q1</div>
            </div>
            <div className="rounded border border-line bg-surface-2/40 px-3 py-2.5">
              <div className="font-mono text-[10px] text-fg-dim uppercase tracking-wider">MTTR est.</div>
              <div className="mono-num text-[20px] font-semibold tracking-tighter text-fg">11m 42s</div>
              <div className="font-mono text-[10px] text-green">↓ 22% vs Q1</div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-[100px_1fr] gap-x-2 gap-y-1 font-mono text-[10px]">
            <span className="text-fg-dim">last DR drill</span>
            <span className="text-fg">14d ago · PASS</span>
            <span className="text-fg-dim">next drill</span>
            <span className="text-fg">in 16d</span>
            <span className="text-fg-dim">runbook owner</span>
            <span className="text-fg">@chronark</span>
          </div>
        </div>
      </div>
    </section>
  );
}
