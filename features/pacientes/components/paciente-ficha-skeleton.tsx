import {
  Bone,
  ModuleSkeletonFrame,
  TableSkeletonRows,
} from "@/features/shared/components/ui-skeleton";

export function PacienteFichaSkeleton() {
  return (
    <ModuleSkeletonFrame label="Cargando ficha...">
      <section className="panel skel-panel">
        <header className="panel-header">
          <div>
            <Bone className="skel-line skel-line-sm" />
            <Bone className="skel-title" />
            <Bone className="skel-subtitle" />
          </div>
        </header>

        <div className="ficha-grid">
          <article className="skel-ficha-card">
            <Bone className="skel-line skel-line-md" />
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="skel-detail-row">
                <Bone className="skel-line skel-line-sm" />
                <Bone className="skel-line skel-line-md" />
              </div>
            ))}
          </article>
          <article className="skel-ficha-card">
            <Bone className="skel-line skel-line-md" />
            <TableSkeletonRows rows={3} cols={4} />
          </article>
        </div>

        <div className="skel-ficha-card" style={{ marginTop: "1rem" }}>
          <Bone className="skel-line skel-line-md" />
          <TableSkeletonRows rows={3} cols={4} />
        </div>
      </section>
    </ModuleSkeletonFrame>
  );
}
