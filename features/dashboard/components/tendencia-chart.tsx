import type { TendenciaMensual } from "@/features/alertas/types/alertas.types";
import {
  formatCompactNumber,
  formatMesLabel,
} from "@/features/dashboard/utils/format";

type TendenciaChartProps = {
  data: TendenciaMensual[];
};

export function TendenciaChart({ data }: TendenciaChartProps) {
  const max = Math.max(
    ...data.flatMap((item) => [item.atenciones, item.seguimientos]),
    1,
  );
  const height = 180;
  const width = Math.max(data.length * 48, 320);
  const padX = 28;
  const padY = 18;
  const chartH = height - padY * 2;
  const chartW = width - padX * 2;
  const step = data.length > 1 ? chartW / (data.length - 1) : chartW;

  function point(values: number[], index: number) {
    const x = padX + index * step;
    const y = padY + chartH - (values[index] / max) * chartH;
    return `${x},${y}`;
  }

  const atencionesLine = data
    .map((_, index) => point(data.map((item) => item.atenciones), index))
    .join(" ");
  const seguimientosLine = data
    .map((_, index) => point(data.map((item) => item.seguimientos), index))
    .join(" ");

  return (
    <div className="chart-card">
      <header className="chart-card-header">
        <div>
          <h3>Actividad por mes</h3>
          <p>Atenciones HIS y controles DM2 en los últimos 12 meses.</p>
        </div>
      </header>

      <div className="tendencia-wrap">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="tendencia-svg"
          role="img"
          aria-label="Tendencia mensual de atenciones y seguimientos"
        >
          {[0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = padY + chartH - ratio * chartH;
            return (
              <line
                key={ratio}
                x1={padX}
                x2={width - padX}
                y1={y}
                y2={y}
                className="tendencia-grid"
              />
            );
          })}
          <polyline
            points={atencionesLine}
            className="tendencia-line atenciones"
            fill="none"
          />
          <polyline
            points={seguimientosLine}
            className="tendencia-line seguimientos"
            fill="none"
          />
          {data.map((item, index) => {
            const [ax, ay] = point(
              data.map((row) => row.atenciones),
              index,
            ).split(",");
            const [sx, sy] = point(
              data.map((row) => row.seguimientos),
              index,
            ).split(",");
            return (
              <g key={item.mes}>
                <circle
                  cx={ax}
                  cy={ay}
                  r="3.5"
                  className="tendencia-dot atenciones"
                >
                  <title>
                    {formatMesLabel(item.mes)} · Atenciones{" "}
                    {formatCompactNumber(item.atenciones)}
                  </title>
                </circle>
                <circle
                  cx={sx}
                  cy={sy}
                  r="3.5"
                  className="tendencia-dot seguimientos"
                >
                  <title>
                    {formatMesLabel(item.mes)} · Controles{" "}
                    {formatCompactNumber(item.seguimientos)}
                  </title>
                </circle>
                <text
                  x={ax}
                  y={height - 2}
                  textAnchor="middle"
                  className="tendencia-label"
                >
                  {formatMesLabel(item.mes).split(" ")[0]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="chart-legend">
        <span>
          <i className="legend-dot atenciones" /> Atenciones
        </span>
        <span>
          <i className="legend-dot seguimientos" /> Controles DM2
        </span>
      </div>
    </div>
  );
}
