import { createFileRoute } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/deployment")({
  component: DeploymentPage,
});

function DeploymentPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="deployments" />
      <div className="rounded-xl border border-line bg-surface p-10 text-center text-fg-muted">
        <div className="font-mono text-xs uppercase tracking-wider text-fg-dim">to-port</div>
        <div className="mt-2 text-base">Deployment detail · v2.0.132 production · build logs · region grid · request tail</div>
      </div>
    </>
  );
}
