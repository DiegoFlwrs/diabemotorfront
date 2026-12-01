"use client";

import { useEffect, useId, useRef, useState } from "react";
import { logoutAction } from "@/features/auth/actions/logout.action";
import type { AuthUser } from "@/features/auth/types/auth.types";
import { IconLogout } from "@/features/layout/components/nav-icons";

type TopbarUserMenuProps = {
  user: AuthUser;
};

function getInitials(user: AuthUser) {
  const source = (user.nombre ?? user.usuario ?? "U").trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function TopbarUserMenu({ user }: TopbarUserMenuProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const displayName = user.nombre ?? user.usuario;
  const initials = getInitials(user);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="topbar-user" ref={rootRef}>
      <button
        type="button"
        className="topbar-user-trigger"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="topbar-user-name">
          {displayName}
          <svg
            className="topbar-user-caret"
            viewBox="0 0 12 12"
            width="10"
            height="10"
            aria-hidden="true"
          >
            <path
              d="M2.5 4.5 6 8l3.5-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="user-avatar user-avatar-sm" aria-hidden="true">
          {initials}
        </span>
      </button>

      {open ? (
        <div className="topbar-user-popover" id={menuId} role="menu">
          <div className="topbar-user-popover-meta">
            <strong>{displayName}</strong>
            <span>{user.rol ?? "Usuario"}</span>
          </div>
          <form action={logoutAction}>
            <button type="submit" role="menuitem">
              <IconLogout />
              Cerrar sesión
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
