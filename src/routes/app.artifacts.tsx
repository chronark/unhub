import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/artifacts")({
  component: ArtifactsPage,
});

function ArtifactsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <ArtifactsTable />
      <ExpandedArtifact />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Storage />
        <Promotion />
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
          <span className="text-fg">Artifacts</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Artifacts</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-fg">412</strong> artifacts ·{" "}
          <strong className="text-fg">47 GB</strong> total ·{" "}
          <strong className="text-green">14 signed</strong> ·{" "}
          <strong className="text-amber">3 retention warnings</strong>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Pull</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↑ Promote</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Sign with cosign</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Artifacts", v: "412", delta: "across 24 services", spark: "M0,18 L20,16 L40,15 L60,14 L80,13" },
    { lbl: "Total size", v: "47", unit: "GB", delta: "+1.4 GB / 7d", spark: "M0,20 L20,18 L40,16 L60,14 L80,12" },
    { lbl: "Signed", v: "14", delta: "cosign · SLSA L3", color: "green" as const, spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Retention warnings", v: "3", delta: "expire in 7d", color: "amber" as const, spark: "M0,18 L80,18" },
    { lbl: "Most-pulled", v: "auth-api:v2.0.131", isText: true, delta: "28k pulls / 24h" },
    { lbl: "Bandwidth · 24h", v: "412", unit: "GB", delta: "↑ 12% vs prev", up: true, spark: "M0,20 L20,17 L40,15 L60,11 L80,8" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          {x.isText ? (
            <span className="font-mono text-[12px] font-semibold leading-tight text-fg break-all">{x.v}</span>
          ) : (
            <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : ""}`}>
              {x.v}
              {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
            </span>
          )}
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          {x.spark && (
            <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
              <path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"} strokeWidth="1.4" />
            </svg>
          )}
        </div>
      ))}
    </section>
  );
}

function FilterBar() {
  const types: Array<[string, string, boolean?]> = [
    ["All", "412", true],
    ["Container", "287"],
    ["JS bundle", "84"],
    ["Source map", "21"],
    ["Binary", "12"],
    ["OCI", "5"],
    ["SBOM", "3"],
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {types.map(([l, n, a]) => (
          <a key={l} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}
            <span className={`font-mono text-[10px] ${a ? "text-fg-muted" : "text-fg-dim"}`}>{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by digest, name, tag
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Service: all</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Signed only</a>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">registry · registry.unkey.com</span>
    </div>
  );
}

type Artifact = {
  digest: string;
  name: string;
  tag: string;
  type: "container" | "js-bundle" | "source-map" | "binary" | "oci" | "sbom" | "signature";
  signed?: boolean;
  prod?: boolean;
  multiArch?: boolean;
  size: string;
  built: string;
  pulled: string;
  pulls: string;
  retention: "ok" | "warn" | "pinned";
  build: string;
  expanded?: boolean;
};

const ARTIFACTS: Artifact[] = [
  { digest: "sha256:7zJ2cKx", name: "auth-api", tag: "v2.0.132", type: "container", signed: true, size: "142 MB", built: "14m", pulled: "2m", pulls: "4,213", retention: "ok", build: "bld_zk4Kx7", expanded: true },
  { digest: "sha256:f1e8c3b", name: "auth-api", tag: "v2.0.131", type: "container", prod: true, signed: true, size: "144 MB", built: "1d", pulled: "now", pulls: "28k", retention: "pinned", build: "bld_8nR2Tq" },
  { digest: "sha256:a3f1c2d", name: "auth-api", tag: "v2.0.130", type: "container", signed: true, size: "144 MB", built: "3d", pulled: "12m", pulls: "8.4k", retention: "ok", build: "bld_4mKfJa" },
  { digest: "sha256:b4e7f2a", name: "billing-worker", tag: "v1.19", type: "container", signed: true, size: "84 MB", built: "2h", pulled: "1m", pulls: "1,142", retention: "ok", build: "bld_2pLwSm" },
  { digest: "sha256:c8d4e2f", name: "billing-worker", tag: "v1.18", type: "container", prod: true, size: "82 MB", built: "5d", pulled: "now", pulls: "12k", retention: "pinned", build: "bld_5xVnPl" },
  { digest: "sha256:d2c1f4e", name: "dashboard", tag: "v4.19", type: "js-bundle", size: "1.2 MB", built: "8h", pulled: "1m", pulls: "2,312", retention: "ok", build: "bld_8tBxKn" },
  { digest: "sha256:e3a8b1c", name: "dashboard-sourcemap", tag: "v4.19", type: "source-map", size: "8.4 MB", built: "8h", pulled: "—", pulls: "12", retention: "ok", build: "bld_8tBxKn" },
  { digest: "sha256:9pLrKn8", name: "mail-service", tag: "v0.43", type: "container", signed: true, size: "47 MB", built: "90d", pulled: "12d", pulls: "412", retention: "warn", build: "bld_9pLrKn" },
  { digest: "sha256:6qZf3t1", name: "mail-service", tag: "v0.42", type: "container", size: "47 MB", built: "92d", pulled: "30d", pulls: "82", retention: "warn", build: "bld_6qZf3t" },
  { digest: "sha256:1jHsKn2", name: "gateway", tag: "v3.5", type: "container", multiArch: true, signed: true, size: "64 MB", built: "1d", pulled: "now", pulls: "8.4k", retention: "ok", build: "bld_1jHsKn" },
  { digest: "sha256:4mKfJa3", name: "kv-controller", tag: "v1.3", type: "container", size: "38 MB", built: "1d", pulled: "12m", pulls: "1,084", retention: "ok", build: "bld_4mKfJa3" },
  { digest: "sha256:2pLwSm4", name: "webhook-dispatcher", tag: "v0.85", type: "container", signed: true, size: "52 MB", built: "8m", pulled: "—", pulls: "0", retention: "ok", build: "bld_2pLwSm4" },
  { digest: "sha256:5xVnPl5", name: "sbom-auth-api", tag: "v2.0.131", type: "sbom", signed: true, size: "412 KB", built: "1d", pulled: "1d", pulls: "8", retention: "pinned", build: "bld_8nR2Tq" },
  { digest: "sha256:8tBxKn6", name: "signed-binary-cli", tag: "0.42", type: "binary", signed: true, size: "12 MB", built: "2d", pulled: "4h", pulls: "184", retention: "ok", build: "bld_8tBxKn6" },
  { digest: "sha256:3pLwSm7", name: "cosign-signature-bundle", tag: "auth-api-v2.0.131", type: "signature", size: "4 KB", built: "1d", pulled: "1d", pulls: "12", retention: "pinned", build: "bld_8nR2Tq" },
  { digest: "sha256:7nR2Tq8", name: "ai-inference-worker", tag: "v0.12", type: "container", size: "1.4 GB", built: "4d", pulled: "1h", pulls: "284", retention: "ok", build: "bld_7nR2Tq8" },
  { digest: "sha256:0mKfJa9", name: "analytics-ingestor", tag: "v0.4.1", type: "container", signed: true, size: "62 MB", built: "2d", pulled: "now", pulls: "4.2k", retention: "ok", build: "bld_0mKfJa9" },
];

function ArtifactsTable() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[140px_1fr_70px_70px_80px_60px_60px_80px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>digest</span>
        <span>name · tag</span>
        <span>type</span>
        <span className="text-right">size</span>
        <span>built</span>
        <span>pulled</span>
        <span className="text-right">pulls</span>
        <span>retention</span>
        <span className="text-right">build</span>
      </div>
      {ARTIFACTS.map((a) => <ArtifactRow key={a.digest + a.tag} a={a} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">17</strong> of 412 artifacts</span>
        <div className="flex gap-1">
          {["←", "1", "2", "3", "…", "25", "→"].map((p, i) => (
            <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArtifactRow({ a }: { a: Artifact }) {
  const typeIcon =
    a.type === "container" ? "▣" :
    a.type === "js-bundle" ? "{ }" :
    a.type === "source-map" ? "⟦⟧" :
    a.type === "binary" ? "▶" :
    a.type === "oci" ? "◈" :
    a.type === "sbom" ? "≡" :
    "✓";
  const typeCls =
    a.type === "container" ? "text-blue" :
    a.type === "js-bundle" ? "text-amber" :
    a.type === "binary" ? "text-purple" :
    a.type === "sbom" ? "text-cyan" :
    a.type === "signature" ? "text-green" :
    "text-fg-muted";
  const retentionCls =
    a.retention === "warn" ? "text-amber" :
    a.retention === "pinned" ? "text-cyan" :
    "text-fg-dim";
  return (
    <div className={`grid grid-cols-[140px_1fr_70px_70px_80px_60px_60px_80px_70px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2 ${a.expanded ? "bg-cyan/[0.03]" : ""}`}>
      <span className="truncate font-mono text-[10px] text-fg-muted">{a.digest}</span>
      <span className="flex min-w-0 items-center gap-2">
        <span className="truncate font-mono text-[12px] text-fg">{a.name}<span className="text-fg-dim">:</span><span className="text-fg-muted">{a.tag}</span></span>
        {a.prod && <span className="rounded border border-green/30 bg-green/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-green">prod</span>}
        {a.signed && <span className="rounded border border-green/30 bg-green/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-green">cosign</span>}
        {a.multiArch && <span className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">amd64+arm64</span>}
      </span>
      <span className={`inline-flex items-center gap-1 font-mono text-[10px] ${typeCls}`}>
        <span className="text-[11px]">{typeIcon}</span>{a.type}
      </span>
      <span className="mono-num text-right font-mono text-[11px] text-fg-muted">{a.size}</span>
      <span className="font-mono text-[10px] text-fg-dim">{a.built}</span>
      <span className="font-mono text-[10px] text-fg-dim">{a.pulled}</span>
      <span className="mono-num text-right font-mono text-[11px] text-fg-muted">{a.pulls}</span>
      <span className={`font-mono text-[10px] uppercase tracking-wider ${retentionCls}`}>
        {a.retention === "warn" ? "expires 7d" : a.retention === "pinned" ? "pinned" : "90d"}
      </span>
      <Link to="/app/build" className="text-right font-mono text-[10px] text-fg-muted hover:text-fg">{a.build.slice(0, 10)}</Link>
    </div>
  );
}

function ExpandedArtifact() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
          <span className="font-mono text-[12px] font-medium">auth-api:v2.0.132</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">container</span>
          <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] text-green">cosign signed</span>
          <span className="font-mono text-[10px] text-fg-dim">142 MB · linked to <Link to="/app/build" className="hover:text-fg">bld_zk4Kx7</Link></span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Re-scan</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">✓ Sign</button>
          <button className="rounded border border-cyan bg-cyan/10 px-2.5 py-1 text-[11px] font-semibold text-cyan hover:bg-cyan/15">↑ Promote</button>
          <button className="rounded border border-red/30 bg-red/[0.05] px-2.5 py-1 text-[11px] text-red hover:bg-red/10">Delete</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_360px]">
        <div className="bg-surface">
          <ManifestViewer />
          <LayersBreakdown />
          <Vulnerabilities />
          <PullHistory />
        </div>
        <aside className="flex flex-col gap-px bg-line">
          <ProvenanceCard />
          <PullUrlCard />
          <UsedByCard />
          <RetentionCard />
        </aside>
      </div>
    </section>
  );
}

function ManifestViewer() {
  const json = `{
  "schemaVersion": 2,
  "mediaType": "application/vnd.oci.image.manifest.v1+json",
  "config": {
    "mediaType": "application/vnd.oci.image.config.v1+json",
    "size": 4218,
    "digest": "sha256:7zJ2cKx2bF3dE..."
  },
  "layers": [
    { "size":  8294400, "digest": "sha256:base..."  },
    { "size": 29360128, "digest": "sha256:deps..."  },
    { "size":  4194304, "digest": "sha256:app..."   },
    { "size":   421888, "digest": "sha256:cfg..."   }
  ],
  "annotations": {
    "org.opencontainers.image.source":  "github.com/chronark/auth-api",
    "org.opencontainers.image.revision":"a3f1c2d"
  }
}`;
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Manifest</h4>
        <a href="#" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">copy ⌘C</a>
      </div>
      <pre className="overflow-x-auto rounded border border-line bg-surface-2/60 px-3 py-3 font-mono text-[11px] leading-snug text-fg-muted">{json}</pre>
    </div>
  );
}

function LayersBreakdown() {
  const layers = [
    { name: "base · alpine:3.19", size: 8.0, color: "fg-dim", info: "8 MB · cached" },
    { name: "runtime deps · node_modules", size: 28.0, color: "blue", info: "28 MB · 412 packages" },
    { name: "app code · /app/dist", size: 4.0, color: "cyan", info: "4 MB · changed" },
    { name: "config · /etc/auth-api", size: 0.41, color: "fg-muted", info: "412 KB · changed" },
  ];
  const total = layers.reduce((a, b) => a + b.size, 0);
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Layers breakdown</h4>
        <span className="font-mono text-[10px] text-fg-dim">4 layers · 142 MB compressed</span>
      </div>
      <div className="mb-3 flex h-3 overflow-hidden rounded border border-line bg-surface-2">
        {layers.map((l) => (
          <span key={l.name} className={`block ${l.color === "cyan" ? "bg-cyan" : l.color === "blue" ? "bg-blue/70" : l.color === "fg-muted" ? "bg-fg-muted" : "bg-fg-dim"}`} style={{ width: `${(l.size / total) * 100}%` }} title={l.name} />
        ))}
      </div>
      <div className="space-y-1.5">
        {layers.map((l) => (
          <div key={l.name} className="grid grid-cols-[1fr_120px] items-center gap-3 rounded border border-line bg-surface-2/40 px-3 py-1.5 font-mono text-[11px]">
            <span className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${l.color === "cyan" ? "bg-cyan" : l.color === "blue" ? "bg-blue/70" : l.color === "fg-muted" ? "bg-fg-muted" : "bg-fg-dim"}`} />
              <span className="text-fg-muted">{l.name}</span>
            </span>
            <span className="text-right text-fg-dim">{l.info}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Vulnerabilities() {
  const cves = [
    { id: "CVE-2026-3041", severity: "critical", pkg: "openssl", versions: "3.0.7 → 3.0.13", desc: "Buffer overflow in TLS handshake parser" },
    { id: "CVE-2026-1218", severity: "medium", pkg: "libxml2", versions: "2.10.4 → 2.12.4", desc: "Use-after-free in XInclude" },
    { id: "CVE-2026-0419", severity: "medium", pkg: "zlib", versions: "1.2.13 → 1.3.1", desc: "Heap-based out-of-bounds read" },
    { id: "CVE-2026-2117", severity: "medium", pkg: "curl", versions: "8.4.0 → 8.6.0", desc: "TOCTOU in cookie file parser" },
  ];
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Vulnerabilities</h4>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded border border-red/30 bg-red/[0.06] px-1.5 py-px text-red">1 critical</span>
          <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px text-amber">3 medium</span>
          <span className="text-fg-dim">scanned 14m ago</span>
        </div>
      </div>
      <div className="overflow-hidden rounded border border-line">
        <div className="grid grid-cols-[120px_70px_100px_120px_1fr] gap-2 bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>cve</span>
          <span>severity</span>
          <span>package</span>
          <span>fix</span>
          <span>summary</span>
        </div>
        {cves.map((c) => {
          const sev = c.severity === "critical" ? "text-red" : c.severity === "medium" ? "text-amber" : "text-fg-muted";
          const dot = c.severity === "critical" ? "bg-red" : c.severity === "medium" ? "bg-amber" : "bg-fg-muted";
          return (
            <div key={c.id} className="grid grid-cols-[120px_70px_100px_120px_1fr] items-center gap-2 border-t border-line bg-surface px-3 py-1.5 font-mono text-[11px]">
              <span className="text-fg">{c.id}</span>
              <span className={`inline-flex items-center gap-1.5 ${sev}`}><span className={`size-1.5 rounded-full ${dot}`} />{c.severity}</span>
              <span className="text-fg-muted">{c.pkg}</span>
              <span className="text-fg-dim">{c.versions}</span>
              <span className="truncate text-fg-muted">{c.desc}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PullHistory() {
  const data = [184, 218, 247, 312, 384, 426, 412, 388, 412, 458, 482, 512, 524, 482, 442, 462, 488, 512, 542, 587, 612, 632, 612, 588];
  const max = Math.max(...data);
  return (
    <div className="px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Pull history · 24h</h4>
        <span className="font-mono text-[10px] text-fg-dim">4,213 pulls · 60-min buckets</span>
      </div>
      <div className="grid h-[80px] items-end gap-0.5" style={{ gridTemplateColumns: `repeat(${data.length}, 1fr)` }}>
        {data.map((n, i) => {
          const pct = (n / max) * 100;
          return (
            <div key={i} className="flex h-full items-end overflow-hidden rounded-[2px] bg-surface-2" title={`${n} pulls`}>
              <div className="min-h-[2px] w-full rounded-b-[2px] bg-cyan/70" style={{ height: `${pct}%` }} />
            </div>
          );
        })}
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>24h ago</span>
        <span>now</span>
      </div>
    </div>
  );
}

function ProvenanceCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Provenance</h4>
      <div className="rounded border border-green/30 bg-green/[0.04] px-3 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="size-1.5 rounded-full bg-green" />
          <span className="text-green">SLSA Level 3</span>
          <span className="ml-auto text-fg-dim">verified</span>
        </div>
        <div className="mt-1 font-mono text-[10px] text-fg-muted">In-toto build attestation present</div>
      </div>
      <div className="mt-3 grid grid-cols-[80px_1fr] gap-x-2 gap-y-1.5 border-t border-line pt-3 font-mono text-[10px]">
        <span className="text-fg-dim">signed-by</span>
        <span className="text-fg break-all">chronark@unkey.com</span>
        <span className="text-fg-dim">key-fp</span>
        <span className="text-fg-muted break-all">SHA256:7zJ2cKx2bF3dE…aB12</span>
        <span className="text-fg-dim">issuer</span>
        <span className="text-fg-muted">github.com/chronark</span>
        <span className="text-fg-dim">builder</span>
        <span className="text-fg-muted">unkey-build-runner@v1.4</span>
        <span className="text-fg-dim">source</span>
        <span className="text-fg-muted break-all">github.com/chronark/auth-api@a3f1c2d</span>
      </div>
      <a href="#" className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">view sbom →</a>
    </div>
  );
}

function PullUrlCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Pull</h4>
      <pre className="overflow-x-auto rounded border border-line bg-surface-2/60 px-3 py-2 font-mono text-[10px] leading-snug text-fg-muted whitespace-pre">{`docker pull \\
  registry.unkey.com/auth-api:v2.0.132@sha256:7zJ2cKx...`}</pre>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>4 region mirrors</span>
        <a href="#" className="hover:text-fg">copy →</a>
      </div>
    </div>
  );
}

function UsedByCard() {
  const usages = [
    { name: "auth-api · production", region: "iad" },
    { name: "auth-api · production", region: "lhr" },
    { name: "auth-api · production", region: "bom" },
    { name: "auth-api · production", region: "gru" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Used by</h4>
      <div className="space-y-1.5">
        {usages.map((u, i) => (
          <Link key={i} to="/app/deploy" className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-2.5 py-1.5 font-mono text-[11px] hover:bg-surface-2">
            <span className="size-1 rounded-full bg-green" />
            <span className="text-fg-muted">{u.name}</span>
            <span className="ml-auto text-fg-dim">{u.region}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function RetentionCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Retention</h4>
      <div className="rounded border border-line bg-surface-2/40 px-3 py-2.5 font-mono text-[11px]">
        <div className="flex items-center justify-between">
          <span className="text-fg-muted">policy</span>
          <span className="text-fg">90 days</span>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-fg-muted">expires</span>
          <span className="text-fg-dim">in 76 days</span>
        </div>
      </div>
      <label className="mt-3 flex items-center gap-2 rounded border border-cyan/20 bg-cyan/[0.04] px-3 py-2 text-[11px] text-fg-muted">
        <span className="inline-flex h-4 w-7 items-center rounded-full bg-line-strong px-0.5">
          <span className="size-3 rounded-full bg-fg-muted" />
        </span>
        Pin to keep forever
      </label>
    </div>
  );
}

function Storage() {
  const top = [
    { name: "ai-inference-worker:v0.10", size: "1.4 GB", pct: 32 },
    { name: "ai-inference-worker:v0.09", size: "1.4 GB", pct: 32 },
    { name: "ai-inference-worker:v0.08", size: "1.3 GB", pct: 30 },
    { name: "dashboard:v4.18-debug", size: "412 MB", pct: 9 },
    { name: "auth-api:v2.0.130", size: "144 MB", pct: 3 },
    { name: "auth-api:v2.0.129", size: "144 MB", pct: 3 },
    { name: "auth-api:v2.0.128", size: "144 MB", pct: 3 },
    { name: "billing-worker:v1.18", size: "84 MB", pct: 2 },
    { name: "gateway:v3.5", size: "64 MB", pct: 1 },
    { name: "kv-controller:v1.3", size: "38 MB", pct: 1 },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Storage</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Top 10 largest · 47 GB total</div>
        </div>
        <button className="rounded border border-amber/30 bg-amber/[0.06] px-2.5 py-1 text-[11px] text-amber hover:bg-amber/10">Reclaim 4.2 GB</button>
      </div>
      <div className="px-5 py-3">
        {top.map((t) => (
          <div key={t.name} className="grid grid-cols-[1fr_70px_60px] items-center gap-3 border-b border-line py-1.5 font-mono text-[11px] last:border-b-0">
            <span className="truncate text-fg">{t.name}</span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${t.pct}%` }} />
            </span>
            <span className="mono-num text-right text-fg-muted">{t.size}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] text-fg-dim">
        Older variants of <span className="text-fg-muted">ai-inference-worker</span> account for 8.4 GB · consider cleanup policy
      </div>
    </section>
  );
}

function Promotion() {
  const candidates = [
    { name: "auth-api:v2.0.132", from: "staging", to: "production", checks: "smoke 6/6 · scan ok · signed", ready: true },
    { name: "billing-worker:v1.19", from: "staging", to: "production", checks: "smoke 4/4 · scan 1 medium · signed", ready: true },
    { name: "webhook-dispatcher:v0.85", from: "candidate", to: "staging", checks: "smoke 6/6 · pending sign", warn: true },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Ready to promote</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 candidates · staging → production</div>
        </div>
        <Link to="/app/rollouts" className="font-mono text-[10px] uppercase tracking-wider text-cyan hover:underline">manage rollouts →</Link>
      </div>
      <div className="flex flex-col">
        {candidates.map((c, i) => (
          <div key={i} className="flex items-center gap-3 border-t border-line px-5 py-3 first:border-t-0">
            <span className={`size-1.5 rounded-full ${c.ready ? "bg-green" : "bg-amber"}`} />
            <div className="min-w-0 flex-1">
              <div className="font-mono text-[12px] text-fg truncate">{c.name}</div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-dim">
                <span className="text-fg-muted">{c.from}</span> → <span className="text-fg-muted">{c.to}</span>
                <span className="mx-1.5 text-fg-dim">·</span>
                <span className={c.warn ? "text-amber" : "text-fg-dim"}>{c.checks}</span>
              </div>
            </div>
            <button className={`shrink-0 rounded border px-2.5 py-1 text-[11px] font-semibold ${c.ready ? "border-cyan bg-cyan/10 text-cyan hover:bg-cyan/15" : "border-amber/30 bg-amber/[0.04] text-amber hover:bg-amber/10"}`}>
              {c.ready ? "↑ Promote" : "Review"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
