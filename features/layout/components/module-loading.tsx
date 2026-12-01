import { AdministrativoSkeleton } from "@/features/administrativo/components/administrativo-skeleton";
import { DashboardSkeleton } from "@/features/dashboard/components/dashboard-skeleton";
import { NotificacionesSkeleton } from "@/features/notificaciones/components/notificaciones-skeleton";
import { PacientesSkeleton } from "@/features/pacientes/components/pacientes-skeleton";
import { PacienteFichaSkeleton } from "@/features/pacientes/components/paciente-ficha-skeleton";
import { ReportesSkeleton } from "@/features/reportes/components/reportes-skeleton";
import {
  Bone,
  ModuleSkeletonFrame,
  TableSkeletonRows,
} from "@/features/shared/components/ui-skeleton";

type ModuleLoadingProps = {
  variant?:
    | "generic"
    | "dashboard"
    | "pacientes"
    | "ficha"
    | "administrativo"
    | "notificaciones"
    | "reportes";
  label?: string;
};

function GenericSkeleton({ label }: { label?: string }) {
  return (
    <ModuleSkeletonFrame label={label ?? "Cargando módulo..."}>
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
        <TableSkeletonRows rows={5} cols={5} />
      </section>
    </ModuleSkeletonFrame>
  );
}

export function ModuleLoading({
  variant = "generic",
  label,
}: ModuleLoadingProps) {
  if (variant === "dashboard") return <DashboardSkeleton />;
  if (variant === "pacientes") return <PacientesSkeleton />;
  if (variant === "ficha") return <PacienteFichaSkeleton />;
  if (variant === "administrativo") return <AdministrativoSkeleton />;
  if (variant === "notificaciones") return <NotificacionesSkeleton />;
  if (variant === "reportes") return <ReportesSkeleton />;
  return <GenericSkeleton label={label} />;
}
