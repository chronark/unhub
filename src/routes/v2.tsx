import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AppNav, AppSidebar, type NavId } from "~/components/AppNav";

export const Route = createFileRoute("/v2")({
  component: V2Layout,
});

function V2Layout() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const active = resolveActive(path);
  return (
    <>
      <AppNav />
      <div className="flex">
        <AppSidebar active={active} currentPath={path} basePath="/v2" />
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
  if (path === "/v2" || path === "/v2/") return "overview";
  if (path.startsWith("/v2/inbox")) return "inbox";

  if (
    path.startsWith("/v2/api") ||
    path.startsWith("/v2/key") ||
    path.startsWith("/v2/identity") ||
    path.startsWith("/v2/endpoint") ||
    path.startsWith("/v2/playground") ||
    path.startsWith("/v2/sdks") ||
    path.startsWith("/v2/contracts")
  ) {
    return "apis";
  }

  if (
    path.startsWith("/v2/gateway") ||
    path.startsWith("/v2/replay") ||
    path.startsWith("/v2/bots") ||
    path.startsWith("/v2/captcha") ||
    path.startsWith("/v2/waiting-rooms") ||
    path.startsWith("/v2/shadow")
  ) {
    return "gateway";
  }

  if (
    path.startsWith("/v2/deploy") ||
    path.startsWith("/v2/build") ||
    path.startsWith("/v2/pipeline") ||
    path.startsWith("/v2/environment") ||
    path.startsWith("/v2/previews") ||
    path.startsWith("/v2/rollouts") ||
    path.startsWith("/v2/artifacts") ||
    path.startsWith("/v2/registry") ||
    path.startsWith("/v2/functions") ||
    path.startsWith("/v2/workers") ||
    path.startsWith("/v2/cron") ||
    path.startsWith("/v2/queues") ||
    path.startsWith("/v2/workflows") ||
    path.startsWith("/v2/instances") ||
    path.startsWith("/v2/clusters") ||
    path.startsWith("/v2/mesh") ||
    path.startsWith("/v2/sites") ||
    path.startsWith("/v2/iac")
  ) {
    return "deploys";
  }

  if (
    path.startsWith("/v2/database") ||
    path.startsWith("/v2/kv") ||
    path.startsWith("/v2/edge-config") ||
    path.startsWith("/v2/vectors") ||
    path.startsWith("/v2/datasets") ||
    path.startsWith("/v2/sql") ||
    path.startsWith("/v2/buckets") ||
    path.startsWith("/v2/backups") ||
    path.startsWith("/v2/search-index")
  ) {
    return "storage";
  }

  if (
    path.startsWith("/v2/events") ||
    path.startsWith("/v2/streams") ||
    path.startsWith("/v2/realtime") ||
    path.startsWith("/v2/schemas")
  ) {
    return "events";
  }

  if (
    path.startsWith("/v2/email") ||
    path.startsWith("/v2/sms") ||
    path.startsWith("/v2/push")
  ) {
    return "comms";
  }

  if (
    path.startsWith("/v2/images") ||
    path.startsWith("/v2/video") ||
    path.startsWith("/v2/browser")
  ) {
    return "media";
  }

  if (
    path.startsWith("/v2/logs") ||
    path.startsWith("/v2/metrics") ||
    path.startsWith("/v2/dashboard") ||
    path.startsWith("/v2/notebooks") ||
    path.startsWith("/v2/traces") ||
    path.startsWith("/v2/profiler") ||
    path.startsWith("/v2/errors") ||
    path.startsWith("/v2/drains") ||
    path.startsWith("/v2/slos") ||
    path.startsWith("/v2/synthetics") ||
    path.startsWith("/v2/topology") ||
    path.startsWith("/v2/timeline") ||
    path.startsWith("/v2/pulse") ||
    path.startsWith("/v2/web-vitals") ||
    path.startsWith("/v2/explorer") ||
    path.startsWith("/v2/tags")
  ) {
    return "observability";
  }

  if (
    path.startsWith("/v2/alerts") ||
    path.startsWith("/v2/alert-rules") ||
    path.startsWith("/v2/alert") ||
    path.startsWith("/v2/incident") ||
    path.startsWith("/v2/oncall") ||
    path.startsWith("/v2/runbooks") ||
    path.startsWith("/v2/postmortem") ||
    path.startsWith("/v2/statuspages") ||
    path.startsWith("/v2/chaos") ||
    path.startsWith("/v2/maintenance")
  ) {
    return "alerts";
  }

  if (path.startsWith("/v2/webhook")) return "webhooks";

  if (
    path.startsWith("/v2/ai") ||
    path.startsWith("/v2/agents") ||
    path.startsWith("/v2/prompts") ||
    path.startsWith("/v2/assistant") ||
    path.startsWith("/v2/advisor")
  ) {
    return "ai";
  }

  if (
    path.startsWith("/v2/network") ||
    path.startsWith("/v2/dns") ||
    path.startsWith("/v2/cdn") ||
    path.startsWith("/v2/secrets") ||
    path.startsWith("/v2/ssh") ||
    path.startsWith("/v2/flags") ||
    path.startsWith("/v2/experiments") ||
    path.startsWith("/v2/load-balancers") ||
    path.startsWith("/v2/healthchecks") ||
    path.startsWith("/v2/tunnels") ||
    path.startsWith("/v2/access") ||
    path.startsWith("/v2/regions") ||
    path.startsWith("/v2/kms")
  ) {
    return "network";
  }

  if (
    path.startsWith("/v2/audit") ||
    path.startsWith("/v2/compliance") ||
    path.startsWith("/v2/sessions") ||
    path.startsWith("/v2/threats")
  ) {
    return "audit";
  }

  if (
    path.startsWith("/v2/customer") ||
    path.startsWith("/v2/tickets") ||
    path.startsWith("/v2/cost") ||
    path.startsWith("/v2/capacity") ||
    path.startsWith("/v2/monetize") ||
    path.startsWith("/v2/calculator") ||
    path.startsWith("/v2/carbon")
  ) {
    return "customers";
  }

  if (path.startsWith("/v2/settings") || path.startsWith("/v2/quotas-org")) return "settings";

  return "more";
}
