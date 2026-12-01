import { Suspense } from "react";
import { NotificacionesSkeleton } from "@/features/notificaciones/components/notificaciones-skeleton";
import { NotificacionesContent } from "./notificaciones-content";

type NotificacionesPageProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    contacto?: string;
  }>;
};

export default function NotificacionesPage({
  searchParams,
}: NotificacionesPageProps) {
  return (
    <Suspense fallback={<NotificacionesSkeleton />}>
      <NotificacionesContent searchParams={searchParams} />
    </Suspense>
  );
}
