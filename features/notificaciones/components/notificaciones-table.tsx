"use client";

import { useMemo, useState } from "react";
import { NotificacionesEnvioPanel } from "@/features/notificaciones/components/notificaciones-envio-panel";
import type { NotificacionItem } from "@/features/notificaciones/types/notificaciones.types";
import { formatDateTime } from "@/features/pacientes/utils/format";

type NotificacionesTableProps = {
  items: NotificacionItem[];
};

export function NotificacionesTable({ items }: NotificacionesTableProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const allSelected = useMemo(
    () => items.length > 0 && selectedIds.length === items.length,
    [items.length, selectedIds.length],
  );

  function toggleAll() {
    setSelectedIds(allSelected ? [] : items.map((item) => item.id));
  }

  function toggleOne(id: string) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  if (items.length === 0) {
    return (
      <div className="empty-state">
        No hay pacientes con cita en los próximos 2 días y contacto registrado.
      </div>
    );
  }

  return (
    <>
      <NotificacionesEnvioPanel
        selectedIds={selectedIds}
        items={items}
        onClearSelection={() => setSelectedIds([])}
      />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th className="col-check">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleAll}
                  aria-label="Seleccionar todos"
                />
              </th>
              <th>Paciente</th>
              <th>Cita</th>
              <th>Establecimiento</th>
              <th>Contacto</th>
              <th>Canales</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const checked = selectedIds.includes(item.id);
              return (
                <tr key={item.id}>
                  <td className="col-check">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleOne(item.id)}
                      aria-label={`Seleccionar ${item.nombreCompleto}`}
                    />
                  </td>
                  <td>
                    <div>{item.nombreCompleto}</div>
                    <small>{item.numeroDocumento}</small>
                  </td>
                  <td>{formatDateTime(item.proximoControl)}</td>
                  <td>{item.establecimiento?.nombre ?? "—"}</td>
                  <td>
                    <div>{item.email ?? "—"}</div>
                    <small>{item.telefono ?? "Sin celular"}</small>
                  </td>
                  <td>
                    <div className="canal-badges">
                      {item.canales.correo ? (
                        <span className="badge badge-proximo">Correo</span>
                      ) : null}
                      {item.canales.sms ? (
                        <span className="badge badge-atrasado">SMS</span>
                      ) : null}
                    </div>
                  </td>
                  <td>
                    <a
                      href={item.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="table-link"
                    >
                      Mapa
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
