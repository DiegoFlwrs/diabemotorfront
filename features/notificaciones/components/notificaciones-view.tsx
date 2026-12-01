import { NotificacionesFilters } from "@/features/notificaciones/components/notificaciones-filters";
import { NotificacionesTable } from "@/features/notificaciones/components/notificaciones-table";
import type {
  ContactoFiltro,
  NotificacionesListResponse,
} from "@/features/notificaciones/types/notificaciones.types";
import { DataPagination } from "@/features/shared/components/data-pagination";

type NotificacionesViewProps = {
  result: NotificacionesListResponse;
  contacto: ContactoFiltro;
};

export function NotificacionesView({
  result,
  contacto,
}: NotificacionesViewProps) {
  return (
    <section className="panel">
      <header className="panel-header">
        <div>
          <h2>Notificaciones</h2>
          <p>
            Pacientes con cita en los próximos {result.meta.ventanaDias} días y
            contacto registrado para envío de correo y/o SMS.
          </p>
        </div>
      </header>

      <NotificacionesFilters contacto={contacto} limit={result.meta.limit} />
      <NotificacionesTable items={result.data} />
      <DataPagination
        page={result.meta.page}
        limit={result.meta.limit}
        total={result.meta.total}
        totalPages={result.meta.totalPages}
        basePath="/notificaciones"
        query={{ contacto }}
      />
    </section>
  );
}
