import { createFileRoute } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/repo")({
  component: RepoPage,
});

function RepoPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="code" />
      <Stub label="Repo overview · Code tab" />
    </>
  );
}

function Stub({ label }: { label: string }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-10 text-center text-fg-muted">
      <div className="font-mono text-xs uppercase tracking-wider text-fg-dim">to-port</div>
      <div className="mt-2 text-base">{label}</div>
      <div className="mt-1 text-xs">The static page is in git history (commit before this rewrite). Tell me to flesh this one out next.</div>
    </div>
  );
}
