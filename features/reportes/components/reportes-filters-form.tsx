"use client";

import { useMemo, useState, type FormEvent } from "react";
import type {
  GenerateReporteInput,
  GrupoEtario,
  ReportesFiltrosOpciones,
  SexoFiltro,
} from "@/features/reportes/types/reportes.types";

type ReportesFiltersFormProps = {
  opciones: ReportesFiltrosOpciones;
  isSubmitting: boolean;
  onSubmit: (input: GenerateReporteInput) => void;
};

const MESES = [
  { value: 1, label: "Enero" },
  { value: 2, label: "Febrero" },
  { value: 3, label: "Marzo" },
  { value: 4, label: "Abril" },
  { value: 5, label: "Mayo" },
  { value: 6, label: "Junio" },
  { value: 7, label: "Julio" },
  { value: 8, label: "Agosto" },
  { value: 9, label: "Septiembre" },
  { value: 10, label: "Octubre" },
  { value: 11, label: "Noviembre" },
  { value: 12, label: "Diciembre" },
];

export function ReportesFiltersForm({
  opciones,
  isSubmitting,
  onSubmit,
}: ReportesFiltersFormProps) {
  const defaultPeriodo = opciones.periodos[0];
  const anios = useMemo(() => {
    const set = new Set(opciones.periodos.map((item) => item.anio));
    if (set.size === 0) set.add(new Date().getFullYear());
    return [...set].sort((a, b) => b - a);
  }, [opciones.periodos]);

  const [distrito, setDistrito] = useState("");
  const [sexo, setSexo] = useState<SexoFiltro>("AMBOS");
  const [grupoEtario, setGrupoEtario] = useState<GrupoEtario | "">("");
  const [edadMin, setEdadMin] = useState("45");
  const [edadMax, setEdadMax] = useState("59");
  const [anioInicio, setAnioInicio] = useState(
    String(defaultPeriodo?.anio ?? new Date().getFullYear()),
  );
  const [mesInicio, setMesInicio] = useState(
    String(defaultPeriodo?.mes ?? 1),
  );
  const [anioFin, setAnioFin] = useState(
    String(defaultPeriodo?.anio ?? new Date().getFullYear()),
  );
  const [mesFin, setMesFin] = useState(String(defaultPeriodo?.mes ?? 1));
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const payload: GenerateReporteInput = {
      anioInicio: Number(anioInicio),
      mesInicio: Number(mesInicio),
      anioFin: Number(anioFin),
      mesFin: Number(mesFin),
      sexo,
    };

    if (distrito) payload.distrito = distrito;
    if (grupoEtario) {
      payload.grupoEtario = grupoEtario;
      if (grupoEtario === "PERSONALIZADO") {
        const min = Number(edadMin);
        const max = Number(edadMax);
        if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) {
          setError("Revisa el rango de edades personalizado.");
          return;
        }
        payload.edadMin = min;
        payload.edadMax = max;
      }
    }

    onSubmit(payload);
  }

  return (
    <form className="admin-form reportes-filters" onSubmit={handleSubmit}>
      <div className="admin-form-grid">
        <div className="field">
          <label htmlFor="distrito">Distrito</label>
          <select
            id="distrito"
            value={distrito}
            disabled={isSubmitting}
            onChange={(event) => setDistrito(event.target.value)}
          >
            <option value="">Toda la red</option>
            {opciones.distritos.map((item) => (
              <option key={item.value} value={item.value}>
                {item.value} ({item.total.toLocaleString("es-PE")})
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="sexo">Sexo</label>
          <select
            id="sexo"
            value={sexo}
            disabled={isSubmitting}
            onChange={(event) => setSexo(event.target.value as SexoFiltro)}
          >
            <option value="AMBOS">Ambos</option>
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="grupoEtario">Grupo etario</label>
          <select
            id="grupoEtario"
            value={grupoEtario}
            disabled={isSubmitting}
            onChange={(event) =>
              setGrupoEtario(event.target.value as GrupoEtario | "")
            }
          >
            <option value="">Todas las edades</option>
            {opciones.gruposEtarios.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {grupoEtario === "PERSONALIZADO" ? (
          <>
            <div className="field">
              <label htmlFor="edadMin">Edad mínima</label>
              <input
                id="edadMin"
                type="number"
                min={0}
                max={120}
                value={edadMin}
                disabled={isSubmitting}
                onChange={(event) => setEdadMin(event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="edadMax">Edad máxima</label>
              <input
                id="edadMax"
                type="number"
                min={0}
                max={120}
                value={edadMax}
                disabled={isSubmitting}
                onChange={(event) => setEdadMax(event.target.value)}
              />
            </div>
          </>
        ) : null}

        <div className="field">
          <label htmlFor="mesInicio">Mes inicio</label>
          <select
            id="mesInicio"
            value={mesInicio}
            disabled={isSubmitting}
            onChange={(event) => setMesInicio(event.target.value)}
          >
            {MESES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="anioInicio">Año inicio</label>
          <select
            id="anioInicio"
            value={anioInicio}
            disabled={isSubmitting}
            onChange={(event) => setAnioInicio(event.target.value)}
          >
            {anios.map((anio) => (
              <option key={anio} value={anio}>
                {anio}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="mesFin">Mes fin</label>
          <select
            id="mesFin"
            value={mesFin}
            disabled={isSubmitting}
            onChange={(event) => setMesFin(event.target.value)}
          >
            {MESES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="anioFin">Año fin</label>
          <select
            id="anioFin"
            value={anioFin}
            disabled={isSubmitting}
            onChange={(event) => setAnioFin(event.target.value)}
          >
            {anios.map((anio) => (
              <option key={anio} value={anio}>
                {anio}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error ? (
        <div className="form-alert form-alert-error" role="alert">
          {error}
        </div>
      ) : null}

      <div className="admin-form-actions">
        <button type="submit" className="primary-btn" disabled={isSubmitting}>
          {isSubmitting ? "Generando PDF..." : "Generar reporte PDF"}
        </button>
      </div>
    </form>
  );
}
