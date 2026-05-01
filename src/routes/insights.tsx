import { createFileRoute } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/insights")({
  component: InsightsPage,
});

function InsightsPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="insights" />
      <div className="rounded-xl border border-line bg-surface p-10 text-center text-fg-muted">
        <div className="font-mono text-xs uppercase tracking-wider text-fg-dim">to-port</div>
        <div className="mt-2 text-base">Insights · KPI strip · DORA metrics · traffic · latency · errors · regions · gateway · consumers</div>
      </div>
    </>
  );
}
