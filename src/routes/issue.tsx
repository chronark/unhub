import { createFileRoute } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/issue")({
  component: IssuePage,
});

function IssuePage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="issues" />
      <div className="rounded-xl border border-line bg-surface p-10 text-center text-fg-muted">
        <div className="font-mono text-xs uppercase tracking-wider text-fg-dim">to-port</div>
        <div className="mt-2 text-base">Issue detail · #6013 Gateway policy returns 0 instead of 401/403</div>
      </div>
    </>
  );
}
