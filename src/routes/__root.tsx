import { Outlet, createRootRoute, useRouterState } from "@tanstack/react-router";
import { Nav } from "~/components/Nav";
import { Footer } from "~/components/Footer";
import { CommandMenu } from "~/components/CommandMenu";

export const Route = createRootRoute({ component: RootComp });

function RootComp() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  // Routes that own their full-page shell (no marketing nav/footer wrapper).
  // Includes the internal app, the status page, and the public trust + customer
  // portal surfaces — each renders its own minimal public header.
  const ownsShell =
    path.startsWith("/app") ||
    path.startsWith("/v2") ||
    path === "/status" ||
    path.startsWith("/status/") ||
    path === "/trust" ||
    path.startsWith("/trust/") ||
    path === "/customer" ||
    path.startsWith("/customer/");

  const inWorkspace = path.startsWith("/app") || path.startsWith("/v2");

  if (ownsShell) {
    return (
      <>
        <Outlet />
        {inWorkspace && <CommandMenu />}
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="relative z-10 mx-auto max-w-[1320px] px-7 pt-6 pb-24">
        <Outlet />
        <Footer />
      </main>
    </>
  );
}
