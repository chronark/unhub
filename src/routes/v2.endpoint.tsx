import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/endpoint")({
  component: RouteDetail,
});

function RouteDetail() {
  return (
    <div className="flex flex-col gap-12">
      <Header />
      <Hero />
      <Performance />
      <Distribution />
      <SchemaSection />
      <OperationsSection />
      <AnomaliesSection />
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-fg-dim">
      {children}
    </div>
  );
}

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-6 flex flex-col gap-1.5">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-[22px] font-semibold tracking-tight text-fg">{title}</h2>
      {sub && <p className="text-[14px] text-fg-muted">{sub}</p>}
    </div>
  );
}

function Header() {
  return (
    <section>
      <div className="mb-5 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/api" className="hover:text-fg">APIs</Link>
        <span className="text-fg-dim">/</span>
        <span>production-api</span>
        <span className="text-fg-dim">/</span>
        <span>Routes</span>
      </div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <div className="mb-3 flex items-center gap-3">
            <span className="rounded-md border border-green/30 bg-green/15 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-green">POST</span>
            <span className="inline-flex items-center gap-2 text-[12px] text-fg-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-cyan ring-3 ring-cyan/15 [box-shadow:0_0_8px_rgba(34,211,238,0.5)]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">live</span>
            </span>
          </div>
          <h1 className="font-mono text-[34px] font-semibold leading-[1.05] tracking-tight text-fg">/v1/keys.verify</h1>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-fg-muted">
            Hot path for key validation. Handled by{" "}
            <Link to="/v2/deploy" className="font-mono text-fg hover:underline">auth-api · v1.42.3</Link>{" "}
            across 4 regions, governed by OpenAPI <a href="#" className="font-mono text-fg hover:underline">v0.18</a>.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Link to="/v2/playground" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Playground</Link>
          <Link to="/v2/logs" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Open logs</Link>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Export OpenAPI</button>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="rounded-2xl border border-line bg-surface p-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className="flex flex-col gap-2">
          <Eyebrow>Throughput · live</Eyebrow>
          <div className="mono-num text-[56px] font-semibold leading-none tracking-tight text-fg">
            3,201
            <span className="ml-2 text-[18px] font-normal text-fg-muted">req/s</span>
          </div>
          <div className="mt-2 text-[14px] text-fg-muted">
            <span className="text-green">+8.4%</span> vs prior 30 days · 8.32 B requests served
          </div>
          <svg className="mt-4 h-14 w-full" viewBox="0 0 400 56" preserveAspectRatio="none">
            <path
              d="M0,42 L20,40 L40,38 L60,36 L80,34 L100,30 L120,28 L140,26 L160,24 L180,22 L200,20 L220,18 L240,16 L260,14 L280,16 L300,12 L320,14 L340,10 L360,8 L380,6 L400,4 L400,56 L0,56 Z"
              fill="rgba(52,211,153,0.10)"
            />
            <path
              d="M0,42 L20,40 L40,38 L60,36 L80,34 L100,30 L120,28 L140,26 L160,24 L180,22 L200,20 L220,18 L240,16 L260,14 L280,16 L300,12 L320,14 L340,10 L360,8 L380,6 L400,4"
              fill="none"
              stroke="var(--color-green)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="flex flex-col gap-2 lg:border-l lg:border-line lg:pl-10">
          <Eyebrow>p99 latency</Eyebrow>
          <div className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">
            71<span className="ml-1 text-[16px] font-normal text-fg-muted">ms</span>
          </div>
          <div className="mt-2 text-[13px] text-fg-muted">
            Target 150ms · spike to <span className="text-amber font-mono">142ms</span> on day 22
          </div>
          <div className="mt-4 flex flex-col gap-1.5 text-[13px]">
            <Stat label="p50" value="8ms" />
            <Stat label="p95" value="32ms" />
          </div>
        </div>
        <div className="flex flex-col gap-2 lg:border-l lg:border-line lg:pl-10">
          <Eyebrow>Reliability</Eyebrow>
          <div className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">
            99.98<span className="ml-1 text-[16px] font-normal text-fg-muted">%</span>
          </div>
          <div className="mt-2 text-[13px] text-fg-muted">
            642 errors of 2.7M last 24h · cache hit <span className="text-cyan font-mono">87.4%</span>
          </div>
          <div className="mt-4 flex flex-col gap-1.5 text-[13px]">
            <Stat label="error rate" value="0.02%" />
            <Stat label="cache saved" value="412ms p99" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</span>
      <span className="mono-num text-[14px] text-fg">{value}</span>
    </div>
  );
}

