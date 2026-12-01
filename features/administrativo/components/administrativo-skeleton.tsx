import {
  Bone,
  ModuleSkeletonFrame,
} from "@/features/shared/components/ui-skeleton";

export function AdministrativoSkeleton() {
  return (
    <ModuleSkeletonFrame label="Cargando administrativo...">
      <section className="panel skel-panel">
        <header className="panel-header">
          <div>
            <Bone className="skel-title" />
            <Bone className="skel-subtitle" />
          </div>
        </header>

        <div className="admin-form-grid">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="field">
              <Bone className="skel-line skel-line-sm" />
              <Bone className="skel-input" />
            </div>
          ))}
        </div>

        <div className="admin-form-actions">
          <Bone className="skel-button" />
        </div>
      </section>
    </ModuleSkeletonFrame>
  );
}
