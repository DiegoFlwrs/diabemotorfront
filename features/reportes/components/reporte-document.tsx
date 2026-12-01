"use client";

import { ReportesBarsChart } from "@/features/reportes/components/reportes-bars-chart";
import { ReportesLineChart } from "@/features/reportes/components/reportes-line-chart";
import type { ReporteEpidemiologico } from "@/features/reportes/types/reportes.types";

type ReporteDocumentProps = {
  reporte: ReporteEpidemiologico;
};

function formatPct(value: number | null): string {
  if (value == null) return "N/D";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value}%`;
}

export function ReporteDocument({ reporte }: ReporteDocumentProps) {
  const { meta, indicadores, tendencias, criticosYRiesgo } = reporte;
  const generado = new Date(meta.generadoEn).toLocaleString("es-PE");

  return (
    <article className="reporte-doc" id="reporte-epidemiologico">
      <header className="reporte-doc-header">
        <p className="reporte-eyebrow">DiabeMonitor · Red de Salud de Trujillo</p>
        <h2>{meta.titulo}</h2>
        <div className="reporte-meta-row">
          <span>Generado: {generado}</span>
          <span>Periodo: {meta.filtrosAplicados.periodo}</span>
          <span>Sexo: {meta.filtrosAplicados.sexo}</span>
          <span>Edad: {meta.filtrosAplicados.grupoEtario}</span>
          {meta.filtrosAplicados.distrito ? (
            <span>Distrito: {meta.filtrosAplicados.distrito}</span>
          ) : null}
        </div>
      </header>

      {meta.advertencias.length > 0 ? (
        <div className="form-alert form-alert-error reporte-warnings">
          {meta.advertencias.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      ) : null}

      <section className="reporte-section">
        <h3>A. Resumen ejecutivo</h3>
        {reporte.resumenEjecutivo.paragrafos.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <ul className="reporte-list">
          {reporte.resumenEjecutivo.hallazgos.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="reporte-section">
        <h3>B. Indicadores epidemiológicos</h3>
        <div className="stats-grid">
          <article className="stat-card">
            <span>Total pacientes</span>
            <strong>{indicadores.totalPacientes.toLocaleString("es-PE")}</strong>
          </article>
          <article className="stat-card info">
            <span>Casos nuevos (1.ª atención)</span>
            <strong>{indicadores.casosNuevos.toLocaleString("es-PE")}</strong>
            <small>{formatPct(indicadores.variacionCasosNuevosPct)} vs periodo ant.</small>
          </article>
          <article className="stat-card warning">
            <span>Críticos / alto riesgo clínico</span>
            <strong>{indicadores.criticos.toLocaleString("es-PE")}</strong>
            <small>{formatPct(indicadores.variacionCriticosPct)} vs periodo ant.</small>
          </article>
          <article className="stat-card warning">
            <span>Controles atrasados</span>
            <strong>{indicadores.atrasados.toLocaleString("es-PE")}</strong>
          </article>
          <article className="stat-card info">
            <span>Citas pendientes</span>
            <strong>{indicadores.citasPendientes.toLocaleString("es-PE")}</strong>
          </article>
          <article className="stat-card">
            <span>Seguimiento actualizado</span>
            <strong>
              {indicadores.porcentajeSeguimientoActualizado == null
                ? "N/D"
                : `${indicadores.porcentajeSeguimientoActualizado}%`}
            </strong>
            <small>
              {indicadores.seguimientoActualizado.toLocaleString("es-PE")} pacientes
            </small>
          </article>
        </div>
      </section>

      <section className="reporte-section">
        <h3>C. Análisis de tendencias</h3>
        <div className="dashboard-charts">
          <ReportesLineChart data={tendencias.mensual} />
          <ReportesBarsChart
            title="Distribución por sexo"
            data={tendencias.porSexo}
          />
          <ReportesBarsChart
            title="Distribución por grupo etario"
            data={tendencias.porEdad}
          />
          <ReportesBarsChart
            title="Distribución geográfica"
            subtitle="Principales distritos del universo filtrado"
            data={tendencias.porDistrito}
          />
          <ReportesBarsChart
            title="Nivel de riesgo operativo"
            data={tendencias.porRiesgo}
          />
        </div>
      </section>

      <section className="reporte-section">
        <h3>D. Casos críticos y factores de riesgo</h3>
        <p>
          Pacientes en riesgo operativo (crítico + atrasado):{" "}
          <strong>
            {criticosYRiesgo.totalAltoRiesgo.toLocaleString("es-PE")}
          </strong>
          . Variación de críticos:{" "}
          <strong>{formatPct(criticosYRiesgo.variacionCriticosPct)}</strong>.
        </p>
        {criticosYRiesgo.grupoEtarioMayorCarga ? (
          <p>
            Mayor carga etaria:{" "}
            <strong>{criticosYRiesgo.grupoEtarioMayorCarga.clave}</strong> (
            {criticosYRiesgo.grupoEtarioMayorCarga.total.toLocaleString("es-PE")}
            ).
          </p>
        ) : null}
        {criticosYRiesgo.distritoMayorCarga ? (
          <p>
            Mayor carga geográfica:{" "}
            <strong>{criticosYRiesgo.distritoMayorCarga.clave}</strong> (
            {criticosYRiesgo.distritoMayorCarga.total.toLocaleString("es-PE")}
            ).
          </p>
        ) : null}

        {criticosYRiesgo.prioritarios.length > 0 ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Paciente prioritario</th>
                  <th>Edad</th>
                  <th>Distrito</th>
                  <th>Riesgo</th>
                </tr>
              </thead>
              <tbody>
                {criticosYRiesgo.prioritarios.map((item) => (
                  <tr key={item.id}>
                    <td>{item.nombreCompleto}</td>
                    <td>{item.edad}</td>
                    <td>{item.distrito ?? "—"}</td>
                    <td>
                      <span
                        className={`badge badge-${item.nivelRiesgo.toLowerCase()}`}
                      >
                        {item.nivelRiesgo}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="form-hint">
            No hay pacientes prioritarios para listar con los filtros actuales.
          </p>
        )}
      </section>

      <section className="reporte-section">
        <h3>E. Comparación con periodos anteriores</h3>
        <ul className="reporte-list">
          {reporte.comparaciones.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="reporte-section">
        <h3>F. Conclusiones y recomendaciones</h3>
        <ul className="reporte-list">
          {reporte.conclusiones.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="reporte-definitions">
          <h4>Definiciones utilizadas</h4>
          <ul className="reporte-list">
            {Object.entries(meta.definiciones).map(([key, value]) => (
              <li key={key}>
                <strong>{key}:</strong> {value}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
