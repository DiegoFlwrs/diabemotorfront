import {
  Bone,
  ModuleSkeletonFrame,
} from "@/features/shared/components/ui-skeleton";

export function DashboardSkeleton() {
  return (
    <ModuleSkeletonFrame label="Cargando panel...">
      <div className="dashboard-layout">
        <section className="panel skel-panel">
          <header className="panel-header">
            <div>
              <Bone className="skel-title" />
              <Bone className="skel-subtitle" />
            </div>
          </header>
          <div className="stats-grid">
            {Array.from({ length: 4 }, (_, i) => (
              <article key={i} className="stat-card skel-stat">
                <Bone className="skel-line skel-line-sm" />
                <Bone className="skel-stat-value" />
              </article>
            ))}
          </div>
        </section>

        <div className="dashboard-charts">
          <div className="chart-card skel-panel">
            <Bone className="skel-title" />
            <Bone className="skel-banner" />
            <Bone className="skel-banner" />
            <Bone className="skel-banner" />
          </div>
          <div className="chart-card skel-panel">
            <Bone className="skel-title" />
            <Bone className="skel-banner" style={{ height: "11rem" }} />
          </div>
        </div>
      </div>
    </ModuleSkeletonFrame>
  );
}
