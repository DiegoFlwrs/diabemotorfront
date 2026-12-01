type ReportesBarsChartProps = {
  title: string;
  subtitle?: string;
  data: Array<{ clave: string; total: number }>;
  emptyLabel?: string;
};

export function ReportesBarsChart({
  title,
  subtitle,
  data,
  emptyLabel = "Sin datos para este gráfico.",
}: ReportesBarsChartProps) {
  const max = Math.max(...data.map((item) => item.total), 1);

  if (data.length === 0) {
    return <div className="empty-state">{emptyLabel}</div>;
  }

  return (
    <div className="chart-card">
      <header className="chart-card-header">
        <div>
          <h3>{title}</h3>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      </header>
      <div className="sector-bars">
        {data.map((item) => (
          <div key={item.clave} className="sector-bar-row">
            <div className="sector-bar-meta">
              <strong>{item.clave}</strong>
              <span>{item.total.toLocaleString("es-PE")}</span>
            </div>
            <div className="sector-bar-track">
              <span
                className="sector-seg info"
                style={{ width: `${(item.total / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
