"use client";

import { useState } from "react";
import type { AlertaItem } from "@/features/alertas/types/alertas.types";
import { PacienteFichaModal } from "@/features/pacientes/components/paciente-ficha-modal";
import { formatDate } from "@/features/pacientes/utils/format";

type AlertasTableProps = {
  alertas: AlertaItem[];
};

export function AlertasTable({ alertas }: AlertasTableProps) {
  const [fichaId, setFichaId] = useState<string | null>(null);

  if (alertas.length === 0) {
    return (
      <div className="empty-state">
        No hay alertas para el filtro seleccionado.
      </div>
    );
  }

  return (
    <>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Prioridad</th>
              <th>Paciente</th>
              <th>Motivo</th>
              <th>Próximo control</th>
              <th>Contacto</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {alertas.map((alerta) => (
              <tr key={`${alerta.id}-${alerta.tipoAlerta}`}>
                <td>
                  <span
                    className={`badge badge-${alerta.tipoAlerta.toLowerCase()}`}
                  >
                    {alerta.tipoAlerta}
                  </span>
                </td>
                <td>
                  <div>{alerta.nombreCompleto}</div>
                  <small>{alerta.numeroDocumento}</small>
                </td>
                <td>{alerta.motivo}</td>
                <td>{formatDate(alerta.proximoControl)}</td>
                <td>{alerta.email ?? alerta.telefono ?? "—"}</td>
                <td>
                  <button
                    type="button"
                    className="table-link"
                    onClick={() => setFichaId(alerta.id)}
                  >
                    Ver ficha
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PacienteFichaModal
        pacienteId={fichaId}
        onClose={() => setFichaId(null)}
      />
    </>
  );
}