function Performance() {
  return (
    <section>
      <SectionHeader
        eyebrow="Performance"
        title="Throughput and latency"
        sub="30-day window. p99 spike on day 22 correlates with deploy v2.0.119."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-line bg-surface p-6">
          <div className="mb-5 flex items-baseline justify-between">
            <h3 className="text-[16px] font-semibold tracking-tight text-fg">Throughput</h3>
            <span className="font-mono text-[11px] text-fg-dim">req/s · 30d</span>
          </div>
          <svg className="h-[200px] w-full" viewBox="0 0 800 220" preserveAspectRatio="none">
            {[20, 70, 120, 170].map((y) => (
              <line key={y} x1="40" y1={y} x2="800" y2={y} stroke="var(--color-line)" />
            ))}
            {[[24, "5k"], [74, "3.75k"], [124, "2.5k"], [174, "1.25k"]].map(([y, label]) => (
              <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
            ))}
            {[[100, "Apr 1"], [380, "Apr 15"], [660, "Apr 29"]].map(([x, label]) => (
              <text key={String(x)} x={x as number} y="208" textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
            ))}
            <path
              fill="rgba(250,250,250,0.06)"
              d="M40,135 L100,124 L160,112 L220,104 L280,94 L340,82 L400,72 L460,62 L520,52 L580,42 L640,32 L700,32 L760,30 L800,22 L800,180 L40,180 Z"
            />
            <line x1="528" y1="20" x2="528" y2="180" stroke="var(--color-amber)" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
            <text x="532" y="32" className="font-mono text-[9px]" fill="var(--color-amber)">day 22 · v2.0.119</text>
            <path
              fill="none"
              stroke="var(--color-fg)"
              strokeWidth="1.6"
              strokeLinejoin="round"
              d="M40,135 L100,124 L160,112 L220,104 L280,94 L340,82 L400,72 L460,62 L520,52 L580,42 L640,32 L700,32 L760,30 L800,22"
            />
          </svg>
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
            <FootStat label="Total" value="8.32 B" suffix=" req" />
            <FootStat label="Peak" value="5,142" suffix=" rps" />
            <FootStat label="Growth" value="+38%" valueClass="text-green" />
          </div>
        </div>
        <div className="rounded-xl border border-line bg-surface p-6">
          <div className="mb-5 flex items-baseline justify-between">
            <h3 className="text-[16px] font-semibold tracking-tight text-fg">Latency percentiles</h3>
            <span className="font-mono text-[11px] text-fg-dim">p50 / p95 / p99</span>
          </div>
          <svg className="h-[200px] w-full" viewBox="0 0 800 200" preserveAspectRatio="none">
            {[20, 65, 110, 155].map((y) => (
              <line key={y} x1="40" y1={y} x2="800" y2={y} stroke="var(--color-line)" />
            ))}
            {[[24, "200ms"], [69, "150"], [114, "100"], [159, "50"]].map(([y, label]) => (
              <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
            ))}
            {[[100, "Apr 1"], [380, "Apr 15"], [660, "Apr 29"]].map(([x, label]) => (
              <text key={String(x)} x={x as number} y="186" textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
            ))}
            <path
              fill="none"
              stroke="var(--color-fg-dim)"
              strokeWidth="1.4"
              strokeLinejoin="round"
              d="M40,148 L160,148 L320,148 L480,147 L640,148 L800,148"
            />
            <path
              fill="none"
              stroke="var(--color-fg-muted)"
              strokeWidth="1.5"
              strokeLinejoin="round"
              d="M40,128 L160,124 L320,126 L480,126 L640,126 L800,126"
            />
            <path
              fill="none"
              stroke="var(--color-fg)"
              strokeWidth="1.7"
              strokeLinejoin="round"
              d="M40,108 L160,104 L320,106 L480,108 L520,28 L560,52 L640,98 L800,106"
            />
            <circle cx="520" cy="28" r="3" fill="var(--color-amber)" />
            <text x="528" y="22" className="font-mono text-[9px]" fill="var(--color-amber)">142ms · v2.0.119</text>
          </svg>
          <div className="mt-6 grid grid-cols-4 gap-4 border-t border-line pt-5">
            <FootStat label="p50" value="8" suffix="ms" />
            <FootStat label="p90" value="21" suffix="ms" />
            <FootStat label="p95" value="32" suffix="ms" />
            <FootStat label="p99" value="71" suffix="ms" />
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-xl border border-line bg-surface p-6">
        <div className="mb-5 flex items-baseline justify-between">
          <h3 className="text-[16px] font-semibold tracking-tight text-fg">Status code share</h3>
          <span className="font-mono text-[11px] text-fg-dim">stacked daily · 30d</span>
        </div>
        <svg className="h-[180px] w-full" viewBox="0 0 800 200" preserveAspectRatio="none">
          {[20, 65, 110, 155].map((y) => (
            <line key={y} x1="40" y1={y} x2="800" y2={y} stroke="var(--color-line)" />
          ))}
          <path fill="rgba(52,211,153,0.45)" d="M40,30 L160,30 L320,30 L480,30 L520,38 L640,28 L800,28 L800,170 L40,170 Z" />
          <path fill="rgba(251,191,36,0.45)" d="M40,22 L160,22 L320,22 L480,22 L520,30 L640,20 L800,20 L800,30 L640,28 L520,38 L480,30 L320,30 L160,30 L40,30 Z" />
          <path fill="rgba(248,113,113,0.55)" d="M40,16 L160,16 L320,16 L480,16 L520,20 L640,15 L800,15 L800,17 L640,17 L520,24 L480,18 L320,18 L160,18 L40,18 Z" />
        </svg>
        <div className="mt-6 grid grid-cols-2 gap-6 border-t border-line pt-5 sm:grid-cols-4">
          <FootStat label="200 ok" value="8.30 B" suffix=" · 99.74%" />
          <FootStat label="401 invalid" value="18.4 M" suffix=" · 0.22%" />
          <FootStat label="429 limited" value="2.84 M" suffix=" · 0.034%" />
          <FootStat label="5xx upstream" value="642 k" valueClass="text-red" suffix=" · 0.008%" />
        </div>
      </div>
    </section>
  );
}

