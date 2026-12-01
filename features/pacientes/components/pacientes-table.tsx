"use client";

import { useState } from "react";
import { PacienteFichaModal } from "@/features/pacientes/components/paciente-ficha-modal";
import type { PacienteListItem } from "@/features/pacientes/types/pacientes.types";
import {
  formatDate,
  nombreCompleto,
} from "@/features/pacientes/utils/format";

type PacientesTableProps = {
  pacientes: PacienteListItem[];
};

export function PacientesTable({ pacientes }: PacientesTableProps) {
  const [fichaId, setFichaId] = useState<string | null>(null);

  if (pacientes.length === 0) {
    return (
      <div className="empty-state">
        No se encontraron pacientes con los criterios actuales.
      </div>
    );
  }

  return (
    <>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Documento</th>
              <th>Paciente</th>
              <th>HC</th>
              <th>Establecimiento</th>
              <th>Próximo control</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {pacientes.map((paciente) => (
              <tr key={paciente.id}>
                <td>{paciente.numeroDocumento}</td>
                <td>{nombreCompleto(paciente)}</td>
                <td>{paciente.historiaClinica ?? "—"}</td>
                <td>{paciente.establecimiento?.nombre ?? "—"}</td>
                <td>{formatDate(paciente.proximoControl)}</td>
                <td>
                  <button
                    type="button"
                    className="table-link"
                    onClick={() => setFichaId(paciente.id)}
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
