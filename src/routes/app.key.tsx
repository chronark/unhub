import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/key")({
  component: KeyDetail,
});

function KeyDetail() {
  return (
    <>
      <Header />
      <Stats />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <Main />
        <Side />
      </div>
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <Link to="/app/api">production-api</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">k_3xQv9LpZ8nFx72mV</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="font-mono text-[24px] font-semibold leading-[1.1] tracking-tighter">k_3xQv9LpZ8nFx72mV</h1>
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">active</span>
          <button className="rounded-md border border-line-strong bg-surface px-2 py-1 text-[11px] text-fg-muted hover:bg-surface-2">📋 copy id</button>
        </div>
        <div className="mt-1.5 text-xs text-fg-muted">
          owned by <Link to="/app/identity" className="border-b border-fg-dim pb-px text-fg">fireworks-ai</Link>
          {" · "}created Apr 12, 2026 by chronark
          {" · "}last used <strong className="text-fg">just now</strong> from <code className="font-mono text-[11px]">us-east-1</code>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Edit</button>
        <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-2 text-[13px] font-medium text-amber hover:bg-amber/15">Rotate</button>
        <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-2 text-[13px] font-medium text-red hover:bg-red/15">Revoke</button>
      </div>
    </section>
  );
}

function Stats() {
  const k = [
    { lbl: "Verifications · 24h", v: "412k", delta: "↑ 8% vs prev", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Ratelimit", v: "5k", unit: "/min", delta: "94% utilization peak", color: "amber" as const, spark: "M0,18 L20,16 L40,14 L60,11 L80,4" },
    { lbl: "p99 latency", v: "12", unit: "ms", delta: "across 4 regions", spark: "M0,12 L20,11 L40,12 L60,11 L80,12" },
    { lbl: "Errors", v: "0", delta: "100% success rate", up: true, spark: "M0,18 L80,18" },
    { lbl: "Risk score", v: "24", unit: "/100", delta: "no anomalies", spark: "M0,16 L80,16" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

function Main() {
  return (
    <div className="flex flex-col gap-4">
      <UsageChart />
      <RegionMap />
      <RecentVerifications />
    </div>
  );
}

function UsageChart() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Usage</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Verifications per hour · last 7 days</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
          {["1h", "24h", "7d", "30d"].map((r, i) => (
            <a key={r} href="#" className={`rounded px-2 py-0.5 font-mono text-[10px] ${i === 2 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
          ))}
        </div>
      </div>
      <svg className="h-[180px] w-full" viewBox="0 0 600 180" preserveAspectRatio="none">
        {[20, 60, 100, 140].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
        {[[24, "20k"], [64, "15k"], [104, "10k"], [144, "5k"]].map(([y, l]) => (
          <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{l}</text>
        ))}
        {/* Verifications area */}
        <path d="M40,140 L80,135 L120,128 L160,118 L200,112 L240,98 L280,88 L320,75 L360,68 L400,55 L440,45 L480,38 L520,28 L560,22 L600,18 L600,160 L40,160 Z" fill="rgba(250,250,250,0.06)" />
        <path d="M40,140 L80,135 L120,128 L160,118 L200,112 L240,98 L280,88 L320,75 L360,68 L400,55 L440,45 L480,38 L520,28 L560,22 L600,18" fill="none" stroke="var(--color-fg)" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Ratelimit overlay (dashed amber) */}
        <path d="M40,40 L600,40" stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
        <text x="595" y="36" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-amber)">5k/min ratelimit</text>
      </svg>
      <div className="mt-3 grid grid-cols-3 gap-3 border-t border-line pt-3">
        <div><div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">total · 7d</div><div className="mono-num text-base font-semibold">2.81 M</div></div>
        <div><div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">peak · /min</div><div className="mono-num text-base font-semibold">4,712</div></div>
        <div><div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">growth</div><div className="mono-num text-base font-semibold text-green">+38%</div></div>
      </div>
    </div>
  );
}

function RegionMap() {
  const regions = [
    { name: "us-east-1", city: "iad", share: 68, req: "284k" },
    { name: "eu-west-1", city: "lhr", share: 22, req: "92k" },
    { name: "ap-south-1", city: "bom", share: 8, req: "32k" },
    { name: "sa-east-1", city: "gru", share: 2, req: "4k" },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <div className="mb-4">
        <h3 className="text-[13px] font-medium">Geographic distribution</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Verifications by region · last 24 hours</div>
      </div>
      {regions.map((r) => (
        <div key={r.name} className="grid grid-cols-[140px_60px_1fr_60px] items-center gap-3 border-t border-line py-2.5 text-xs first:border-t-0">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
            <span className="size-1.5 rounded-full bg-fg-muted" />
            <span className="text-fg">{r.name}</span>
            <span className="text-fg-dim">· {r.city}</span>
          </span>
          <span className="mono-num text-right text-[11px] text-fg">{r.req}</span>
          <span className="h-1.5 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-fg-muted" style={{ width: `${r.share}%` }} /></span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{r.share}%</span>
        </div>
      ))}
    </div>
  );
}

function RecentVerifications() {
  const events = [
    { ts: "now", region: "iad1", lat: "8ms", res: "valid", ip: "147.182.231.4" },
    { ts: "1s", region: "iad1", lat: "9ms", res: "valid", ip: "147.182.231.4" },
    { ts: "1s", region: "iad1", lat: "11ms", res: "valid", ip: "147.182.231.7" },
    { ts: "2s", region: "lhr1", lat: "12ms", res: "valid", ip: "203.0.113.42" },
    { ts: "2s", region: "iad1", lat: "8ms", res: "valid", ip: "147.182.231.4" },
    { ts: "3s", region: "iad1", lat: "9ms", res: "valid", ip: "147.182.231.4" },
    { ts: "3s", region: "iad1", lat: "112ms", res: "ratelimit", ip: "147.182.231.4" },
    { ts: "4s", region: "iad1", lat: "8ms", res: "valid", ip: "147.182.231.4" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="text-[13px] font-medium">Recent verifications</span>
        <span className="font-mono text-[11px] text-fg-muted">tail · 142/min</span>
        <Link to="/app/logs" className="ml-auto text-xs text-fg-muted hover:text-fg">Open logs →</Link>
      </div>
      {events.map((e, i) => {
        const tone = e.res === "valid" ? "text-fg-muted" : e.res === "ratelimit" ? "text-amber" : "text-red";
        return (
          <div key={i} className="grid grid-cols-[50px_1fr_80px_60px_70px] items-center gap-3 border-t border-line px-5 py-1.5 font-mono text-[11px]">
            <span className="text-fg-dim">{e.ts}</span>
            <span className="text-fg">{e.ip}</span>
            <span className="text-fg-dim">{e.region}</span>
            <span className="text-right text-fg-muted">{e.lat}</span>
            <span className={`text-right ${tone}`}>{e.res}</span>
          </div>
        );
      })}
    </div>
  );
}

function Side() {
  return (
    <aside className="flex flex-col gap-4">
      <Box title="Identity">
        <Link to="/app/identity" className="flex items-center gap-3 rounded-md border border-line bg-surface-2 px-3 py-2.5 hover:bg-line">
          <span className="size-8 shrink-0 rounded-md bg-gradient-to-br from-amber to-red" />
          <div className="min-w-0">
            <div className="text-[13px] font-medium">fireworks-ai</div>
            <div className="font-mono text-[10px] text-fg-dim">id_2x8Nm9pQrSt4Vw</div>
          </div>
          <span className="ml-auto text-fg-dim">→</span>
        </Link>
        <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
          <div><span className="text-fg-muted">Total keys</span> <span className="font-mono font-medium text-fg">142</span></div>
          <div><span className="text-fg-muted">Plan</span> <span className="font-mono font-medium text-fg">enterprise</span></div>
        </div>
      </Box>

      <Box title="Permissions" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">Edit</a>}>
        <div className="flex flex-col gap-1">
          {[
            ["api.keys.verify", true],
            ["api.keys.read", true],
            ["api.ratelimit.check", true],
            ["api.keys.create", false],
            ["api.keys.delete", false],
          ].map(([p, on]) => (
            <div key={p as string} className="flex items-center justify-between font-mono text-[11px]">
              <span className={on ? "text-fg" : "text-fg-dim line-through"}>{p}</span>
              <span className={`text-[9px] uppercase tracking-wider ${on ? "text-green" : "text-fg-dim"}`}>{on ? "granted" : "—"}</span>
            </div>
          ))}
        </div>
      </Box>

      <Box title="Ratelimit" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">Edit</a>}>
        <div className="font-mono text-[20px] font-semibold tracking-tight">5,000 <span className="text-[11px] font-normal text-fg-muted">/min</span></div>
        <div className="mt-2 h-1.5 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-amber" style={{ width: "94%" }} /></div>
        <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-fg-muted">
          <span>peak · 4,712 / 5,000</span>
          <span className="text-amber">94% util</span>
        </div>
        <div className="mt-3 border-t border-line pt-2.5 text-[11px] text-fg-muted">
          <div className="flex justify-between"><span>Strategy</span><span className="font-mono text-fg">sliding window</span></div>
          <div className="flex justify-between"><span>Refill</span><span className="font-mono text-fg">5,000 / 60s</span></div>
          <div className="flex justify-between"><span>Burst</span><span className="font-mono text-fg">+1,000</span></div>
        </div>
      </Box>

      <Box title="Metadata" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">Edit</a>}>
        <pre className="rounded border border-line bg-surface-2 p-2.5 font-mono text-[10px] leading-relaxed text-fg-muted">
{`{
  "machine_id": "node-32",
  "region": "us-east-1",
  "tier": "enterprise",
  "created_for": "prod-cluster-A"
}`}
        </pre>
      </Box>

      <Box title="Settings">
        <div className="flex flex-col gap-2 text-[11px]">
          <div className="flex items-center justify-between"><span className="text-fg-muted">Expiry</span><span className="font-mono text-fg">never</span></div>
          <div className="flex items-center justify-between"><span className="text-fg-muted">Auto-rotate</span><span className="font-mono text-fg-dim">disabled</span></div>
          <div className="flex items-center justify-between"><span className="text-fg-muted">Webhook on revoke</span><span className="font-mono text-green">enabled</span></div>
          <div className="flex items-center justify-between"><span className="text-fg-muted">Audit retention</span><span className="font-mono text-fg">90 days</span></div>
        </div>
      </Box>
    </aside>
  );
}

function Box({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <h4 className="mb-3 flex items-center justify-between text-[12px] font-semibold">{title}{right}</h4>
      {children}
    </div>
  );
}
