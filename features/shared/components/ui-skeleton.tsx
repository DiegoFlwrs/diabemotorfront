type BoneProps = {
  className?: string;
  style?: React.CSSProperties;
};

export function Bone({ className = "", style }: BoneProps) {
  return <span className={`skel-bone ${className}`.trim()} style={style} aria-hidden="true" />;
}

type ModuleSkeletonFrameProps = {
  children: React.ReactNode;
  label?: string;
};

export function ModuleSkeletonFrame({
  children,
  label = "Cargando información...",
}: ModuleSkeletonFrameProps) {
  return (
    <div className="module-skeleton" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}</span>
      {children}
      <div className="module-skeleton-overlay" aria-hidden="true">
        <span className="module-spinner-dots">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}

export function TableSkeletonRows({
  rows = 5,
  cols = 5,
}: {
  rows?: number;
  cols?: number;
}) {
  const gridStyle = {
    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
  } as const;

  return (
    <div className="skel-table">
      <div className="skel-table-head" style={gridStyle}>
        {Array.from({ length: cols }, (_, i) => (
          <Bone key={`h-${i}`} className="skel-line skel-line-sm" />
        ))}
      </div>
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="skel-table-row" style={gridStyle}>
          {Array.from({ length: cols }, (_, col) => (
            <Bone
              key={`c-${row}-${col}`}
              className={`skel-line ${col === 1 ? "skel-line-lg" : "skel-line-md"}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
