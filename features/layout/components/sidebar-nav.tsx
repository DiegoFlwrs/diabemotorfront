"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconAdmin,
  IconDashboard,
  IconNotifications,
  IconPatients,
  IconReports,
} from "@/features/layout/components/nav-icons";

type SidebarNavProps = {
  rol?: string;
};

const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Dashboard",
    Icon: IconDashboard,
    match: (path: string) => path.startsWith("/dashboard"),
  },
  {
    href: "/pacientes",
    label: "Pacientes",
    Icon: IconPatients,
    match: (path: string) => path.startsWith("/pacientes"),
  },
  {
    href: "/notificaciones",
    label: "Notificaciones",
    Icon: IconNotifications,
    match: (path: string) => path.startsWith("/notificaciones"),
  },
  {
    href: "/reportes",
    label: "Reportes",
    Icon: IconReports,
    match: (path: string) => path.startsWith("/reportes"),
  },
  {
    href: "/administrativo",
    label: "Administrativo",
    Icon: IconAdmin,
    match: (path: string) => path.startsWith("/administrativo"),
    roles: ["ADMIN"] as const,
  },
];

export function SidebarNav({ rol }: SidebarNavProps) {
  const pathname = usePathname();

  const items = NAV_ITEMS.filter((item) => {
    if (!("roles" in item) || !item.roles) {
      return true;
    }

    return Boolean(rol && item.roles.includes(rol as "ADMIN"));
  });

  return (
    <nav className="admin-nav" aria-label="Módulos">
      {items.map(({ href, label, Icon, match }) => {
        const active = match(pathname);
        return (
          <Link
            key={href}
            href={href}
            className={active ? "active" : undefined}
            aria-current={active ? "page" : undefined}
          >
            <Icon />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
