import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/key")({
  component: KeyDetail,
});

function KeyDetail() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <Activity />
      <Distribution />
      <Configuration />
      <Stream />
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">{children}</div>
  );
}

function SectionHead({ eyebrow, title, hint }: { eyebrow: string; title: string; hint?: string }) {
  return (
    <div className="mb-6 flex flex-col gap-1">
      <Eyebrow>{eyebrow}</Eyebrow>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-[22px] font-semibold tracking-tight">{title}</h2>
        {hint && <div className="text-[13px] text-fg-muted">{hint}</div>}
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="flex flex-col gap-8">
      <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/api" className="hover:text-fg">production-api</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">k_3xQv9LpZ8nFx72mV</span>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="size-2 rounded-full bg-green ring-4 ring-green/15" />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-green">Active</span>
          </div>
          <h1 className="font-mono text-[32px] font-semibold leading-tight tracking-tighter">
            k_3xQv9LpZ8nFx72mV
          </h1>
          <p className="max-w-xl text-[16px] leading-relaxed text-fg-muted">
            An enterprise key issued to{" "}
            <Link to="/v2/identity" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg-muted">
              fireworks-ai
            </Link>
            . Verifying healthy across four regions with no errors in the last 24 hours.
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium hover:bg-surface-2">Edit</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-4 py-2 text-[13px] font-medium text-amber hover:bg-amber/15">Rotate</button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-4 py-2 text-[13px] font-medium text-red hover:bg-red/15">Revoke</button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section>
      <Eyebrow>Last 24 hours</Eyebrow>
      <div className="mt-4 grid grid-cols-1 gap-10 border-t border-line pt-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="text-[14px] text-fg-muted">Verifications</div>
          <div className="mono-num mt-3 text-[56px] font-semibold leading-none tracking-tighter">412k</div>
          <div className="mono-num mt-4 text-[14px] text-green">+ 8% vs previous 24 hours</div>
        </div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-1 md:gap-10 md:border-l md:border-line md:pl-10">
          <div>
            <div className="text-[13px] text-fg-muted">p99 latency</div>
            <div className="mono-num mt-2 text-[28px] font-semibold tracking-tight">12<span className="ml-1 text-[14px] font-normal text-fg-muted">ms</span></div>
            <div className="mono-num mt-1 text-[12px] text-fg-dim">across 4 regions</div>
          </div>
          <div>
            <div className="text-[13px] text-fg-muted">Errors</div>
            <div className="mono-num mt-2 text-[28px] font-semibold tracking-tight text-green">0</div>
            <div className="mono-num mt-1 text-[12px] text-fg-dim">100% success rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Activity() {
  return (
    <section>
      <SectionHead eyebrow="Activity" title="Verifications per hour" hint="Last 7 days" />

      <div className="rounded-xl border border-line bg-surface p-6">
        <div className="mb-5 flex justify-end">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
            {["1h", "24h", "7d", "30d"].map((r, i) => (
              <a key={r} href="#" className={`rounded px-2.5 py-1 font-mono text-[11px] ${i === 2 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{r}</a>
            ))}
          </div>
        </div>

        <svg className="h-[220px] w-full" viewBox="0 0 600 180" preserveAspectRatio="none">
          {[20, 60, 100, 140].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
          {[[24, "20k"], [64, "15k"], [104, "10k"], [144, "5k"]].map(([y, l]) => (
            <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{l}</text>
          ))}
          <path d="M40,140 L80,135 L120,128 L160,118 L200,112 L240,98 L280,88 L320,75 L360,68 L400,55 L440,45 L480,38 L520,28 L560,22 L600,18 L600,160 L40,160 Z" fill="rgba(250,250,250,0.06)" />
          <path d="M40,140 L80,135 L120,128 L160,118 L200,112 L240,98 L280,88 L320,75 L360,68 L400,55 L440,45 L480,38 L520,28 L560,22 L600,18" fill="none" stroke="var(--color-fg)" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M40,40 L600,40" stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          <text x="595" y="36" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-amber)">5k/min ratelimit</text>
        </svg>

        <div className="mt-8 grid grid-cols-3 gap-6 border-t border-line pt-6">
          <div>
            <Eyebrow>Total · 7d</Eyebrow>
            <div className="mono-num mt-2 text-[22px] font-semibold tracking-tight">2.81M</div>
          </div>
          <div>
            <Eyebrow>Peak · /min</Eyebrow>
            <div className="mono-num mt-2 text-[22px] font-semibold tracking-tight">4,712</div>
          </div>
          <div>
            <Eyebrow>Growth</Eyebrow>
            <div className="mono-num mt-2 text-[22px] font-semibold tracking-tight text-green">+38%</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Distribution() {
  const regions = [
    { name: "us-east-1", city: "iad", share: 68, req: "284k" },
    { name: "eu-west-1", city: "lhr", share: 22, req: "92k" },
    { name: "ap-south-1", city: "bom", share: 8, req: "32k" },
    { name: "sa-east-1", city: "gru", share: 2, req: "4k" },
  ];
  return (
    <section>
      <SectionHead eyebrow="Geography" title="Where verifications happen" hint="Last 24 hours" />

      <div className="rounded-xl border border-line bg-surface">
        {regions.map((r, i) => (
          <div
            key={r.name}
            className={`grid grid-cols-[1fr_auto_180px_60px] items-center gap-6 px-6 py-5 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <div className="flex flex-col">
              <span className="font-mono text-[14px] text-fg">{r.name}</span>
              <span className="mt-0.5 font-mono text-[11px] text-fg-dim">{r.city}</span>
            </div>
            <span className="mono-num text-[15px] text-fg">{r.req}</span>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${r.share}%` }} />
            </span>
            <span className="mono-num text-right text-[13px] text-fg-muted">{r.share}%</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Configuration() {
  return (
    <section>
      <SectionHead eyebrow="Configuration" title="Identity, limits, and access" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card title="Owner">
          <Link to="/v2/identity" className="flex items-center gap-3 rounded-md border border-line bg-surface-2 px-3 py-3 hover:bg-line">
            <span className="size-9 shrink-0 rounded-md bg-gradient-to-br from-amber to-red" />
            <div className="min-w-0">
              <div className="text-[14px] font-medium">fireworks-ai</div>
              <div className="font-mono text-[11px] text-fg-dim">id_2x8Nm9pQrSt4Vw</div>
            </div>
            <span className="ml-auto text-fg-dim">→</span>
          </Link>
          <Row label="Total keys" value="142" />
          <Row label="Plan" value="enterprise" />
          <Row label="Created" value="Apr 12, 2026" />
          <Row label="Created by" value="chronark" />
        </Card>

        <Card title="Ratelimit" right={<a href="#" className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted hover:text-fg">Edit</a>}>
          <div className="mono-num text-[28px] font-semibold tracking-tight">
            5,000 <span className="text-[13px] font-normal text-fg-muted">/min</span>
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-amber" style={{ width: "94%" }} />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[11px]">
            <span className="text-fg-muted">peak 4,712 / 5,000</span>
            <span className="text-amber">94% util</span>
          </div>
          <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4">
            <Row label="Strategy" value="sliding window" />
            <Row label="Refill" value="5,000 / 60s" />
            <Row label="Burst" value="+1,000" />
          </div>
        </Card>

        <Card title="Permissions" right={<a href="#" className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted hover:text-fg">Edit</a>}>
          <div className="flex flex-col gap-3">
            {[
              ["api.keys.verify", true],
              ["api.keys.read", true],
              ["api.ratelimit.check", true],
              ["api.keys.create", false],
              ["api.keys.delete", false],
            ].map(([p, on]) => (
              <div key={p as string} className="flex items-center justify-between font-mono text-[12px]">
                <span className={on ? "text-fg" : "text-fg-dim line-through"}>{p}</span>
                <span className={`text-[10px] uppercase tracking-[0.12em] ${on ? "text-green" : "text-fg-dim"}`}>{on ? "granted" : "—"}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Metadata" right={<a href="#" className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted hover:text-fg">Edit</a>}>
          <pre className="rounded border border-line bg-surface-2 p-3 font-mono text-[11px] leading-relaxed text-fg-muted">
{`{
  "machine_id": "node-32",
  "region": "us-east-1",
  "tier": "enterprise",
  "created_for": "prod-cluster-A"
}`}
          </pre>
        </Card>

        <Card title="Settings">
          <div className="flex flex-col gap-3">
            <Row label="Expiry" value="never" />
            <Row label="Auto-rotate" value="disabled" muted />
            <Row label="Webhook on revoke" value="enabled" tone="green" />
            <Row label="Audit retention" value="90 days" />
            <Row label="Risk score" value="24 / 100" />
          </div>
        </Card>

        <Card title="Last seen">
          <div className="font-mono text-[14px] text-fg">just now</div>
          <div className="mt-1 font-mono text-[11px] text-fg-muted">147.182.231.4 · us-east-1</div>
          <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4">
            <Row label="Anomalies" value="none" tone="green" />
            <Row label="Failed checks · 7d" value="0" />
          </div>
        </Card>
      </div>
    </section>
  );
}

function Stream() {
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
    <section>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Eyebrow>Live stream</Eyebrow>
          <div className="flex items-baseline gap-3">
            <h2 className="text-[22px] font-semibold tracking-tight">Recent verifications</h2>
            <span className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-cyan" />
              </span>
              <span className="font-mono text-[11px] text-fg-muted">142/min</span>
            </span>
          </div>
        </div>
        <Link to="/v2/logs" className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted hover:text-fg">
          Open logs →
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[60px_1fr_120px_100px] items-center gap-4 border-b border-line px-6 py-3">
          <Eyebrow>Time</Eyebrow>
          <Eyebrow>Source</Eyebrow>
          <Eyebrow>Latency</Eyebrow>
          <div className="text-right"><Eyebrow>Result</Eyebrow></div>
        </div>
        {events.map((e, i) => {
          const tone =
            e.res === "valid" ? "text-fg-muted" : e.res === "ratelimit" ? "text-amber" : "text-red";
          return (
            <div
              key={i}
              className="grid grid-cols-[60px_1fr_120px_100px] items-center gap-4 border-t border-line px-6 py-3.5 font-mono text-[12px]"
            >
              <span className="text-fg-dim">{e.ts}</span>
              <div className="flex items-center gap-3">
                <span className="text-fg">{e.ip}</span>
                <span className="text-fg-dim">{e.region}</span>
              </div>
              <span className="text-fg-muted">{e.lat}</span>
              <span className={`text-right ${tone}`}>{e.res}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Card({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6">
      <div className="flex items-center justify-between">
        <Eyebrow>{title}</Eyebrow>
        {right}
      </div>
      {children}
    </div>
  );
}

function Row({ label, value, tone, muted }: { label: string; value: string; tone?: "green"; muted?: boolean }) {
  const valueClass =
    tone === "green" ? "text-green" : muted ? "text-fg-dim" : "text-fg";
  return (
    <div className="flex items-center justify-between text-[12px]">
      <span className="text-fg-muted">{label}</span>
      <span className={`font-mono ${valueClass}`}>{value}</span>
    </div>
  );
}
