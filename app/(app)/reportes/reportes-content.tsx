import { ReportesView } from "@/features/reportes/components/reportes-view";
import { getReportesFiltros } from "@/features/reportes/services/reportes.service";

export async function ReportesContent() {
  const opciones = await getReportesFiltros();
  return <ReportesView opciones={opciones} />;
}
