import {
  Bone,
  ModuleSkeletonFrame,
  TableSkeletonRows,
} from "@/features/shared/components/ui-skeleton";

export function PacientesSkeleton() {
  return (
    <ModuleSkeletonFrame label="Cargando pacientes...">
      <section className="panel skel-panel">
        <header className="panel-header">
          <div>
            <Bone className="skel-title" />
            <Bone className="skel-subtitle" />
          </div>
        </header>

        <div className="search-form skel-search">
          <Bone className="skel-line skel-line-sm" />
          <div className="search-row">
            <Bone className="skel-input" />
            <Bone className="skel-button" />
          </div>
        </div>

        <TableSkeletonRows rows={5} cols={6} />

        <div className="skel-pagination">
          <Bone className="skel-line skel-line-md" />
          <div className="skel-pagination-nav">
            {Array.from({ length: 5 }, (_, i) => (
              <Bone key={i} className="skel-page" />
            ))}
          </div>
        </div>
      </section>
    </ModuleSkeletonFrame>
  );
}
