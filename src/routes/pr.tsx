import { createFileRoute } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/pr")({
  component: PrPage,
});

function PrPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="prs" />
      <div className="rounded-xl border border-line bg-surface p-10 text-center text-fg-muted">
        <div className="font-mono text-xs uppercase tracking-wider text-fg-dim">to-port</div>
        <div className="mt-2 text-base">Pull request detail · #5804 feat: policy ai</div>
      </div>
    </>
  );
}
