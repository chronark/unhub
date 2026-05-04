import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/deploy")({
  component: DeployDetail,
});

function DeployDetail() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <Performance />
      <RegionsSection />
      <BuildSection />
      <RequestsSection />
      <DetailsGrid />
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Header                                                                    */
/* ────────────────────────────────────────────────────────────────────────── */

function Header() {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-center gap-2 text-[13px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/deploys">Deployments</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">auth-api</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-50" />
              <span className="relative inline-flex size-2.5 rounded-full bg-green" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-green">Live</span>
          </div>
          <h1 className="font-mono text-[34px] font-semibold leading-none tracking-tight text-fg">
            v1.42.3
          </h1>
          <p className="max-w-xl text-[15px] leading-relaxed text-fg-muted">
            Deployed to production 14 minutes ago. Serving 2,184 requests per second across four
            regions, all healthy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Btn ghost>Logs</Btn>
          <Btn ghost>Rollback</Btn>
          <Btn>Promote staging-rc.4</Btn>
        </div>
      </div>
    </header>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Hero — single most important panel: live URL + provenance                  */
/* ────────────────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="rounded-2xl border border-line bg-surface px-8 py-7">
      <div className="flex flex-wrap items-start justify-between gap-8">
        <div className="flex min-w-0 flex-col gap-4">
          <Eyebrow>Live URL</Eyebrow>
          <a
            href="https://auth-api.chronark.unkey.app"
            className="group inline-flex items-center gap-2.5 font-mono text-[20px] font-medium tracking-tight text-fg hover:text-cyan"
          >
            auth-api.chronark.unkey.app
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim group-hover:text-cyan">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-fg-muted">
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">Hono</span>
            <span>·</span>
            <span>Bun 1.1.34</span>
            <span>·</span>
            <span className="font-mono text-fg">linux/amd64,arm64</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <Eyebrow>Source</Eyebrow>
          <div className="text-[15px] leading-snug text-fg">
            feat(jwt): rotate signing keys with overlap window
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-fg-muted">
            <img className="size-5 rounded-full border border-line" src="https://avatars.githubusercontent.com/u/18246773?v=4" alt="" />
            <span className="text-fg">chronark</span>
            <span>·</span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg">main</span>
            <span className="rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-muted">a3f1c2d</span>
            <span>·</span>
            <span>14m ago</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Performance — three big stats                                              */
/* ────────────────────────────────────────────────────────────────────────── */

function Performance() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead eyebrow="Performance" title="Live, healthy traffic" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <BigStat
          label="Throughput"
          value="2,184"
          unit="req/s"
          delta="+12.4% vs 24h average"
          tone="green"
        />
        <BigStat
          label="p99 latency"
          value="42"
          unit="ms"
          delta="3 ms faster than v1.42.2"
          tone="green"
        />
        <BigStat
          label="Error rate"
          value="0.04"
          unit="%"
          delta="12 of 28,491 in last minute"
          tone="muted"
        />
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  unit,
  delta,
  tone,
}: {
  label: string;
  value: string;
  unit: string;
  delta: string;
  tone: "green" | "amber" | "muted";
}) {
  const deltaCls = tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg-dim";
  return (
    <div className="rounded-2xl border border-line bg-surface px-7 py-6">
      <Eyebrow>{label}</Eyebrow>
      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="mono-num text-[34px] font-semibold leading-none tracking-tight text-fg">
          {value}
        </span>
        <span className="text-[15px] text-fg-muted">{unit}</span>
      </div>
      <div className={`mt-4 text-[13px] ${deltaCls}`}>{delta}</div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Regions                                                                    */
/* ────────────────────────────────────────────────────────────────────────── */

function RegionsSection() {
  const regions = [
    { name: "us-east-1", city: "IAD", rps: "984", p99: "38", instances: 3, cpu: "44%" },
    { name: "eu-west-1", city: "LHR", rps: "612", p99: "44", instances: 2, cpu: "39%" },
    { name: "ap-south-1", city: "BOM", rps: "412", p99: "82", instances: 2, cpu: "71%", amber: true },
    { name: "sa-east-1", city: "GRU", rps: "176", p99: "94", instances: 1, cpu: "32%" },
  ];
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Regions"
        title="Four regions serving"
        sub="ap-south-1 is reporting elevated cold-start latency."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {regions.map((r) => (
          <div key={r.name} className="rounded-xl border border-line bg-surface px-6 py-5">
            <div className="flex items-center gap-3">
              <span className={`size-2 rounded-full ${r.amber ? "bg-amber" : "bg-green"}`} />
              <span className="font-mono text-[14px] text-fg">{r.name}</span>
              <span className="ml-auto font-mono text-[11px] uppercase tracking-wider text-fg-dim">
                {r.city}
              </span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-y-3 text-[13px]">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">req/s</div>
                <div className="mono-num mt-0.5 text-[18px] text-fg">{r.rps}</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">p99</div>
                <div className={`mono-num mt-0.5 text-[18px] ${r.amber ? "text-amber" : "text-fg"}`}>
                  {r.p99}
                  <span className="ml-0.5 text-[13px] text-fg-muted">ms</span>
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">instances</div>
                <div className="mono-num mt-0.5 text-[18px] text-fg">{r.instances}</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">cpu</div>
                <div className={`mono-num mt-0.5 text-[18px] ${r.amber ? "text-amber" : "text-fg"}`}>
                  {r.cpu}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Build log                                                                  */
/* ────────────────────────────────────────────────────────────────────────── */

const LOG_LINES: Array<[string, string, "step" | "ok" | "warn" | "info", string]> = [
  ["10:36:14", "▸", "step", "Cloning chronark/auth-api at a3f1c2d from main..."],
  ["10:36:16", "▸", "step", "Detected framework: Hono · runtime: Bun 1.1.34"],
  ["10:36:17", "▸", "step", "Restoring node_modules cache (key: bun-lock-89f3a)"],
  ["10:36:19", "✓", "ok", "Cache hit · 412 packages restored in 1.8s"],
  ["10:36:20", "▸", "step", "bun install --frozen-lockfile"],
  ["10:36:23", "✓", "ok", "Resolved 14 new packages · 0 lockfile drift · 2.7s"],
  ["10:36:24", "▸", "step", "Running typecheck · tsc --noEmit"],
  ["10:36:31", "✓", "ok", "TypeScript · 142 files · 0 errors"],
  ["10:36:32", "▸", "step", "bun test · 184 specs"],
  ["10:36:38", "✓", "ok", "184 tests passed in 5.8s · 0 failures · coverage 92.1%"],
  ["10:36:39", "▸", "step", "Building · bun build src/index.ts --target=bun --minify"],
  ["10:36:42", "✓", "ok", "Bundle complete · 412 KB · 38 modules · 2.4s"],
  ["10:36:43", "▸", "step", "Building OCI image · linux/amd64,arm64"],
  ["10:36:54", "✓", "ok", "auth-api:v1.42.3 · 84 MB · ghcr.io/chronark/auth-api"],
  ["10:36:56", "▸", "step", "Pushing to 4 regions..."],
  ["10:37:01", "✓", "ok", "us-east-1 · 38ms cold start · health passed"],
  ["10:37:04", "✓", "ok", "eu-west-1 · 44ms cold start · health passed"],
  ["10:37:07", "!", "warn", "ap-south-1 · 247ms cold start · degraded but healthy"],
  ["10:37:09", "✓", "ok", "sa-east-1 · 94ms cold start · health passed"],
  ["10:37:11", "✓", "ok", "Health check passed: 4/4 regions · ready to serve"],
  ["10:37:13", "▸", "step", "Rolling traffic shift: v1.42.2 → v1.42.3"],
  ["10:37:13", "", "step", "  10% → 25% → 50% → 75% → 100% (2.7s total)"],
  ["10:37:16", "✓", "ok", "Traffic shift complete · v1.42.2 draining"],
  ["10:37:18", "✓", "info", "Build complete · live at auth-api.chronark.unkey.app · 52s end-to-end"],
];

function BuildSection() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Build"
        title="Built and rolled out in 52 seconds"
        sub="184 tests passed · 412 KB bundle · 4 of 4 regions healthy"
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="max-h-[420px] overflow-y-auto px-7 py-6 font-mono text-[12.5px] leading-[2] text-fg-muted">
          {LOG_LINES.map(([ts, glyph, kind, text], i) => (
            <span key={i} className="block">
              <span className="mr-4 text-fg-dim select-none">{ts}</span>
              <span className={`mr-2 inline-block w-3 ${kind === "ok" ? "text-green" : kind === "warn" ? "text-amber" : "text-fg-dim"}`}>
                {glyph}
              </span>
              <span className={kind === "ok" ? "text-green" : kind === "warn" ? "text-amber" : kind === "info" ? "text-fg" : "text-fg-muted"}>
                {text}
              </span>
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 border-t border-line px-7 py-3.5 text-[12px] text-fg-muted">
          <a href="#" className="hover:text-fg">Download log</a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="hover:text-fg">Open in shell</a>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Live request tail                                                          */
/* ────────────────────────────────────────────────────────────────────────── */

const REQ_LINES: Array<[string, string, string, string, string, string]> = [
  ["GET", "/v1/me", "200", "8ms", "us-east-1", "now"],
  ["POST", "/v1/auth/login", "200", "47ms", "eu-west-1", "now"],
  ["GET", "/v1/sessions", "200", "11ms", "us-east-1", "1s"],
  ["POST", "/v1/auth/refresh", "200", "14ms", "us-east-1", "1s"],
  ["GET", "/v1/me", "401", "4ms", "ap-south-1", "1s"],
  ["GET", "/v1/users/u_8nR2Tq", "200", "18ms", "us-east-1", "2s"],
  ["POST", "/v1/auth/login", "200", "52ms", "eu-west-1", "2s"],
  ["DELETE", "/v1/sessions/s_8nR2T", "204", "22ms", "us-east-1", "3s"],
  ["POST", "/v1/auth/login", "503", "247ms", "ap-south-1", "3s"],
  ["POST", "/v1/auth/sso/google", "200", "84ms", "us-east-1", "4s"],
];

function RequestsSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <SectionHead eyebrow="Live traffic" title="Tailing requests in real time" />
        <Link to="/v2/logs" className="text-[13px] text-fg-muted hover:text-fg">
          Open log explorer →
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[64px_1fr_64px_72px_96px_56px] gap-4 border-b border-line px-7 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>method</span>
          <span>path</span>
          <span>status</span>
          <span className="text-right">latency</span>
          <span>region</span>
          <span className="text-right">ago</span>
        </div>
        {REQ_LINES.map(([method, path, status, latency, region, when], i) => {
          const sCls = status.startsWith("2") ? "text-fg" : status.startsWith("4") ? "text-amber" : "text-red";
          return (
            <div
              key={i}
              className="grid grid-cols-[64px_1fr_64px_72px_96px_56px] items-center gap-4 border-b border-line px-7 py-3 font-mono text-[12.5px] text-fg-muted last:border-b-0 hover:bg-surface-2"
            >
              <span className="text-[11px] text-fg">{method}</span>
              <span className="truncate text-fg">{path}</span>
              <span className={`font-medium ${sCls}`}>{status}</span>
              <span className="mono-num text-right text-fg-muted">{latency}</span>
              <span className="text-fg-dim">{region}</span>
              <span className="mono-num text-right text-fg-dim">{when}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Details grid (Source, Resources, Traffic, Env, Linked, History)            */
/* ────────────────────────────────────────────────────────────────────────── */

function DetailsGrid() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
      <ResourcesPanel />
      <TrafficPanel />
      <EnvPanel />
      <LinkedPanel />
      <HistoryPanel />
      <SourcePanel />
    </div>
  );
}

function ResourcesPanel() {
  const cpu: Array<[string, number, boolean]> = [
    ["us-east-1", 44, false],
    ["eu-west-1", 39, false],
    ["ap-south-1", 71, true],
    ["sa-east-1", 32, false],
  ];
  const mem: Array<[string, number, string]> = [
    ["us-east-1", 48, "192 MB"],
    ["eu-west-1", 42, "168 MB"],
    ["ap-south-1", 67, "268 MB"],
    ["sa-east-1", 36, "144 MB"],
  ];
  return (
    <Panel eyebrow="Resources" title="Compute headroom" action="Configure">
      <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">CPU</div>
      <div className="flex flex-col gap-2.5">
        {cpu.map(([name, pct, amber]) => (
          <div key={name} className="grid grid-cols-[100px_1fr_44px] items-center gap-4 text-[13px]">
            <span className="font-mono text-[12px] text-fg-muted">{name}</span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${amber ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${pct}%` }} />
            </span>
            <span className={`mono-num text-right text-[12px] ${amber ? "text-amber" : "text-fg"}`}>{pct}%</span>
          </div>
        ))}
      </div>

      <div className="mt-7 mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">Memory</div>
      <div className="flex flex-col gap-2.5">
        {mem.map(([name, pct, val]) => (
          <div key={name} className="grid grid-cols-[100px_1fr_64px] items-center gap-4 text-[13px]">
            <span className="font-mono text-[12px] text-fg-muted">{name}</span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${pct}%` }} />
            </span>
            <span className="mono-num text-right text-[12px] text-fg">{val}</span>
          </div>
        ))}
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4 border-t border-line pt-5 text-[12px] text-fg-muted">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">CPU limit</div>
          <div className="mt-1 font-mono text-fg">1 vCPU</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Memory limit</div>
          <div className="mt-1 font-mono text-fg">512 MB</div>
        </div>
      </div>
    </Panel>
  );
}

function TrafficPanel() {
  return (
    <Panel eyebrow="Traffic" title="100% on v1.42.3" action="A/B test">
      <div className="mb-5 flex h-[34px] overflow-hidden rounded-md border border-line bg-surface-2">
        <div className="flex h-full w-full items-center justify-center bg-green font-mono text-[12px] font-semibold text-canvas">
          v1.42.3 · 100%
        </div>
      </div>
      <Row label="v1.42.3" sub="live" value="100% · 2,184 req/s" tone="fg" />
      <Row label="v1.42.2" sub="draining" value="0% · 0 req/s" tone="muted" />
      <div className="mt-5 border-t border-line pt-5">
        <Row label="Last shift" sub="rolling" value="14m ago · 2.7s" tone="muted" />
      </div>
    </Panel>
  );
}

function Row({
  label,
  sub,
  value,
  tone,
}: {
  label: string;
  sub: string;
  value: string;
  tone: "fg" | "muted";
}) {
  return (
    <div className="flex items-center justify-between border-b border-line py-3 text-[13px] last:border-b-0">
      <div className="flex items-center gap-2">
        <span className={tone === "fg" ? "text-fg" : "text-fg-muted"}>{label}</span>
        <span className="text-fg-dim">{sub}</span>
      </div>
      <span className="mono-num text-[12px] text-fg">{value}</span>
    </div>
  );
}

function EnvPanel() {
  const items: Array<[string, string, boolean]> = [
    ["DATABASE_URL", "set", false],
    ["REDIS_URL", "set", false],
    ["JWT_SECRET", "rotated 14m ago", false],
    ["STRIPE_KEY", "set", false],
    ["RESEND_API_KEY", "set", false],
    ["UNKEY_ROOT_KEY", "set", false],
    ["NODE_ENV", "production", true],
    ["LOG_LEVEL", "info", true],
    ["REGION_FAILOVER", "enabled", true],
  ];
  return (
    <Panel eyebrow="Environment" title="14 variables, 8 secrets" action="Edit">
      <div className="flex flex-col">
        {items.map(([k, v, plain]) => (
          <div key={k} className="flex items-center justify-between border-b border-line py-3 text-[13px] last:border-b-0">
            <span className="font-mono text-[12px] text-fg">{k}</span>
            <span className={`font-mono text-[11.5px] ${plain ? "text-fg-muted" : "text-fg-dim"}`}>
              {plain ? v : `••••••• ${v}`}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-between text-[12px] text-fg-muted">
        <span>+ 5 more</span>
        <a href="#" className="hover:text-fg">Manage →</a>
      </div>
    </Panel>
  );
}

function LinkedPanel() {
  const groups: Array<{ label: string; tone: string; items: Array<{ name: string; tag: string; to: "/v2/api" | "/v2/databases" | "/v2/webhooks" }> }> = [
    {
      label: "APIs",
      tone: "bg-green",
      items: [
        { name: "production-api", tag: "verifies keys", to: "/v2/api" },
        { name: "sdk-issued", tag: "issues keys", to: "/v2/api" },
      ],
    },
    {
      label: "Databases",
      tone: "bg-blue",
      items: [
        { name: "auth-primary", tag: "users, sessions", to: "/v2/databases" },
        { name: "auth-replica-eu", tag: "read replica", to: "/v2/databases" },
      ],
    },
    {
      label: "KV / Cache",
      tone: "bg-purple",
      items: [{ name: "auth-cache", tag: "JWT pubkeys, sessions", to: "/v2/databases" }],
    },
    {
      label: "Webhooks",
      tone: "bg-cyan",
      items: [
        { name: "user.created", tag: "→ webhook-dispatcher", to: "/v2/webhooks" },
        { name: "session.revoked", tag: "→ audit pipeline", to: "/v2/webhooks" },
      ],
    },
  ];
  return (
    <Panel eyebrow="Linked resources" title="Connected services" action="Map">
      <div className="flex flex-col gap-6">
        {groups.map((g) => (
          <div key={g.label}>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">{g.label}</div>
            <div className="flex flex-col">
              {g.items.map((it) => (
                <Link
                  key={it.name}
                  to={it.to}
                  className="flex items-center gap-3 border-b border-line py-3 text-[13px] last:border-b-0 hover:bg-surface-2"
                >
                  <span className={`size-1.5 rounded-full ${g.tone}`} />
                  <span className="font-mono text-[12.5px] text-fg">{it.name}</span>
                  <span className="ml-auto text-[12px] text-fg-dim">{it.tag}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function HistoryPanel() {
  const items: Array<[string, string, "live" | "ready" | "failed", boolean?]> = [
    ["v1.42.3", "14m ago", "live", true],
    ["v1.42.2", "yesterday", "ready"],
    ["v1.42.1", "yesterday", "ready"],
    ["v1.42.0", "2d ago", "ready"],
    ["v1.41.9", "3d ago", "failed"],
  ];
  return (
    <Panel eyebrow="History" title="Recent deployments" actionLink="/v2/deploys" action="View all">
      <div className="flex flex-col">
        {items.map(([v, age, status, current]) => {
          const dotCls =
            status === "live"
              ? "bg-green"
              : status === "ready"
                ? "bg-fg-muted"
                : "bg-red";
          return (
            <Link
              key={v}
              to="/v2/deploy"
              className="flex items-center gap-3 border-b border-line py-3.5 text-[13px] last:border-b-0 hover:bg-surface-2"
            >
              <span className={`size-1.5 rounded-full ${dotCls}`} />
              <span className={`font-mono text-[13px] ${current ? "text-fg" : "text-fg-muted"}`}>{v}</span>
              {status === "failed" && (
                <span className="rounded border border-red/30 bg-red/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">
                  build fail
                </span>
              )}
              {status === "live" && (
                <span className="font-mono text-[10px] uppercase tracking-wider text-green">live</span>
              )}
              <span className="ml-auto font-mono text-[12px] text-fg-dim">{age}</span>
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

function SourcePanel() {
  const rows: Array<[string, string]> = [
    ["repo", "chronark/auth-api"],
    ["branch", "main"],
    ["commit", "a3f1c2d"],
    ["parent", "f1e8c3b · v1.42.2"],
    ["pr", "#179"],
    ["files", "12 changed · +218 / −47"],
  ];
  return (
    <Panel eyebrow="Source" title="Commit details" action="Open on GitHub">
      <div className="mb-5 text-[14px] leading-snug text-fg">
        feat(jwt): rotate signing keys with overlap window
      </div>
      <div className="mb-5 flex items-center gap-2.5 text-[13px] text-fg-muted">
        <img className="size-5 rounded-full border border-line" src="https://avatars.githubusercontent.com/u/18246773?v=4" alt="" />
        <span className="text-fg">chronark</span>
        <span>committed today, 10:36</span>
      </div>
      <div className="flex flex-col">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[80px_1fr] gap-4 border-b border-line py-3 text-[13px] last:border-b-0">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{k}</span>
            <span className="break-all font-mono text-[12px] text-fg">{v}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Primitives                                                                 */
/* ────────────────────────────────────────────────────────────────────────── */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-fg-dim">
      {children}
    </span>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-[22px] font-medium tracking-tight text-fg">{title}</h2>
      {sub && <p className="text-[14px] text-fg-muted">{sub}</p>}
    </div>
  );
}

function Panel({
  eyebrow,
  title,
  action,
  actionLink,
  children,
}: {
  eyebrow: string;
  title: string;
  action?: string;
  actionLink?: "/v2/deploys";
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h3 className="text-[18px] font-medium tracking-tight text-fg">{title}</h3>
        </div>
        {action &&
          (actionLink ? (
            <Link to={actionLink} className="text-[12px] text-fg-muted hover:text-fg">
              {action} →
            </Link>
          ) : (
            <a href="#" className="text-[12px] text-fg-muted hover:text-fg">
              {action} →
            </a>
          ))}
      </div>
      <div className="rounded-xl border border-line bg-surface px-6 py-6">{children}</div>
    </section>
  );
}

function Btn({ children, ghost = false }: { children: React.ReactNode; ghost?: boolean }) {
  return (
    <button
      className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[13px] font-medium ${
        ghost
          ? "border border-line-strong bg-surface text-fg hover:bg-surface-2"
          : "border border-fg bg-fg font-semibold text-canvas hover:bg-fg/90"
      }`}
    >
      {children}
    </button>
  );
}
