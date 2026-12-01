import { EstablecimientoMap } from "@/features/pacientes/components/establecimiento-map";
import type { PacienteDetalle } from "@/features/pacientes/types/pacientes.types";
import {
  formatDate,
  nombreCompleto,
} from "@/features/pacientes/utils/format";

type PacienteFichaBodyProps = {
  paciente: PacienteDetalle;
};

export function PacienteFichaBody({ paciente }: PacienteFichaBodyProps) {
  return (
    <div className="ficha-body">
      <header className="ficha-body-header">
        <h2>{nombreCompleto(paciente)}</h2>
        <p>
          {paciente.numeroDocumento}
          {paciente.historiaClinica ? ` · HC ${paciente.historiaClinica}` : ""}
        </p>
      </header>

      <div className="ficha-top-grid">
        <article>
          <h3>Datos generales</h3>
          <ul className="detail-list">
            <li>
              <span>Sexo</span>
              <strong>{paciente.sexo ?? "—"}</strong>
            </li>
            <li>
              <span>Nacimiento</span>
              <strong>{formatDate(paciente.fechaNacimiento)}</strong>
            </li>
            <li>
              <span>Seguro</span>
              <strong>{paciente.seguro ?? "—"}</strong>
            </li>
            <li>
              <span>Establecimiento</span>
              <strong>{paciente.establecimiento?.nombre ?? "—"}</strong>
            </li>
            <li>
              <span>Próximo control</span>
              <strong>{formatDate(paciente.proximoControl)}</strong>
            </li>
            <li>
              <span>Contacto</span>
              <strong>
                {paciente.email ?? paciente.telefono ?? "Sin correo/teléfono"}
              </strong>
            </li>
          </ul>
        </article>

        {paciente.establecimiento ? (
          <EstablecimientoMap establecimiento={paciente.establecimiento} />
        ) : (
          <article className="establecimiento-map-card">
            <h3>Ubicación del establecimiento</h3>
            <div className="establecimiento-map-state">
              Este paciente no tiene establecimiento asignado.
            </div>
          </article>
        )}
      </div>

      <div className="ficha-grid">
        <article>
          <h3>Seguimiento DM2</h3>
          {paciente.seguimientos.length === 0 ? (
            <p className="muted">Aún no hay controles registrados.</p>
          ) : (
            <div className="table-wrap">
              <table className="data-table compact">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>HbA1c</th>
                    <th>Glucosa</th>
                    <th>Meta</th>
                  </tr>
                </thead>
                <tbody>
                  {paciente.seguimientos.map((item) => (
                    <tr key={item.id}>
                      <td>{formatDate(item.fechaControl)}</td>
                      <td>{item.hba1c ?? "—"}</td>
                      <td>{item.glucosaAyunas ?? "—"}</td>
                      <td>
                        {item.enMeta == null
                          ? "—"
                          : item.enMeta
                            ? "Sí"
                            : "No"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </article>

        <article className="ficha-block">
          <h3>Atenciones recientes</h3>
          {paciente.atenciones.length === 0 ? (
            <p className="muted">Sin atenciones registradas.</p>
          ) : (
            <div className="table-wrap">
              <table className="data-table compact">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Servicio</th>
                    <th>Diagnóstico</th>
                    <th>Profesional</th>
                  </tr>
                </thead>
                <tbody>
                  {paciente.atenciones.map((item) => (
                    <tr key={item.id}>
                      <td>{formatDate(item.fechaAtencion)}</td>
                      <td>
                        {item.servicioEspecialidad ?? item.tipoAtencion ?? "—"}
                      </td>
                      <td>
                        {[item.diagnosticoCodigo, item.diagnosticoDescripcion]
                          .filter(Boolean)
                          .join(" — ") || "—"}
                      </td>
                      <td>{item.profesional ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
