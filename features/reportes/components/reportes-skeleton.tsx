import {
  Bone,
  ModuleSkeletonFrame,
} from "@/features/shared/components/ui-skeleton";

export function ReportesSkeleton() {
  return (
    <ModuleSkeletonFrame label="Cargando reportes...">
      <section className="panel skel-panel">
        <header className="panel-header">
          <div>
            <Bone className="skel-title" />
            <Bone className="skel-subtitle" />
          </div>
        </header>
        <div className="admin-form-grid">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="field">
              <Bone className="skel-line skel-line-sm" />
              <Bone className="skel-input" />
            </div>
          ))}
        </div>
      </section>
    </ModuleSkeletonFrame>
  );
}
