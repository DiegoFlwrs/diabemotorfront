import type { AuthUser } from "@/features/auth/types/auth.types";
import { SidebarNav } from "@/features/layout/components/sidebar-nav";
import { TopbarUserMenu } from "@/features/layout/components/topbar-user-menu";

type AppShellProps = {
  user: AuthUser;
  children: React.ReactNode;
};

export function AppShell({ user, children }: AppShellProps) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <p>Red de Salud de Trujillo</p>
          <strong>DiabeMonitor</strong>
        </div>

        <SidebarNav rol={user.rol} />
      </aside>

      <div className="admin-content">
        <header className="admin-topbar">
          <div className="admin-topbar-spacer" aria-hidden="true" />
          <TopbarUserMenu user={user} />
        </header>
        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}
