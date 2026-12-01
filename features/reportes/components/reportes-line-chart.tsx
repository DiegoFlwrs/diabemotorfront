import type { TendenciaMensualItem } from "@/features/reportes/types/reportes.types";

type ReportesLineChartProps = {
  data: TendenciaMensualItem[];
};

export function ReportesLineChart({ data }: ReportesLineChartProps) {
  if (data.length === 0) {
    return (
      <div className="empty-state">
        Sin serie temporal suficiente para el periodo.
      </div>
    );
  }

  const width = 640;
  const height = 220;
  const padX = 28;
  const padY = 24;
  const chartW = width - padX * 2;
  const chartH = height - padY * 2;
  const max = Math.max(...data.map((item) => item.pacientes), 1);
  const step = data.length > 1 ? chartW / (data.length - 1) : chartW;

  const points = data
    .map((item, index) => {
      const x = padX + index * step;
      const y = padY + chartH - (item.pacientes / max) * chartH;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="chart-card">
      <header className="chart-card-header">
        <div>
          <h3>Evolución de pacientes atendidos</h3>
          <p>Pacientes únicos con atención por mes (universo filtrado).</p>
        </div>
      </header>
      <div className="tendencia-wrap">
        <svg viewBox={`0 0 ${width} ${height}`} className="tendencia-svg">
          <polyline
            className="tendencia-line atenciones"
            fill="none"
            points={points}
          />
          {data.map((item, index) => {
            const x = padX + index * step;
            const y = padY + chartH - (item.pacientes / max) * chartH;
            return (
              <g key={`${item.anio}-${item.mes}`}>
                <circle
                  className="tendencia-dot atenciones"
                  cx={x}
                  cy={y}
                  r="3.5"
                />
                <text
                  className="tendencia-label"
                  x={x}
                  y={height - 6}
                  textAnchor="middle"
                >
                  {item.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
