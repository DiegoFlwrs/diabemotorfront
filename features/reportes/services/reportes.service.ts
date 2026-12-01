import { apiClient } from "@/lib/api/client";
import type {
  GenerateReporteInput,
  ReporteEpidemiologico,
  ReportesFiltrosOpciones,
} from "@/features/reportes/types/reportes.types";

export async function getReportesFiltros(): Promise<ReportesFiltrosOpciones> {
  return apiClient<ReportesFiltrosOpciones>("/reportes/filtros", {
    auth: true,
  });
}

export async function generarReporteEpidemiologico(
  input: GenerateReporteInput,
): Promise<ReporteEpidemiologico> {
  return apiClient<ReporteEpidemiologico>("/reportes/epidemiologico", {
    method: "POST",
    body: input,
    auth: true,
  });
}
