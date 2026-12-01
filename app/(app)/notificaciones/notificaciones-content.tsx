import { NotificacionesView } from "@/features/notificaciones/components/notificaciones-view";
import { listNotificaciones } from "@/features/notificaciones/services/notificaciones.service";
import type { ContactoFiltro } from "@/features/notificaciones/types/notificaciones.types";
import { resolvePageSize } from "@/features/shared/constants/pagination";

const CONTACTO_VALUES: ContactoFiltro[] = [
  "TODOS",
  "CORREO",
  "CELULAR",
  "AMBOS",
];

type NotificacionesContentProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    contacto?: string;
  }>;
};

function resolveContacto(raw?: string): ContactoFiltro {
  if (raw && CONTACTO_VALUES.includes(raw as ContactoFiltro)) {
    return raw as ContactoFiltro;
  }
  return "TODOS";
}

export async function NotificacionesContent({
  searchParams,
}: NotificacionesContentProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page ?? "1") || 1);
  const limit = resolvePageSize(params.limit, 10);
  const contacto = resolveContacto(params.contacto);

  const result = await listNotificaciones({ page, limit, contacto });

  return <NotificacionesView result={result} contacto={contacto} />;
}
