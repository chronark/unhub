import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AppNav, type NavId } from "~/components/AppNav";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function AppLayout() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const active = resolveActive(path);
  return (
    <>
      <AppNav active={active} />
      <main className="relative z-10 mx-auto max-w-[1320px] px-7 pt-6 pb-24">
        <Outlet />
      </main>
    </>
  );
}

function resolveActive(path: string): NavId {
  if (path === "/app" || path === "/app/") return "overview";
  if (path.startsWith("/app/inbox")) return "inbox";

  if (
    path.startsWith("/app/api") ||
    path.startsWith("/app/key") ||
    path.startsWith("/app/identity") ||
    path.startsWith("/app/endpoint") ||
    path.startsWith("/app/playground")
  ) {
    return "apis";
  }

  if (path.startsWith("/app/gateway") || path.startsWith("/app/replay")) return "gateway";

  if (
    path.startsWith("/app/deploy") ||
    path.startsWith("/app/build") ||
    path.startsWith("/app/pipeline") ||
    path.startsWith("/app/environment") ||
    path.startsWith("/app/previews") ||
    path.startsWith("/app/rollouts") ||
    path.startsWith("/app/artifacts") ||
    path.startsWith("/app/registry") ||
    path.startsWith("/app/functions") ||
    path.startsWith("/app/workers") ||
    path.startsWith("/app/cron") ||
    path.startsWith("/app/queues") ||
    path.startsWith("/app/workflows")
  ) {
    return "deploys";
  }

  if (
    path.startsWith("/app/database") ||
    path.startsWith("/app/kv") ||
    path.startsWith("/app/edge-config") ||
    path.startsWith("/app/vectors") ||
    path.startsWith("/app/datasets") ||
    path.startsWith("/app/sql")
  ) {
    return "storage";
  }

  if (
    path.startsWith("/app/logs") ||
    path.startsWith("/app/metrics") ||
    path.startsWith("/app/dashboard") ||
    path.startsWith("/app/notebooks") ||
    path.startsWith("/app/traces") ||
    path.startsWith("/app/profiler") ||
    path.startsWith("/app/errors") ||
    path.startsWith("/app/drains") ||
    path.startsWith("/app/slos") ||
    path.startsWith("/app/synthetics") ||
    path.startsWith("/app/topology") ||
    path.startsWith("/app/timeline")
  ) {
    return "observability";
  }

  if (
    path.startsWith("/app/alerts") ||
    path.startsWith("/app/alert-rules") ||
    path.startsWith("/app/alert") ||
    path.startsWith("/app/incident") ||
    path.startsWith("/app/oncall") ||
    path.startsWith("/app/runbooks") ||
    path.startsWith("/app/postmortem") ||
    path.startsWith("/app/statuspages") ||
    path.startsWith("/app/chaos")
  ) {
    return "alerts";
  }

  if (path.startsWith("/app/webhook")) return "webhooks";

  if (
    path.startsWith("/app/ai") ||
    path.startsWith("/app/agents") ||
    path.startsWith("/app/prompts") ||
    path.startsWith("/app/assistant") ||
    path.startsWith("/app/advisor")
  ) {
    return "ai";
  }

  if (
    path.startsWith("/app/network") ||
    path.startsWith("/app/dns") ||
    path.startsWith("/app/cdn") ||
    path.startsWith("/app/secrets") ||
    path.startsWith("/app/ssh") ||
    path.startsWith("/app/flags") ||
    path.startsWith("/app/experiments")
  ) {
    return "network";
  }

  if (
    path.startsWith("/app/audit") ||
    path.startsWith("/app/compliance") ||
    path.startsWith("/app/sessions") ||
    path.startsWith("/app/threats")
  ) {
    return "audit";
  }

  if (
    path.startsWith("/app/customer") ||
    path.startsWith("/app/tickets") ||
    path.startsWith("/app/cost") ||
    path.startsWith("/app/capacity")
  ) {
    return "customers";
  }

  if (path.startsWith("/app/settings")) return "settings";

  return "more";
}
