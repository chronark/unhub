import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AppNav, AppSidebar, type NavId } from "~/components/AppNav";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function AppLayout() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const active = resolveActive(path);
  return (
    <>
      <AppNav />
      <div className="flex">
        <AppSidebar active={active} currentPath={path} />
        <main className="relative z-10 min-w-0 flex-1 px-7 pt-6 pb-24">
          <div className="mx-auto max-w-[1240px]">
            <Outlet />
          </div>
        </main>
      </div>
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
    path.startsWith("/app/playground") ||
    path.startsWith("/app/sdks") ||
    path.startsWith("/app/contracts")
  ) {
    return "apis";
  }

  if (
    path.startsWith("/app/gateway") ||
    path.startsWith("/app/replay") ||
    path.startsWith("/app/bots") ||
    path.startsWith("/app/captcha") ||
    path.startsWith("/app/waiting-rooms") ||
    path.startsWith("/app/shadow")
  ) {
    return "gateway";
  }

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
    path.startsWith("/app/workflows") ||
    path.startsWith("/app/instances") ||
    path.startsWith("/app/clusters") ||
    path.startsWith("/app/mesh") ||
    path.startsWith("/app/sites") ||
    path.startsWith("/app/iac")
  ) {
    return "deploys";
  }

  if (
    path.startsWith("/app/database") ||
    path.startsWith("/app/kv") ||
    path.startsWith("/app/edge-config") ||
    path.startsWith("/app/vectors") ||
    path.startsWith("/app/datasets") ||
    path.startsWith("/app/sql") ||
    path.startsWith("/app/buckets") ||
    path.startsWith("/app/backups") ||
    path.startsWith("/app/search-index")
  ) {
    return "storage";
  }

  if (
    path.startsWith("/app/events") ||
    path.startsWith("/app/streams") ||
    path.startsWith("/app/realtime") ||
    path.startsWith("/app/schemas")
  ) {
    return "events";
  }

  if (
    path.startsWith("/app/email") ||
    path.startsWith("/app/sms") ||
    path.startsWith("/app/push")
  ) {
    return "comms";
  }

  if (
    path.startsWith("/app/images") ||
    path.startsWith("/app/video") ||
    path.startsWith("/app/browser")
  ) {
    return "media";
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
    path.startsWith("/app/timeline") ||
    path.startsWith("/app/pulse") ||
    path.startsWith("/app/web-vitals") ||
    path.startsWith("/app/explorer") ||
    path.startsWith("/app/tags")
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
    path.startsWith("/app/chaos") ||
    path.startsWith("/app/maintenance")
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
    path.startsWith("/app/experiments") ||
    path.startsWith("/app/load-balancers") ||
    path.startsWith("/app/healthchecks") ||
    path.startsWith("/app/tunnels") ||
    path.startsWith("/app/access") ||
    path.startsWith("/app/regions") ||
    path.startsWith("/app/kms")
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
    path.startsWith("/app/capacity") ||
    path.startsWith("/app/monetize") ||
    path.startsWith("/app/calculator") ||
    path.startsWith("/app/carbon")
  ) {
    return "customers";
  }

  if (path.startsWith("/app/settings") || path.startsWith("/app/quotas-org")) return "settings";

  return "more";
}
