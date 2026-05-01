import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/ssh")({
  component: SshPage,
});

function SshPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <KpiStrip />
      <ActiveSessions />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
        <KeysTable />
        <JitRequests />
      </div>
      <RecentSessions />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <AllowedTargets />
        <Integrations />
      </div>
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">SSH access</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">SSH access</h1>
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">bastion live</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="mono-num text-fg">47</span> keys</span>
          <span className="text-fg-dim">·</span>
          <span className="text-green"><span className="mono-num">3</span> active sessions</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num">12</span> sessions / 24h</span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber"><span className="mono-num">1</span> JIT request pending</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Audit log</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↗ Request JIT</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Add public key</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "SSH keys", v: "47", delta: "+2 this week", up: true, spark: "M0,18 L20,17 L40,15 L60,13 L80,11" },
    { lbl: "Active sessions", v: "3", delta: "1 long-running", color: "amber" as const, spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "Bytes 24h", v: "412 MB", delta: "↑ 12%", up: true, spark: "M0,18 L20,15 L40,12 L60,10 L80,7" },
    { lbl: "Failed auth 24h", v: "12", delta: "all from 1 ip · blocked", color: "amber" as const, spark: "M0,18 L20,17 L40,16 L60,15 L80,16" },
    { lbl: "Last login", v: "4m ago", delta: "chronark · iad1", spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>{x.v}</div>
          <div className={`mono-num mt-0.5 text-[10px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

type Session = {
  user: string;
  initial: string;
  target: string;
  bastion: string;
  started: string;
  duration: string;
  cmd: string;
  bytes: string;
  longRun?: boolean;
};

const SESSIONS: Session[] = [
  { user: "chronark", initial: "C", target: "auth-api-prod-iad1-pod-7x82a", bastion: "bastion-iad1", started: "12m ago", duration: "12m 04s", cmd: "tail -f /var/log/auth.log", bytes: "8.4 MB", longRun: true },
  { user: "andreas", initial: "A", target: "billing-worker-prod-iad1-pod-3kn4q", bastion: "bastion-iad1", started: "4m ago", duration: "4m 18s", cmd: "psql $DATABASE_URL", bytes: "412 KB" },
  { user: "max", initial: "M", target: "edge-gateway-fra1-pod-9pl2x", bastion: "bastion-fra1", started: "47s ago", duration: "47s", cmd: "go tool pprof -http :8080 cpu.prof", bytes: "12 KB" },
];

function ActiveSessions() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-2">
          <h3 className="text-[13px] font-medium">Active sessions</h3>
          <span className="rounded-full border border-green/30 bg-green/[0.05] px-2 py-px font-mono text-[10px] text-green">3 live</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-fg-muted">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green/60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-green" />
            </span>
            recording
          </span>
          <button className="rounded-md border border-red/30 bg-red/[0.04] px-2.5 py-1 text-[11px] text-red hover:bg-red/15">terminate all</button>
        </div>
      </div>
      <div className="divide-y divide-line">
        {SESSIONS.map((s, i) => <SessionRow key={i} s={s} />)}
      </div>
    </section>
  );
}

function SessionRow({ s }: { s: Session }) {
  return (
    <div className={`grid grid-cols-[260px_1fr_300px_180px] items-center gap-4 px-5 py-3 ${s.longRun ? "bg-amber/[0.02]" : ""}`}>
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[12px] text-fg">{s.initial}</span>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-[13px] font-medium text-fg">{s.user}</span>
            {s.longRun && <span className="rounded border border-amber/30 bg-amber/[0.05] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-amber">long</span>}
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-fg-muted">
            <span>via</span>
            <span className="text-fg">{s.bastion}</span>
          </div>
        </div>
      </div>

      <div className="min-w-0">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">target</div>
        <div className="mt-0.5 flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-green animate-pulse" />
          <span className="truncate font-mono text-[11px] text-fg">{s.target}</span>
        </div>
      </div>

      <div className="min-w-0 rounded-md border border-line bg-surface-2 px-3 py-2">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">command</div>
        <div className="mt-0.5 truncate font-mono text-[11px] text-fg">$ {s.cmd}</div>
        <div className="mt-1 flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span>{s.duration}</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num">{s.bytes}</span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">▶ Watch live</button>
        <button className="rounded-md border border-red/30 bg-red/[0.04] px-2.5 py-1.5 text-[11px] text-red hover:bg-red/15">× Terminate</button>
      </div>
    </div>
  );
}

type Key = {
  fp: string;
  label: string;
  owner: string;
  initial: string;
  type: "Ed25519" | "RSA" | "ECDSA";
  strength: string;
  lastUsed: string;
  expires: string;
  scope: string[];
  source: "uploaded" | "github-sync" | "tailscale" | "teleport";
  status: "active" | "weak" | "expiring" | "revoked";
};

const KEYS: Key[] = [
  { fp: "SHA256:WkF2pNm9bQrSwKfJa6Bv2Lh8YnRxQv9LpZ8nFx72mV", label: "chronark macbook", owner: "chronark", initial: "C", type: "Ed25519", strength: "256", lastUsed: "4m", expires: "in 84d", scope: ["*"], source: "github-sync", status: "active" },
  { fp: "SHA256:8nR2TqWfPa9dKp3WkF2pNm9bQrSwKfJa6Bv2Lh8Yn", label: "chronark yubikey", owner: "chronark", initial: "C", type: "Ed25519", strength: "256 hw", lastUsed: "1h", expires: "never", scope: ["*"], source: "uploaded", status: "active" },
  { fp: "SHA256:4mKfJa6Bv2Lh8Yn9wQrKn3vMa8Tx6L1aBcDeFgHi2J", label: "andreas macbook", owner: "andreas", initial: "A", type: "Ed25519", strength: "256", lastUsed: "2m", expires: "in 47d", scope: ["auth-api", "billing-worker"], source: "github-sync", status: "active" },
  { fp: "SHA256:2pLwSm9aQ4nMxBr4mKfJa6Bv2Lh8YnRxQv9LpZ8nFx", label: "max linux", owner: "max", initial: "M", type: "Ed25519", strength: "256", lastUsed: "47s", expires: "in 12d", scope: ["edge-gateway", "ingest-worker"], source: "github-sync", status: "expiring" },
  { fp: "SHA256:7zJmRb1xYqWp4Ns2pLwSm9aQ4nMxBr4mKfJa6Bv2Lh", label: "ci-runner gh-actions", owner: "ci-bot", initial: "C", type: "Ed25519", strength: "256", lastUsed: "12m", expires: "never", scope: ["ci-runner"], source: "uploaded", status: "active" },
  { fp: "SHA256:5xVnPlKj4tBhWf2WkF2pNm9bQrSwKfJa6Bv2Lh8Yn", label: "ops-bot rotation", owner: "ops-bot", initial: "O", type: "Ed25519", strength: "256", lastUsed: "32m", expires: "in 14d", scope: ["*"], source: "uploaded", status: "active" },
  { fp: "SHA256:9wQrKn3vMa8Tx6L1aBcDeFgHi2Jk3L4mKfJa6Bv2Lh", label: "andreas yubikey", owner: "andreas", initial: "A", type: "Ed25519", strength: "256 hw", lastUsed: "yesterday", expires: "never", scope: ["*"], source: "uploaded", status: "active" },
  { fp: "SHA256:6kGhFs2rPx5Db1Q4mKfJa6Bv2Lh8YnRxQv9LpZ8nFx", label: "flo4604 personal", owner: "flo4604", initial: "F", type: "Ed25519", strength: "256", lastUsed: "3h", expires: "in 60d", scope: ["billing-worker"], source: "github-sync", status: "active" },
  { fp: "SHA256:1aBcDeFgHi2Jk3L4mKfJa6Bv2Lh8YnRxQv9LpZ8nFx", label: "tailscale node iad1", owner: "tailscale", initial: "T", type: "Ed25519", strength: "256", lastUsed: "now", expires: "never", scope: ["*"], source: "tailscale", status: "active" },
  { fp: "SHA256:3xQv9LpZ8nFx72mVWkF2pNm9bQrSwKfJa6Bv2Lh8Yn", label: "teleport auth-srv", owner: "teleport", initial: "T", type: "ECDSA", strength: "p-256", lastUsed: "32s", expires: "in 24h", scope: ["*"], source: "teleport", status: "active" },
  { fp: "SHA256:old:legacy:rsa1024:nogood:bv2lh8yn", label: "legacy bastion key", owner: "—", initial: "?", type: "RSA", strength: "1024", lastUsed: "84d", expires: "expired", scope: ["bastion"], source: "uploaded", status: "weak" },
  { fp: "SHA256:revoked:abcdef0123456789", label: "old-laptop chronark", owner: "chronark", initial: "C", type: "Ed25519", strength: "256", lastUsed: "120d", expires: "revoked", scope: ["—"], source: "uploaded", status: "revoked" },
  { fp: "SHA256:8a9bc12f4d5e6789aBcDeFgHi2Jk3L4mKfJa6Bv2Lh", label: "max yubikey", owner: "max", initial: "M", type: "Ed25519", strength: "256 hw", lastUsed: "2d", expires: "never", scope: ["*"], source: "uploaded", status: "active" },
  { fp: "SHA256:reviewer-bot-pr-key:8a9bc12f4d5e6789", label: "review-bot pr-bot", owner: "review-bot", initial: "R", type: "Ed25519", strength: "256", lastUsed: "8m", expires: "in 30d", scope: ["preview-only"], source: "uploaded", status: "active" },
];

function KeysTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">SSH keys</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Public keys · 14 of 47 · 1 weak · 1 revoked</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {[["All", "47", true], ["Active", "44"], ["Weak", "1"], ["Expiring", "1"], ["Revoked", "1"]].map(([l, n, a]) => (
              <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[260px_1fr_140px_80px_80px_140px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>fingerprint · label</span>
        <span>owner</span>
        <span>type · strength</span>
        <span className="text-right">last used</span>
        <span className="text-right">expires</span>
        <span>scope</span>
        <span className="text-right">status</span>
      </div>
      {KEYS.map((k) => <KeyRow key={k.fp} k={k} />)}
    </section>
  );
}

function KeyRow({ k }: { k: Key }) {
  const statusCls =
    k.status === "active" ? "text-green" :
    k.status === "expiring" ? "text-amber" :
    k.status === "weak" ? "text-red" :
    "text-fg-dim line-through";
  const dotCls =
    k.status === "active" ? "bg-green" :
    k.status === "expiring" ? "bg-amber" :
    k.status === "weak" ? "bg-red" :
    "bg-fg-dim";
  const isRevoked = k.status === "revoked";
  return (
    <div className={`grid grid-cols-[260px_1fr_140px_80px_80px_140px_80px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${k.status === "weak" ? "bg-red/[0.03]" : ""} ${isRevoked ? "opacity-60" : ""}`}>
      <span className="min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="truncate font-mono text-[11px] text-fg">{k.label}</span>
          {k.status === "weak" && <span className="rounded border border-red/30 bg-red/[0.05] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-red">weak</span>}
        </div>
        <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{k.fp.slice(0, 36)}…</div>
      </span>
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="grid size-4 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[9px] text-fg">{k.initial}</span>
        <span className="truncate font-mono text-[10px] text-fg-muted">{k.owner}</span>
        <span className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[9px] text-fg-dim">{k.source}</span>
      </span>
      <span className="font-mono text-[10px] text-fg-muted">
        <span className="text-fg">{k.type}</span> · {k.strength}
      </span>
      <span className="mono-num text-right font-mono text-[10px] text-fg-muted">{k.lastUsed}</span>
      <span className={`mono-num text-right font-mono text-[10px] ${k.status === "expiring" ? "text-amber" : k.status === "revoked" ? "text-red" : "text-fg-muted"}`}>{k.expires}</span>
      <span className="flex flex-wrap gap-1">
        {k.scope.map((s) => (
          <span key={s} className={`rounded border px-1 py-px font-mono text-[9px] ${s === "*" ? "border-amber/30 bg-amber/[0.05] text-amber" : "border-line-strong bg-surface-2 text-fg-muted"}`}>{s}</span>
        ))}
      </span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1 rounded-full ${dotCls}`} />
        {k.status}
      </span>
    </div>
  );
}

