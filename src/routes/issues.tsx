import { createFileRoute } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/issues")({
  component: IssuesPage,
});

function IssuesPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="issues" />
      <div className="rounded-xl border border-line bg-surface p-10 text-center text-fg-muted">
        <div className="font-mono text-xs uppercase tracking-wider text-fg-dim">to-port</div>
        <div className="mt-2 text-base">Issues list · 192 open</div>
      </div>
    </>
  );
}
