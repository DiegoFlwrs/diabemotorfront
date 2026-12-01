import { Suspense } from "react";
import { ReportesSkeleton } from "@/features/reportes/components/reportes-skeleton";
import { ReportesContent } from "./reportes-content";

export default function ReportesPage() {
  return (
    <Suspense fallback={<ReportesSkeleton />}>
      <ReportesContent />
    </Suspense>
  );
}
