"use client";

import { useState, useTransition } from "react";
import { generarReporteAction } from "@/features/reportes/actions/generar-reporte.action";
import { ReportesFiltersForm } from "@/features/reportes/components/reportes-filters-form";
import type {
  GenerateReporteInput,
  ReportesFiltrosOpciones,
} from "@/features/reportes/types/reportes.types";
import { downloadReportePdf } from "@/features/reportes/utils/export-reporte-pdf";

type ReportesViewProps = {
  opciones: ReportesFiltrosOpciones;
};

export function ReportesView({ opciones }: ReportesViewProps) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleGenerate(input: GenerateReporteInput) {
    setError(null);
    setSuccess(null);

    startTransition(async () => {
      const result = await generarReporteAction(input);

      if (!result.success) {
        setError(result.message);
        return;
      }

      try {
        downloadReportePdf(result.data);
        setSuccess(
          "Reporte PDF (A4) generado y descargado correctamente.",
        );
      } catch {
        setError(
          "El análisis se generó, pero no se pudo descargar el PDF. Intenta nuevamente.",
        );
      }
    });
  }

  return (
    <section className="panel">
      <header className="panel-header">
        <div>
          <h2>Reportes Epidemiológicos</h2>
          <p>
            Selecciona filtros y descarga un informe profesional en PDF tamaño
            A4.
          </p>
        </div>
      </header>

      <ReportesFiltersForm
        opciones={opciones}
        isSubmitting={isPending}
        onSubmit={handleGenerate}
      />

      {isPending ? (
        <div
          className="admin-form-progress"
          role="progressbar"
          aria-label="Generando PDF"
        >
          <span className="admin-form-progress-bar" />
        </div>
      ) : null}

      {isPending ? (
        <p className="admin-form-loading-hint">
          Generando análisis y preparando PDF A4...
        </p>
      ) : null}

      {error ? (
        <div className="form-alert form-alert-error" role="alert">
          {error}
        </div>
      ) : null}

      {success ? (
        <div className="form-alert form-alert-success" role="status">
          {success}
        </div>
      ) : null}

      {!isPending && !success ? (
        <p className="form-hint">
          Al pulsar &quot;Generar reporte&quot; se descargará automáticamente el
          PDF en formato A4.
        </p>
      ) : null}
    </section>
  );
}
