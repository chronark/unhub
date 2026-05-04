import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/artifacts")({
  component: ArtifactsPage,
});

function ArtifactsPage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <Inventory />
      <FeaturedArtifact />
      <SecondaryGrid />
    </div>
  );
}

/* ---------- Header ---------- */

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Artifacts</span>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
            Artifacts
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Container images, bundles and signed binaries published from your build pipeline.
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Pull
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Promote
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Sign with cosign
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Hero stat block ---------- */

function Hero() {
  return (
    <section>
      <Eyebrow>At a glance</Eyebrow>

      <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        {/* Lead stat */}
        <div className="bg-surface px-8 py-8 lg:col-span-1">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Artifacts in registry
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="mono-num text-[56px] font-semibold leading-none tracking-tighter text-fg">
              412
            </span>
            <span className="text-[14px] text-fg-muted">across 24 services</span>
          </div>
          <div className="mt-6 flex items-center gap-2 font-mono text-[11px] text-fg-muted">
            <span>registry.unkey.com</span>
            <span className="text-fg-dim">·</span>
            <span>4 region mirrors</span>
          </div>
        </div>

        {/* Supporting stat: storage */}
        <div className="bg-surface px-8 py-8">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Total size
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">
              47
            </span>
            <span className="text-[18px] text-fg-muted">GB</span>
          </div>
          <div className="mt-6 mono-num text-[13px] text-fg-muted">
            +1.4 GB this week
          </div>
          <div className="mt-2 mono-num text-[13px] text-green">
            412 GB pulled · last 24h
          </div>
        </div>

        {/* Supporting stat: trust */}
        <div className="bg-surface px-8 py-8">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Signed &amp; attested
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-green">
              14
            </span>
            <span className="text-[18px] text-fg-muted">cosign · SLSA L3</span>
          </div>
          <div className="mt-6 mono-num text-[13px] text-amber">
            3 retention warnings
          </div>
          <div className="mt-2 mono-num text-[13px] text-fg-muted">
            expire within 7 days
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Inventory ---------- */

function Inventory() {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Inventory</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
            All artifacts
          </h2>
        </div>
        <span className="font-mono text-[11px] text-fg-dim">
          showing 17 of 412
        </span>
      </div>

      <div className="mt-5">
        <FilterBar />
      </div>

      <div className="mt-5">
        <ArtifactsTable />
      </div>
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
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-1">
        {types.map(([l, n, a]) => (
          <a
            key={l}
            href="#"
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-[13px] font-medium ${
              a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {l}
            <span className={`font-mono text-[11px] ${a ? "text-fg-muted" : "text-fg-dim"}`}>
              {n}
            </span>
          </a>
        ))}
      </div>

      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-fg-dim"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        Search by digest, name, tag
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[11px] text-fg-dim">
          /
        </kbd>
      </div>

      <a
        href="#"
        className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg"
      >
        Signed only
      </a>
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
  pulls: string;
  retention: "ok" | "warn" | "pinned";
  build: string;
  expanded?: boolean;
};

const ARTIFACTS: Artifact[] = [
  { digest: "sha256:7zJ2cKx", name: "auth-api", tag: "v2.0.132", type: "container", signed: true, size: "142 MB", built: "14m", pulls: "4,213", retention: "ok", build: "bld_zk4Kx7", expanded: true },
  { digest: "sha256:f1e8c3b", name: "auth-api", tag: "v2.0.131", type: "container", prod: true, signed: true, size: "144 MB", built: "1d", pulls: "28k", retention: "pinned", build: "bld_8nR2Tq" },
  { digest: "sha256:a3f1c2d", name: "auth-api", tag: "v2.0.130", type: "container", signed: true, size: "144 MB", built: "3d", pulls: "8.4k", retention: "ok", build: "bld_4mKfJa" },
  { digest: "sha256:b4e7f2a", name: "billing-worker", tag: "v1.19", type: "container", signed: true, size: "84 MB", built: "2h", pulls: "1,142", retention: "ok", build: "bld_2pLwSm" },
  { digest: "sha256:c8d4e2f", name: "billing-worker", tag: "v1.18", type: "container", prod: true, size: "82 MB", built: "5d", pulls: "12k", retention: "pinned", build: "bld_5xVnPl" },
  { digest: "sha256:d2c1f4e", name: "dashboard", tag: "v4.19", type: "js-bundle", size: "1.2 MB", built: "8h", pulls: "2,312", retention: "ok", build: "bld_8tBxKn" },
  { digest: "sha256:e3a8b1c", name: "dashboard-sourcemap", tag: "v4.19", type: "source-map", size: "8.4 MB", built: "8h", pulls: "12", retention: "ok", build: "bld_8tBxKn" },
  { digest: "sha256:9pLrKn8", name: "mail-service", tag: "v0.43", type: "container", signed: true, size: "47 MB", built: "90d", pulls: "412", retention: "warn", build: "bld_9pLrKn" },
  { digest: "sha256:6qZf3t1", name: "mail-service", tag: "v0.42", type: "container", size: "47 MB", built: "92d", pulls: "82", retention: "warn", build: "bld_6qZf3t" },
  { digest: "sha256:1jHsKn2", name: "gateway", tag: "v3.5", type: "container", multiArch: true, signed: true, size: "64 MB", built: "1d", pulls: "8.4k", retention: "ok", build: "bld_1jHsKn" },
  { digest: "sha256:4mKfJa3", name: "kv-controller", tag: "v1.3", type: "container", size: "38 MB", built: "1d", pulls: "1,084", retention: "ok", build: "bld_4mKfJa3" },
  { digest: "sha256:2pLwSm4", name: "webhook-dispatcher", tag: "v0.85", type: "container", signed: true, size: "52 MB", built: "8m", pulls: "0", retention: "ok", build: "bld_2pLwSm4" },
  { digest: "sha256:5xVnPl5", name: "sbom-auth-api", tag: "v2.0.131", type: "sbom", signed: true, size: "412 KB", built: "1d", pulls: "8", retention: "pinned", build: "bld_8nR2Tq" },
  { digest: "sha256:8tBxKn6", name: "signed-binary-cli", tag: "0.42", type: "binary", signed: true, size: "12 MB", built: "2d", pulls: "184", retention: "ok", build: "bld_8tBxKn6" },
  { digest: "sha256:3pLwSm7", name: "cosign-signature-bundle", tag: "auth-api-v2.0.131", type: "signature", size: "4 KB", built: "1d", pulls: "12", retention: "pinned", build: "bld_8nR2Tq" },
  { digest: "sha256:7nR2Tq8", name: "ai-inference-worker", tag: "v0.12", type: "container", size: "1.4 GB", built: "4d", pulls: "284", retention: "ok", build: "bld_7nR2Tq8" },
  { digest: "sha256:0mKfJa9", name: "analytics-ingestor", tag: "v0.4.1", type: "container", signed: true, size: "62 MB", built: "2d", pulls: "4.2k", retention: "ok", build: "bld_0mKfJa9" },
];

function ArtifactsTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[1.6fr_1fr_120px_120px_100px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <span>Name &middot; tag</span>
        <span>Type</span>
        <span className="text-right">Size</span>
        <span className="text-right">Pulls</span>
        <span className="text-right">Retention</span>
      </div>

      {ARTIFACTS.map((a) => (
        <ArtifactRow key={a.digest + a.tag} a={a} />
      ))}

      <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[13px] text-fg-muted">
        <span>
          Showing <strong className="text-fg">17</strong> of 412
        </span>
        <div className="flex gap-1">
          {["←", "1", "2", "3", "…", "25", "→"].map((p, i) => (
            <a
              key={p + i}
              href="#"
              className={`rounded border px-2.5 py-1 font-mono text-[11px] ${
                i === 1
                  ? "border-fg bg-fg text-canvas"
                  : "border-line-strong bg-surface text-fg-muted hover:text-fg"
              }`}
            >
              {p}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArtifactRow({ a }: { a: Artifact }) {
  const typeCls =
    a.type === "container"
      ? "text-blue"
      : a.type === "js-bundle"
        ? "text-amber"
        : a.type === "binary"
          ? "text-purple"
          : a.type === "sbom"
            ? "text-cyan"
            : a.type === "signature"
              ? "text-green"
              : "text-fg-muted";

  const retentionCls =
    a.retention === "warn"
      ? "text-amber"
      : a.retention === "pinned"
        ? "text-cyan"
        : "text-fg-dim";

  return (
    <div
      className={`grid grid-cols-[1.6fr_1fr_120px_120px_100px] items-center gap-6 border-t border-line px-6 py-4 hover:bg-surface-2 ${
        a.expanded ? "bg-cyan/[0.03]" : ""
      }`}
    >
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="font-mono text-[14px] text-fg">
            {a.name}
            <span className="text-fg-dim">:</span>
            <span className="text-fg-muted">{a.tag}</span>
          </span>
          {a.prod && (
            <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-green">
              prod
            </span>
          )}
          {a.signed && (
            <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-green">
              cosign
            </span>
          )}
          {a.multiArch && (
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              amd64+arm64
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-fg-dim">
          <span className="truncate">{a.digest}</span>
          <span>·</span>
          <span>built {a.built} ago</span>
        </div>
      </div>

      <span className={`font-mono text-[12px] ${typeCls}`}>{a.type}</span>
      <span className="mono-num text-right font-mono text-[13px] text-fg">{a.size}</span>
      <span className="mono-num text-right font-mono text-[13px] text-fg-muted">{a.pulls}</span>
      <span
        className={`text-right font-mono text-[11px] uppercase tracking-wider ${retentionCls}`}
      >
        {a.retention === "warn" ? "expires 7d" : a.retention === "pinned" ? "pinned" : "90d"}
      </span>
    </div>
  );
}

/* ---------- Featured artifact (expanded) ---------- */

function FeaturedArtifact() {
  return (
    <section>
      <Eyebrow>Selected artifact</Eyebrow>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
        <header className="flex flex-col gap-4 border-b border-line px-8 py-6 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              <span className="size-1.5 rounded-full bg-cyan ring-2 ring-cyan/15" />
              live · linked to{" "}
              <Link to="/v2/build" className="text-fg-muted hover:text-fg">
                bld_zk4Kx7
              </Link>
            </div>
            <h3 className="mt-2 font-mono text-[24px] font-semibold tracking-tight text-fg">
              auth-api:v2.0.132
            </h3>
            <p className="mt-1.5 text-[14px] text-fg-muted">
              Container · 142 MB · cosign signed · SLSA Level 3
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Re-scan
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Sign
            </button>
            <button className="rounded-md border border-cyan bg-cyan/10 px-3 py-1.5 text-[13px] font-semibold text-cyan hover:bg-cyan/15">
              Promote
            </button>
            <button className="rounded-md border border-red/30 bg-red/[0.05] px-3 py-1.5 text-[13px] text-red hover:bg-red/10">
              Delete
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_360px]">
          <div className="flex flex-col gap-px bg-line">
            <div className="bg-surface">
              <Manifest />
            </div>
            <div className="bg-surface">
              <Layers />
            </div>
            <div className="bg-surface">
              <Vulnerabilities />
            </div>
            <div className="bg-surface">
              <PullHistory />
            </div>
          </div>

          <aside className="flex flex-col gap-px bg-line">
            <div className="bg-surface">
              <Provenance />
            </div>
            <div className="bg-surface">
              <PullCommand />
            </div>
            <div className="bg-surface">
              <UsedBy />
            </div>
            <div className="bg-surface">
              <Retention />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Manifest() {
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
    <div className="px-8 py-7">
      <div className="flex items-center justify-between">
        <Eyebrow>Manifest</Eyebrow>
        <a
          href="#"
          className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg"
        >
          copy
        </a>
      </div>
      <pre className="mt-4 overflow-x-auto rounded-md border border-line bg-canvas px-4 py-3 font-mono text-[12px] leading-relaxed text-fg-muted">
        {json}
      </pre>
    </div>
  );
}

function Layers() {
  const layers = [
    { name: "base · alpine:3.19", size: 8.0, color: "fg-dim", info: "8 MB · cached" },
    { name: "runtime deps · node_modules", size: 28.0, color: "blue", info: "28 MB · 412 packages" },
    { name: "app code · /app/dist", size: 4.0, color: "cyan", info: "4 MB · changed" },
    { name: "config · /etc/auth-api", size: 0.41, color: "fg-muted", info: "412 KB · changed" },
  ];
  const total = layers.reduce((a, b) => a + b.size, 0);
  return (
    <div className="px-8 py-7">
      <div className="flex items-center justify-between">
        <Eyebrow>Layers</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">4 layers · 142 MB</span>
      </div>

      <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-surface-2">
        {layers.map((l) => (
          <span
            key={l.name}
            className={`block ${
              l.color === "cyan"
                ? "bg-cyan"
                : l.color === "blue"
                  ? "bg-blue/70"
                  : l.color === "fg-muted"
                    ? "bg-fg-muted"
                    : "bg-fg-dim"
            }`}
            style={{ width: `${(l.size / total) * 100}%` }}
            title={l.name}
          />
        ))}
      </div>

      <div className="mt-5 space-y-3">
        {layers.map((l) => (
          <div
            key={l.name}
            className="grid grid-cols-[1fr_140px] items-center gap-4 font-mono text-[13px]"
          >
            <span className="flex items-center gap-2.5">
              <span
                className={`size-1.5 rounded-full ${
                  l.color === "cyan"
                    ? "bg-cyan"
                    : l.color === "blue"
                      ? "bg-blue/70"
                      : l.color === "fg-muted"
                        ? "bg-fg-muted"
                        : "bg-fg-dim"
                }`}
              />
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
    { id: "CVE-2026-3041", severity: "critical", pkg: "openssl", versions: "3.0.7 → 3.0.13" },
    { id: "CVE-2026-1218", severity: "medium", pkg: "libxml2", versions: "2.10.4 → 2.12.4" },
    { id: "CVE-2026-0419", severity: "medium", pkg: "zlib", versions: "1.2.13 → 1.3.1" },
    { id: "CVE-2026-2117", severity: "medium", pkg: "curl", versions: "8.4.0 → 8.6.0" },
  ];
  return (
    <div className="px-8 py-7">
      <div className="flex items-center justify-between">
        <Eyebrow>Vulnerabilities</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">scanned 14m ago</span>
      </div>

      <div className="mt-4 flex items-center gap-3 font-mono text-[12px]">
        <span className="rounded border border-red/30 bg-red/[0.06] px-2 py-0.5 text-red">
          1 critical
        </span>
        <span className="rounded border border-amber/30 bg-amber/[0.06] px-2 py-0.5 text-amber">
          3 medium
        </span>
      </div>

      <div className="mt-5">
        <div className="grid grid-cols-[1fr_100px_120px_100px] gap-4 pb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>CVE</span>
          <span>Severity</span>
          <span>Package</span>
          <span className="text-right">Fix</span>
        </div>
        {cves.map((c) => {
          const sev =
            c.severity === "critical"
              ? "text-red"
              : c.severity === "medium"
                ? "text-amber"
                : "text-fg-muted";
          const dot =
            c.severity === "critical"
              ? "bg-red"
              : c.severity === "medium"
                ? "bg-amber"
                : "bg-fg-muted";
          return (
            <div
              key={c.id}
              className="grid grid-cols-[1fr_100px_120px_100px] items-center gap-4 border-t border-line py-3 font-mono text-[13px]"
            >
              <span className="text-fg">{c.id}</span>
              <span className={`inline-flex items-center gap-2 ${sev}`}>
                <span className={`size-1.5 rounded-full ${dot}`} />
                {c.severity}
              </span>
              <span className="text-fg-muted">{c.pkg}</span>
              <span className="text-right text-fg-dim">{c.versions}</span>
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
    <div className="px-8 py-7">
      <div className="flex items-center justify-between">
        <Eyebrow>Pulls · last 24h</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">4,213 total</span>
      </div>

      <div
        className="mt-5 grid h-[80px] items-end gap-1"
        style={{ gridTemplateColumns: `repeat(${data.length}, 1fr)` }}
      >
        {data.map((n, i) => {
          const pct = (n / max) * 100;
          return (
            <div
              key={i}
              className="flex h-full items-end overflow-hidden rounded-[2px]"
              title={`${n} pulls`}
            >
              <div
                className="min-h-[2px] w-full rounded-[2px] bg-cyan/70"
                style={{ height: `${pct}%` }}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex justify-between font-mono text-[11px] text-fg-dim">
        <span>24h ago</span>
        <span>now</span>
      </div>
    </div>
  );
}

function Provenance() {
  return (
    <div className="px-8 py-7">
      <Eyebrow>Provenance</Eyebrow>

      <div className="mt-4 rounded-md border border-green/30 bg-green/[0.04] px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-[12px]">
          <span className="size-1.5 rounded-full bg-green" />
          <span className="text-green">SLSA Level 3 verified</span>
        </div>
        <div className="mt-1.5 font-mono text-[11px] text-fg-muted">
          In-toto build attestation present
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-[80px_1fr] gap-x-3 gap-y-2.5 font-mono text-[11px]">
        <dt className="text-fg-dim">signed</dt>
        <dd className="break-all text-fg">chronark@unkey.com</dd>
        <dt className="text-fg-dim">key</dt>
        <dd className="break-all text-fg-muted">SHA256:7zJ2cKx2bF3dE…aB12</dd>
        <dt className="text-fg-dim">issuer</dt>
        <dd className="text-fg-muted">github.com/chronark</dd>
        <dt className="text-fg-dim">builder</dt>
        <dd className="text-fg-muted">unkey-build-runner@v1.4</dd>
        <dt className="text-fg-dim">source</dt>
        <dd className="break-all text-fg-muted">github.com/chronark/auth-api@a3f1c2d</dd>
      </dl>

      <a
        href="#"
        className="mt-5 inline-flex font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg"
      >
        view sbom
      </a>
    </div>
  );
}

function PullCommand() {
  return (
    <div className="px-8 py-7">
      <Eyebrow>Pull command</Eyebrow>
      <pre className="mt-4 overflow-x-auto rounded-md border border-line bg-canvas px-4 py-3 font-mono text-[11px] leading-relaxed text-fg-muted whitespace-pre">
        {`docker pull \\
  registry.unkey.com/auth-api:v2.0.132@sha256:7zJ2cKx...`}
      </pre>
      <div className="mt-3 flex justify-between font-mono text-[11px] text-fg-dim">
        <span>4 region mirrors</span>
        <a href="#" className="hover:text-fg">copy</a>
      </div>
    </div>
  );
}

function UsedBy() {
  const usages = [
    { name: "auth-api · production", region: "iad" },
    { name: "auth-api · production", region: "lhr" },
    { name: "auth-api · production", region: "bom" },
    { name: "auth-api · production", region: "gru" },
  ];
  return (
    <div className="px-8 py-7">
      <Eyebrow>Used by</Eyebrow>
      <div className="mt-4 flex flex-col">
        {usages.map((u, i) => (
          <Link
            key={i}
            to="/v2/deploy"
            className="flex items-center gap-2.5 border-t border-line py-3 font-mono text-[13px] first:border-t-0 hover:text-fg"
          >
            <span className="size-1.5 rounded-full bg-green" />
            <span className="text-fg-muted">{u.name}</span>
            <span className="ml-auto text-fg-dim">{u.region}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Retention() {
  return (
    <div className="px-8 py-7">
      <Eyebrow>Retention</Eyebrow>

      <dl className="mt-4 grid grid-cols-[1fr_auto] gap-y-2.5 font-mono text-[13px]">
        <dt className="text-fg-muted">policy</dt>
        <dd className="text-fg">90 days</dd>
        <dt className="text-fg-muted">expires</dt>
        <dd className="text-fg-dim">in 76 days</dd>
      </dl>

      <label className="mt-5 flex items-center gap-2.5 rounded-md border border-cyan/20 bg-cyan/[0.04] px-3 py-2.5 text-[13px] text-fg-muted">
        <span className="inline-flex h-4 w-7 items-center rounded-full bg-line-strong px-0.5">
          <span className="size-3 rounded-full bg-fg-muted" />
        </span>
        Pin to keep forever
      </label>
    </div>
  );
}

/* ---------- Secondary grid ---------- */

function SecondaryGrid() {
  return (
    <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Storage />
      <Promotion />
    </section>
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
    <section className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-5">
        <div>
          <Eyebrow>Storage</Eyebrow>
          <h3 className="mt-2 text-[18px] font-semibold tracking-tight text-fg">
            Top 10 largest
          </h3>
          <p className="mt-1 text-[13px] text-fg-muted">47 GB total in registry</p>
        </div>
        <button className="shrink-0 rounded-md border border-amber/30 bg-amber/[0.06] px-3 py-1.5 text-[13px] font-medium text-amber hover:bg-amber/10">
          Reclaim 4.2 GB
        </button>
      </div>

      <div className="px-7 py-3">
        {top.map((t) => (
          <div
            key={t.name}
            className="grid grid-cols-[1fr_90px_70px] items-center gap-4 border-t border-line py-3 font-mono text-[13px] first:border-t-0"
          >
            <span className="truncate text-fg">{t.name}</span>
            <span className="h-1 overflow-hidden rounded-full bg-surface-2">
              <span
                className="block h-full bg-fg-muted"
                style={{ width: `${t.pct}%` }}
              />
            </span>
            <span className="mono-num text-right text-fg-muted">{t.size}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-line px-7 py-4 font-mono text-[11px] text-fg-dim">
        Older variants of <span className="text-fg-muted">ai-inference-worker</span> account for
        8.4 GB · consider cleanup policy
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
    <section className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-5">
        <div>
          <Eyebrow>Promotion</Eyebrow>
          <h3 className="mt-2 text-[18px] font-semibold tracking-tight text-fg">
            Ready to promote
          </h3>
          <p className="mt-1 text-[13px] text-fg-muted">3 candidates queued</p>
        </div>
        <Link
          to="/v2/rollouts"
          className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-cyan hover:underline"
        >
          manage rollouts
        </Link>
      </div>

      <div className="flex flex-col">
        {candidates.map((c, i) => (
          <div
            key={i}
            className="flex items-center gap-4 border-t border-line px-7 py-5 first:border-t-0"
          >
            <span
              className={`size-1.5 shrink-0 rounded-full ${c.ready ? "bg-green" : "bg-amber"}`}
            />
            <div className="min-w-0 flex-1">
              <div className="truncate font-mono text-[14px] text-fg">{c.name}</div>
              <div className="mt-1.5 font-mono text-[11px] text-fg-dim">
                <span className="text-fg-muted">{c.from}</span>
                <span className="mx-1.5">→</span>
                <span className="text-fg-muted">{c.to}</span>
                <span className="mx-2 text-fg-dim">·</span>
                <span className={c.warn ? "text-amber" : "text-fg-dim"}>{c.checks}</span>
              </div>
            </div>
            <button
              className={`shrink-0 rounded-md border px-3 py-1.5 text-[13px] font-semibold ${
                c.ready
                  ? "border-cyan bg-cyan/10 text-cyan hover:bg-cyan/15"
                  : "border-amber/30 bg-amber/[0.04] text-amber hover:bg-amber/10"
              }`}
            >
              {c.ready ? "Promote" : "Review"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- helpers ---------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
      {children}
    </span>
  );
}