function JitRequests() {
  const requests = [
    { user: "Flo4604", initial: "F", target: "billing-worker-prod", duration: "1h", reason: "investigate stuck job in queue", ts: "4m ago", state: "pending" as const },
    { user: "andreas", initial: "A", target: "auth-api-prod", duration: "30m", reason: "regression on /verify p99", ts: "12m ago", state: "approved" as const },
    { user: "max", initial: "M", target: "edge-gateway-fra1", duration: "1h", reason: "tcpdump for hanging connection", ts: "1h ago", state: "expired" as const },
  ];
  return (
    <aside className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Just-in-time access</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Approval-gated SSH · auto-revoke at TTL</div>
        </div>
        <span className="rounded-full border border-amber/30 bg-amber/[0.05] px-2 py-px font-mono text-[10px] text-amber">1 pending</span>
      </div>
      <div className="divide-y divide-line">
        {requests.map((r, i) => {
          const tone = r.state === "pending" ? "amber" : r.state === "approved" ? "green" : "fg-dim";
          return (
            <div key={i} className={`p-4 ${r.state === "pending" ? "bg-amber/[0.03]" : ""}`}>
              <div className="flex items-start gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[11px] text-fg">{r.initial}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-[12px] font-medium text-fg">{r.user}</span>
                    <span className="font-mono text-[10px] text-fg-dim">→</span>
                    <span className="truncate font-mono text-[11px] text-fg">{r.target}</span>
                    <span className="ml-auto rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[10px] text-fg-muted">{r.duration}</span>
                  </div>
                  <div className="mt-1 truncate text-[11px] text-fg-muted">"{r.reason}"</div>
                  <div className="mt-1 flex items-center justify-between font-mono text-[10px]">
                    <span className="text-fg-dim">{r.ts}</span>
                    <span className={`uppercase tracking-wider text-${tone}`}>{r.state}</span>
                  </div>
                  {r.state === "pending" && (
                    <div className="mt-2 flex gap-1.5">
                      <button className="flex-1 rounded-md border border-green/40 bg-green/[0.05] px-2 py-1.5 text-[11px] font-medium text-green hover:bg-green/15">Approve</button>
                      <button className="flex-1 rounded-md border border-red/30 bg-red/[0.04] px-2 py-1.5 text-[11px] font-medium text-red hover:bg-red/15">Deny</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="border-t border-line bg-surface-2 px-4 py-2.5 font-mono text-[10px] text-fg-muted">
        <div className="flex justify-between"><span>auto-recorded</span><span className="text-green">all sessions</span></div>
        <div className="mt-0.5 flex justify-between"><span>require reason</span><span className="text-green">required</span></div>
        <div className="mt-0.5 flex justify-between"><span>max ttl</span><span className="text-fg">4h</span></div>
      </div>
    </aside>
  );
}

type Past = {
  ts: string;
  user: string;
  initial: string;
  target: string;
  duration: string;
  exit: number;
  cmd: string;
  bytes: string;
  recorded: boolean;
};

const PAST: Past[] = [
  { ts: "12m ago", user: "andreas", initial: "A", target: "auth-api-prod-iad1", duration: "8m 32s", exit: 0, cmd: "psql · 14 queries", bytes: "412 KB", recorded: true },
  { ts: "47m ago", user: "max", initial: "M", target: "edge-gateway-fra1", duration: "2m 04s", exit: 0, cmd: "tcpdump -i eth0 port 443", bytes: "12.4 MB", recorded: true },
  { ts: "1h ago", user: "chronark", initial: "C", target: "billing-worker-iad1", duration: "14m 12s", exit: 0, cmd: "go tool pprof", bytes: "84 KB", recorded: true },
  { ts: "2h ago", user: "flo4604", initial: "F", target: "ingest-worker-iad1", duration: "32s", exit: 1, cmd: "kafka-console-consumer", bytes: "8 KB", recorded: true },
  { ts: "3h ago", user: "andreas", initial: "A", target: "auth-api-prod-fra1", duration: "1m 08s", exit: 0, cmd: "redis-cli", bytes: "2 KB", recorded: true },
  { ts: "5h ago", user: "ops-bot", initial: "O", target: "vault-prod-iad1", duration: "4s", exit: 0, cmd: "vault status", bytes: "412 B", recorded: false },
  { ts: "7h ago", user: "max", initial: "M", target: "edge-gateway-iad1", duration: "12m 47s", exit: 0, cmd: "strace -p $(pgrep envoy)", bytes: "4.2 MB", recorded: true },
  { ts: "12h ago", user: "chronark", initial: "C", target: "auth-api-prod-iad1", duration: "47s", exit: 0, cmd: "ls /var/log", bytes: "1 KB", recorded: true },
  { ts: "yesterday", user: "andreas", initial: "A", target: "billing-worker-iad1", duration: "32m 14s", exit: 130, cmd: "node debug.js (SIGINT)", bytes: "84 KB", recorded: true },
  { ts: "yesterday", user: "ci-bot", initial: "C", target: "test-runner-fra1", duration: "8m", exit: 0, cmd: "pytest -k integration", bytes: "412 KB", recorded: false },
  { ts: "2d ago", user: "flo4604", initial: "F", target: "ingest-worker-iad1", duration: "4m 22s", exit: 0, cmd: "kafka-topics --describe", bytes: "8 KB", recorded: true },
  { ts: "2d ago", user: "max", initial: "M", target: "edge-gateway-fra1", duration: "12s", exit: 1, cmd: "permission denied", bytes: "0", recorded: false },
];

function RecentSessions() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Recent sessions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 12 of 412 · all auto-recorded sessions playable</div>
        </div>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">view all →</a>
      </div>
      <div className="grid grid-cols-[100px_140px_220px_90px_60px_1fr_80px_90px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>when</span>
        <span>user</span>
        <span>target</span>
        <span className="text-right">duration</span>
        <span className="text-right">exit</span>
        <span>command</span>
        <span className="text-right">bytes</span>
        <span className="text-right">recording</span>
      </div>
      {PAST.map((p, i) => (
        <div key={i} className="grid grid-cols-[100px_140px_220px_90px_60px_1fr_80px_90px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2">
          <span className="mono-num font-mono text-[10px] text-fg-dim">{p.ts}</span>
          <span className="flex min-w-0 items-center gap-1.5">
            <span className="grid size-4 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[9px] text-fg">{p.initial}</span>
            <span className="truncate font-mono text-[10px] text-fg-muted">{p.user}</span>
          </span>
          <span className="truncate font-mono text-[10px] text-fg">{p.target}</span>
          <span className="mono-num text-right font-mono text-[10px] text-fg-muted">{p.duration}</span>
          <span className={`mono-num text-right font-mono text-[10px] ${p.exit === 0 ? "text-fg-muted" : "text-red"}`}>{p.exit}</span>
          <span className="truncate font-mono text-[10px] text-fg-muted">$ {p.cmd}</span>
          <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{p.bytes}</span>
          <span className="text-right">
            {p.recorded ? (
              <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">▶ replay</button>
            ) : (
              <span className="font-mono text-[10px] text-fg-dim">—</span>
            )}
          </span>
        </div>
      ))}
    </section>
  );
}

function AllowedTargets() {
  const services = [
    { name: "auth-api", ssh: true, regions: 3, role: "admins" },
    { name: "billing-worker", ssh: true, regions: 2, role: "admins" },
    { name: "mail-service", ssh: true, regions: 1, role: "admins" },
    { name: "ingest-worker", ssh: true, regions: 2, role: "admins, sre" },
    { name: "edge-gateway", ssh: true, regions: 5, role: "admins, sre" },
    { name: "vault-prod", ssh: false, regions: 3, role: "—" },
    { name: "kv-store", ssh: false, regions: 3, role: "—" },
    { name: "test-runner", ssh: true, regions: 1, role: "everyone" },
  ];
  const roles = [
    { role: "owner", count: 1, can: true },
    { role: "admin", count: 2, can: true },
    { role: "sre", count: 3, can: true, note: "scoped" },
    { role: "developer", count: 8, can: false, note: "via JIT only" },
    { role: "viewer", count: 4, can: false },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Allowed targets</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Which services accept SSH and who may connect</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">edit</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">services</div>
          <div className="space-y-1.5">
            {services.map((s) => (
              <div key={s.name} className="flex items-center justify-between gap-2 rounded border border-line bg-surface-2 px-2.5 py-1.5">
                <span className="flex items-center gap-1.5">
                  <span className={`size-1.5 rounded-full ${s.ssh ? "bg-green" : "bg-fg-dim"}`} />
                  <span className="font-mono text-[11px] text-fg">{s.name}</span>
                </span>
                <span className="flex items-center gap-2 font-mono text-[10px]">
                  <span className="text-fg-dim mono-num">{s.regions} reg</span>
                  <span className="text-fg-muted">{s.role}</span>
                  <button className={`relative inline-flex h-3.5 w-6 items-center rounded-full transition-colors ${s.ssh ? "bg-fg" : "bg-line-strong"}`}>
                    <span className={`inline-block size-2.5 rounded-full bg-canvas transition-transform ${s.ssh ? "translate-x-3" : "translate-x-0.5"}`} />
                  </button>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="p-5">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">roles · who can SSH</div>
          <div className="space-y-1.5">
            {roles.map((r) => (
              <div key={r.role} className="flex items-center justify-between gap-2 rounded border border-line bg-surface-2 px-2.5 py-1.5 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className={`size-1.5 rounded-full ${r.can ? "bg-green" : "bg-fg-dim"}`} />
                  <span className="font-mono text-fg">{r.role}</span>
                  <span className="rounded border border-line-strong bg-surface px-1 py-px font-mono text-[9px] text-fg-dim">{r.count}</span>
                </span>
                <span className={`font-mono text-[10px] uppercase tracking-wider ${r.can ? "text-green" : "text-fg-dim"}`}>
                  {r.can ? "allow" : "deny"}
                  {r.note && <span className="ml-1 font-normal lowercase text-fg-muted"> · {r.note}</span>}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[10px] text-fg-muted">
            <div className="flex items-center justify-between">
              <span>step-up MFA at session start</span>
              <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px text-green">required</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span>session recording</span>
              <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px text-green">always</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span>idle timeout</span>
              <span className="text-fg">15 min</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Integrations() {
  const items = [
    { name: "Tailscale", state: "connected", detail: "tailnet chronark.ts.net · 14 nodes online", color: "var(--color-green)", initial: "TS" },
    { name: "Teleport", state: "connected", detail: "auth-server v15.4 · cert-authority synced", color: "var(--color-green)", initial: "TP" },
    { name: "GitHub SSH key sync", state: "enabled", detail: "8 collaborators · re-synced 12m ago", color: "var(--color-green)", initial: "GH" },
    { name: "1Password SSH agent", state: "available", detail: "not connected · 3 user keys offered", color: "var(--color-fg-muted)", initial: "1P" },
    { name: "AWS SSM session manager", state: "fallback", detail: "used when bastion unreachable", color: "var(--color-fg-muted)", initial: "SM" },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Integrations</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">External SSH providers and key sources</div>
        </div>
      </div>
      <div className="divide-y divide-line">
        {items.map((i) => (
          <div key={i.name} className="grid grid-cols-[40px_1fr_120px_60px] items-center gap-3 px-5 py-3">
            <span className="grid size-8 place-items-center rounded-md bg-line-strong font-mono text-[11px] font-semibold text-fg">{i.initial}</span>
            <div className="min-w-0">
              <div className="text-[12px] font-medium text-fg">{i.name}</div>
              <div className="mt-0.5 truncate text-[11px] text-fg-muted">{i.detail}</div>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: i.color }}>
              <span className="mr-1 inline-block size-1.5 rounded-full align-middle" style={{ background: i.color }} />
              {i.state}
            </span>
            <button className="text-right font-mono text-[10px] text-fg-muted hover:text-fg">manage</button>
          </div>
        ))}
      </div>
    </section>
  );
}
