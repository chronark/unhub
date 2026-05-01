import { createFileRoute } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/deployments")({
  component: DeploymentsPage,
});

function DeploymentsPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="deployments" />
      <div className="rounded-xl border border-line bg-surface p-10 text-center text-fg-muted">
        <div className="font-mono text-xs uppercase tracking-wider text-fg-dim">to-port</div>
        <div className="mt-2 text-base">Deployments list · 342 deploys · live production strip · heatmap · table</div>
      </div>
    </>
  );
}
