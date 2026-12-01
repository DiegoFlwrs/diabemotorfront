import type { AlertaSector } from "@/features/alertas/types/alertas.types";
import { formatCompactNumber } from "@/features/dashboard/utils/format";

type SectorBarsChartProps = {
  data: AlertaSector[];
};

export function SectorBarsChart({ data }: SectorBarsChartProps) {
  const max = Math.max(...data.map((item) => item.total), 1);

  if (data.length === 0) {
    return <div className="empty-state">Sin datos por sector.</div>;
  }

  return (
    <div className="chart-card">
      <header className="chart-card-header">
        <div>
          <h3>Alertas por UTES / sector</h3>
          <p>Distribución de críticos, atrasados y próximos en Trujillo.</p>
        </div>
      </header>

      <div className="sector-bars">
        {data.map((item) => {
          const criticoPct = (item.critico / max) * 100;
          const atrasadoPct = (item.atrasado / max) * 100;
          const proximoPct = (item.proximo / max) * 100;

          return (
            <div key={item.sector} className="sector-bar-row">
              <div className="sector-bar-meta">
                <strong>{item.sector}</strong>
                <span>{formatCompactNumber(item.total)}</span>
              </div>
              <div className="sector-bar-track" title={`Total ${item.total}`}>
                <span
                  className="sector-seg critical"
                  style={{ width: `${criticoPct}%` }}
                  title={`Críticos ${item.critico}`}
                />
                <span
                  className="sector-seg warning"
                  style={{ width: `${atrasadoPct}%` }}
                  title={`Atrasados ${item.atrasado}`}
                />
                <span
                  className="sector-seg info"
                  style={{ width: `${proximoPct}%` }}
                  title={`Próximos ${item.proximo}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="chart-legend">
        <span>
          <i className="legend-dot critical" /> Críticos
        </span>
        <span>
          <i className="legend-dot warning" /> Atrasados
        </span>
        <span>
          <i className="legend-dot info" /> Próximos
        </span>
      </div>
    </div>
  );
}
