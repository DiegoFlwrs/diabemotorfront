import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AppShell } from "@/features/layout/components/app-shell";
import { ModuleLoading } from "@/features/layout/components/module-loading";
import { getSessionUser, isAuthenticated } from "@/lib/auth/session";

function AppShellFallback() {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <p>Red de Salud de Trujillo</p>
          <strong>DiabeMonitor</strong>
        </div>
      </aside>
      <div className="admin-content">
        <header className="admin-topbar">
          <div className="admin-topbar-spacer" aria-hidden="true" />
        </header>
        <main className="admin-main">
          <ModuleLoading variant="generic" />
        </main>
      </div>
    </div>
  );
}

async function AuthenticatedAppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const authenticated = await isAuthenticated();
  if (!authenticated) redirect("/");

  const user = await getSessionUser();
  if (!user) redirect("/");

  return <AppShell user={user}>{children}</AppShell>;
}

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<AppShellFallback />}>
      <AuthenticatedAppShell>{children}</AuthenticatedAppShell>
    </Suspense>
  );
}
