import {
  Bone,
  ModuleSkeletonFrame,
  TableSkeletonRows,
} from "@/features/shared/components/ui-skeleton";

export function NotificacionesSkeleton() {
  return (
    <ModuleSkeletonFrame label="Cargando notificaciones...">
      <section className="panel skel-panel">
        <header className="panel-header">
          <div>
            <Bone className="skel-title" />
            <Bone className="skel-subtitle" />
          </div>
        </header>
        <div className="skel-filters">
          {Array.from({ length: 4 }, (_, i) => (
            <Bone key={i} className="skel-chip" />
          ))}
        </div>
        <TableSkeletonRows rows={6} cols={6} />
      </section>
    </ModuleSkeletonFrame>
  );
}
