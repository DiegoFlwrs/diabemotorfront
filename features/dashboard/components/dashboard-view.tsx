import Link from "next/link";
import { AlertasTable } from "@/features/alertas/components/alertas-table";
import type { DashboardPanel } from "@/features/alertas/types/alertas.types";
import { SectorBarsChart } from "@/features/dashboard/components/sector-bars-chart";
import { TendenciaChart } from "@/features/dashboard/components/tendencia-chart";
import { formatCompactNumber } from "@/features/dashboard/utils/format";

type DashboardViewProps = {
  panel: DashboardPanel;
};

export function DashboardView({ panel }: DashboardViewProps) {
  const { resumen, porSector, tendenciaMensual, prioritarios } = panel;

  return (
    <div className="dashboard-layout">
      <section className="panel">
        <header className="panel-header">
          <div>
            <h2>Panel de seguimiento DM2</h2>
            <p>
              Vista analítica por sector (UTES) y actividad mensual. El listado
              completo de pacientes está en el módulo Pacientes.
            </p>
          </div>
          <Link href="/pacientes" className="primary-btn">
            Ir a pacientes
          </Link>
        </header>

        <div className="stats-grid">
          <article className="stat-card critical">
            <span>Críticos</span>
            <strong>{formatCompactNumber(resumen.critico)}</strong>
          </article>
          <article className="stat-card warning">
            <span>Atrasados</span>
            <strong>{formatCompactNumber(resumen.atrasado)}</strong>
          </article>
          <article className="stat-card info">
            <span>Próximos</span>
            <strong>{formatCompactNumber(resumen.proximo)}</strong>
          </article>
          <article className="stat-card">
            <span>Total alertas</span>
            <strong>{formatCompactNumber(resumen.total)}</strong>
          </article>
        </div>
      </section>

      <div className="dashboard-charts">
        <SectorBarsChart data={porSector} />
        <TendenciaChart data={tendenciaMensual} />
      </div>

      <section className="panel">
        <header className="panel-header">
          <div>
            <h2>Casos prioritarios</h2>
            <p>
              Muestra rápida de los primeros casos (críticos y atrasados). Usa
              Pacientes para buscar y paginar el universo completo.
            </p>
          </div>
        </header>
        <AlertasTable alertas={prioritarios} />
      </section>
    </div>
  );
}