function FootStat({
  label,
  value,
  suffix,
  valueClass,
}: {
  label: string;
  value: string;
  suffix?: string;
  valueClass?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</span>
      <span className={`mono-num text-[18px] font-semibold tracking-tight ${valueClass ?? "text-fg"}`}>
        {value}
        {suffix && <span className="text-[12px] font-normal text-fg-muted">{suffix}</span>}
      </span>
    </div>
  );
}

function Distribution() {
  return (
    <section>
      <SectionHeader
        eyebrow="Distribution"
        title="Where the traffic comes from"
        sub="One identity owns most volume. One region is drifting."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <TopConsumers />
        <RegionDistribution />
      </div>
    </section>
  );
}

function TopConsumers() {
  const rows: Array<[string, string, number, string, string]> = [
    ["fireworks-ai", "ws_fireworks_xa3", 92, "1.84 M", "9ms"],
    ["cal.com", "ws_calcom_92k", 18, "412 k", "11ms"],
    ["mintlify", "ws_mintlify_pl", 12, "284 k", "10ms"],
    ["midday", "ws_midday_q4n", 8, "184 k", "12ms"],
    ["dub", "ws_dub_sf2", 5, "121 k", "9ms"],
    ["resend", "ws_resend_qe1", 1, "28 k", "10ms"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="mb-5 flex items-baseline justify-between">
        <h3 className="text-[16px] font-semibold tracking-tight text-fg">Top consumers</h3>
        <a href="#" className="text-[12px] text-fg-muted hover:text-fg">All identities</a>
      </div>
      <p className="mb-5 text-[13px] text-fg-muted">
        <span className="font-mono text-fg">fireworks-ai</span> drives <span className="text-fg">57.4%</span> of total traffic.
      </p>
      <div className="grid grid-cols-[1fr_80px_60px] gap-4 border-b border-line pb-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>Identity</span>
        <span className="text-right">req/24h</span>
        <span className="text-right">mean</span>
      </div>
      {rows.map(([name, ws, share, req, mean]) => (
        <Link
          key={name}
          to="/v2/identity"
          className="grid grid-cols-[1fr_80px_60px] items-center gap-4 border-b border-line py-3.5 text-[13px] last:border-b-0 hover:bg-surface-2"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="truncate font-medium text-fg">{name}</span>
              <span className="h-1 w-16 overflow-hidden rounded bg-surface-2">
                <span className="block h-full bg-fg-muted" style={{ width: `${share}%` }} />
              </span>
            </div>
            <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">{ws}</div>
          </div>
          <span className="mono-num text-right text-[13px] text-fg">{req}</span>
          <span className="mono-num text-right text-[13px] text-fg-muted">{mean}</span>
        </Link>
      ))}
    </div>
  );
}

function RegionDistribution() {
  const regions: Array<[string, string, number, string, boolean?]> = [
    ["us-east-1", "iad", 78, "65ms"],
    ["eu-west-1", "lhr", 48, "82ms"],
    ["ap-south-1", "bom", 22, "98ms"],
    ["sa-east-1", "gru", 12, "210ms", true],
  ];
  return (
    <div className="flex flex-col rounded-xl border border-line bg-surface p-6">
      <div className="mb-5 flex items-baseline justify-between">
        <h3 className="text-[16px] font-semibold tracking-tight text-fg">By region</h3>
        <a href="#" className="text-[12px] text-fg-muted hover:text-fg">Map</a>
      </div>
      <div className="flex flex-col">
        {regions.map(([name, city, load, p99, amber]) => (
          <div key={name} className="grid grid-cols-[140px_1fr_70px] items-center gap-3 border-b border-line py-3.5 text-[13px] last:border-b-0">
            <span className="inline-flex items-center gap-2 font-mono text-[12px] text-fg">
              <span className={`size-1.5 rounded-full ${amber ? "bg-amber [box-shadow:0_0_4px_rgba(251,191,36,0.5)]" : "bg-fg-muted"}`} />
              {name}
              <span className="text-[11px] text-fg-dim">{city}</span>
            </span>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${amber ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${load}%` }} />
            </span>
            <span className={`mono-num text-right text-[13px] ${amber ? "text-amber" : "text-fg"}`}>{p99}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-md border border-amber/25 bg-amber/[0.04] px-4 py-3 text-[12px] leading-relaxed text-fg-muted">
        <span className="font-mono text-amber">gru1</span> p99 is <span className="font-mono text-amber">+112ms</span> above other regions. Cross-region call to <code className="font-mono text-fg">auth-cache · iad</code> suspected.
      </div>
    </div>
  );
}

function SchemaSection() {
  return (
    <section>
      <SectionHeader
        eyebrow="Schema"
        title="Request and response"
        sub="Derived from OpenAPI · production-api v0.18"
      />
      <div className="rounded-xl border border-line bg-surface p-6">
        <div className="mb-5 flex flex-wrap gap-1.5">
          {["Request", "Response", "Errors"].map((t, i) => (
            <button
              key={t}
              className={`rounded-md border px-3 py-1.5 text-[12px] ${
                i === 0
                  ? "border-line-strong bg-surface-2 text-fg"
                  : "border-line bg-surface text-fg-muted hover:text-fg"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <Eyebrow>Request body · application/json</Eyebrow>
              <a href="#" className="font-mono text-[11px] text-fg-dim hover:text-fg">Copy</a>
            </div>
            <pre className="overflow-x-auto rounded-lg border border-line bg-surface-2 p-4 font-mono text-[12px] leading-[1.8] text-fg-muted">
{`{
  `}<span className="text-cyan">"key"</span>{`: `}<span className="text-amber">"uk_live_2x8Nm9pQ…"</span>{`,        `}<span className="text-fg-dim">// </span><span className="text-red">required</span>{`
  `}<span className="text-cyan">"apiId"</span>{`: `}<span className="text-amber">"api_3xQv9LpKn"</span>{`,            `}<span className="text-fg-dim">// </span><span className="text-red">required</span>{`
  `}<span className="text-cyan">"ratelimit"</span>{`: {
    `}<span className="text-cyan">"cost"</span>{`: `}<span className="text-green">1</span>{`                       `}<span className="text-fg-dim">// optional</span>{`
  },
  `}<span className="text-cyan">"identity"</span>{`: {
    `}<span className="text-cyan">"externalId"</span>{`: `}<span className="text-amber">"user_812"</span>{`           `}<span className="text-fg-dim">// optional</span>{`
  },
  `}<span className="text-cyan">"tags"</span>{`: [`}<span className="text-amber">"region:iad"</span>{`, `}<span className="text-amber">"plan:pro"</span>{`]
}`}
            </pre>
            <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-fg-dim">
              <span className="rounded border border-line bg-surface-2 px-2 py-0.5">key required</span>
              <span className="rounded border border-line bg-surface-2 px-2 py-0.5">apiId required</span>
              <span className="rounded border border-line bg-surface-2 px-2 py-0.5">max 4 KB</span>
              <span className="rounded border border-line bg-surface-2 px-2 py-0.5">2 examples</span>
            </div>
          </div>
          <div>
            <div className="mb-3 flex items-center justify-between">
              <Eyebrow>200 response · application/json</Eyebrow>
              <a href="#" className="font-mono text-[11px] text-fg-dim hover:text-fg">Copy</a>
            </div>
            <pre className="overflow-x-auto rounded-lg border border-line bg-surface-2 p-4 font-mono text-[12px] leading-[1.8] text-fg-muted">
{`{
  `}<span className="text-cyan">"valid"</span>{`: `}<span className="text-green">true</span>{`,
  `}<span className="text-cyan">"keyId"</span>{`: `}<span className="text-amber">"key_3xQv9LpKn"</span>{`,
  `}<span className="text-cyan">"ownerId"</span>{`: `}<span className="text-amber">"user_812"</span>{`,
  `}<span className="text-cyan">"meta"</span>{`: { `}<span className="text-cyan">"plan"</span>{`: `}<span className="text-amber">"enterprise"</span>{` },
  `}<span className="text-cyan">"ratelimit"</span>{`: {
    `}<span className="text-cyan">"limit"</span>{`: `}<span className="text-green">1000</span>{`,
    `}<span className="text-cyan">"remaining"</span>{`: `}<span className="text-green">847</span>{`,
    `}<span className="text-cyan">"reset"</span>{`: `}<span className="text-green">1714583248</span>{`
  },
  `}<span className="text-cyan">"identity"</span>{`: {
    `}<span className="text-cyan">"id"</span>{`: `}<span className="text-amber">"id_2x8Nm9pQrSt4Vw"</span>{`,
    `}<span className="text-cyan">"externalId"</span>{`: `}<span className="text-amber">"user_812"</span>{`
  }
}`}
            </pre>
            <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-fg-dim">
              <span className="rounded border border-line bg-surface-2 px-2 py-0.5">200 ok</span>
              <span className="rounded border border-line bg-surface-2 px-2 py-0.5">401 invalid</span>
              <span className="rounded border border-line bg-surface-2 px-2 py-0.5">429 ratelimited</span>
              <span className="rounded border border-line bg-surface-2 px-2 py-0.5">5xx upstream</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OperationsSection() {
  return (
    <section>
      <SectionHeader
        eyebrow="Operations"
        title="Cache, firewall, deploys, and recent errors"
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CacheCard />
        <ErrorsRecent />
        <FirewallMatches />
        <LinkedDeploys />
      </div>
    </section>
  );
}

function CacheCard() {
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="mb-5 flex items-baseline justify-between">
        <h3 className="text-[16px] font-semibold tracking-tight text-fg">Cache</h3>
        <Link to="/v2/kv" className="text-[12px] text-fg-muted hover:text-fg">KV</Link>
      </div>
      <div className="mb-4 flex items-baseline gap-3">
        <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">87.4</span>
        <span className="text-[14px] text-fg-muted">% hit rate · 412ms saved p99</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded bg-surface-2">
        <span className="block h-full bg-cyan" style={{ width: "87.4%" }} />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
        <span>2.36M hits</span>
        <span>340k miss · 412/h evictions</span>
      </div>
      <div className="mt-6">
        <Eyebrow>Top cache misses</Eyebrow>
        <div className="mt-3 flex flex-col">
          {[
            ["uk_live_2x8N", "12.8 k", "iad"],
            ["uk_live_4mKf", "8.4 k", "lhr"],
            ["uk_live_9wQr", "4.2 k", "bom"],
            ["uk_test_*", "3.1 k", "all"],
          ].map(([prefix, n, reg]) => (
            <div
              key={prefix}
              className="grid grid-cols-[1fr_80px_60px] items-center gap-3 border-b border-line py-2.5 text-[13px] last:border-b-0"
            >
              <code className="truncate font-mono text-fg">{prefix}</code>
              <span className="mono-num text-right text-fg-muted">{n}</span>
              <span className="font-mono text-right text-[11px] text-fg-dim">{reg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ErrorsRecent() {
  const events: Array<[string, string, string, string]> = [
    ["10:42:18", "iad", "fireworks-ai", "upstream timeout · auth-primary"],
    ["10:38:04", "bom", "cal.com", "db-disconnect · pool exhaust"],
    ["10:31:22", "iad", "midday", "upstream timeout · auth-primary"],
    ["10:28:11", "gru", "internal", "context deadline exceeded"],
    ["10:22:48", "iad", "mintlify", "redis-conn refused · auth-cache"],
    ["10:14:09", "iad", "papermark", "panic · nil ptr in keyhash"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="mb-5 flex items-baseline justify-between">
        <h3 className="text-[16px] font-semibold tracking-tight text-fg">Recent errors</h3>
        <Link to="/v2/logs" className="text-[12px] text-fg-muted hover:text-fg">All logs</Link>
      </div>
      <p className="mb-5 text-[13px] text-fg-muted">
        Top reason: <span className="text-fg">upstream timeout · 312 of 642</span>
      </p>
      <div className="flex flex-col">
        {events.map(([ts, reg, ident, reason], i) => (
          <div
            key={i}
            className="grid grid-cols-[70px_44px_1fr] items-start gap-3 border-b border-line py-3 text-[13px] last:border-b-0 hover:bg-surface-2"
          >
            <span className="font-mono text-[11px] text-fg-dim mono-num">{ts}</span>
            <span className="rounded border border-line bg-surface-2 px-1 py-px text-center font-mono text-[10px] uppercase tracking-wider text-fg-muted">{reg}</span>
            <div className="min-w-0">
              <div className="truncate text-fg">{ident}</div>
              <div className="mt-0.5 truncate font-mono text-[11px] text-red/85">{reason}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FirewallMatches() {
  const rules: Array<[string, string, string, "amber" | "fg"]> = [
    ["block · path traversal", "/v1/keys.verify · ../*", "412", "fg"],
    ["block · empty user-agent", "/v1/keys.verify", "186", "fg"],
    ["ratelimit · per identity", "by header · 1k/min", "2,847", "amber"],
    ["block · scrape signature", "ua=python-requests/*", "84", "fg"],
    ["allow · CIDR exempt", "fireworks-ai · 10.42.0.0/16", "1.8M", "fg"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="mb-5 flex items-baseline justify-between">
        <h3 className="text-[16px] font-semibold tracking-tight text-fg">Firewall</h3>
        <Link to="/v2/gateway" className="text-[12px] text-fg-muted hover:text-fg">Gateway</Link>
      </div>
      <p className="mb-5 text-[13px] text-fg-muted">5 active rules · 1 disabled · hits last 24h</p>
      <div className="flex flex-col">
        {rules.map(([name, expr, hits, color]) => (
          <div
            key={name}
            className="grid grid-cols-[1fr_80px] items-center gap-4 border-b border-line py-3 text-[13px] last:border-b-0 hover:bg-surface-2"
          >
            <div className="min-w-0">
              <div className="truncate text-fg">{name}</div>
              <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">{expr}</div>
            </div>
            <span className={`mono-num text-right ${color === "amber" ? "text-amber" : "text-fg-muted"}`}>{hits}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LinkedDeploys() {
  const deploys: Array<[string, string, string, string, boolean?]> = [
    ["auth-api", "v1.42.3", "live · 14m", "1,824 rps", true],
    ["auth-api", "v1.42.4-rc.2", "staging", "—"],
    ["auth-api", "pr-184", "preview", "12 rps"],
    ["auth-cache", "v0.6.1", "live · 2d", "—"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="mb-5 flex items-baseline justify-between">
        <h3 className="text-[16px] font-semibold tracking-tight text-fg">Linked deploys</h3>
        <Link to="/v2/deploys" className="text-[12px] text-fg-muted hover:text-fg">All</Link>
      </div>
      <p className="mb-5 text-[13px] text-fg-muted">Services that handle this route.</p>
      <div className="flex flex-col">
        {deploys.map(([svc, ver, state, rps, live], i) => (
          <Link
            key={i}
            to="/v2/deploy"
            className="grid grid-cols-[1fr_110px_90px_70px] items-center gap-3 border-b border-line py-3.5 text-[13px] last:border-b-0 hover:bg-surface-2"
          >
            <div className="flex items-center gap-2.5">
              <span className={`size-1.5 rounded-full ${live ? "bg-green ring-3 ring-green/15 [box-shadow:0_0_6px_rgba(52,211,153,0.5)]" : "bg-fg-muted"}`} />
              <span className="text-fg">{svc}</span>
            </div>
            <span className="font-mono text-[12px] text-fg">{ver}</span>
            <span className="font-mono text-[11px] text-fg-muted">{state}</span>
            <span className="mono-num text-right text-[12px] text-fg-muted">{rps}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function AnomaliesSection() {
  return (
    <section>
      <SectionHeader
        eyebrow="Signals · AI-flagged"
        title="Two anomalies need a look"
      />
      <div className="rounded-2xl border border-amber/30 bg-amber/[0.03] p-7">
        <div className="flex flex-col gap-6">
          <Anomaly
            title="p99 spike on day 22"
            body={
              <>
                Jumped from 71ms to 142ms at 14:18 UTC. Strongly correlates with deploy{" "}
                <Link to="/v2/deploy" className="font-mono text-amber hover:underline">v2.0.119</Link>{" "}
                rolled out 2 minutes earlier — JWT key rotation introduced a cold-path lookup.
                Recovered after <span className="font-mono">v2.0.120</span> at 17:42.
              </>
            }
          />
          <div className="border-t border-amber/15" />
          <Anomaly
            title="gru1 latency drift"
            body={
              <>
                p99 in sa-east-1 has trended <span className="font-mono text-amber">+112ms</span>{" "}
                above other regions for 9 days. Cross-region call to{" "}
                <code className="font-mono text-fg">auth-cache · iad</code> suspected — consider
                deploying a regional replica.
              </>
            }
          />
        </div>
        <div className="mt-7 flex flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg hover:bg-surface-2">Open incident</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2">Snooze 7d</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2">View detection</button>
          <Link to="/v2/playground" className="ml-auto inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2">
            Compare with <span className="font-mono text-fg">/v1/keys</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Anomaly({ title, body }: { title: string; body: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-amber/40 bg-amber/15 font-mono text-[12px] font-semibold text-amber">!</span>
      <div className="min-w-0 flex-1">
        <h3 className="text-[16px] font-semibold tracking-tight text-fg">{title}</h3>
        <p className="mt-2 max-w-[72ch] text-[14px] leading-relaxed text-fg-muted">{body}</p>
      </div>
    </div>
  );
}
