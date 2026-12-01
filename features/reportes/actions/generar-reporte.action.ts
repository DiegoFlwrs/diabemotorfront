"use server";

import { generarReporteEpidemiologico } from "@/features/reportes/services/reportes.service";
import type {
  GenerateReporteInput,
  ReporteEpidemiologico,
} from "@/features/reportes/types/reportes.types";
import { getErrorMessage } from "@/lib/api/errors";

export type GenerarReporteActionResult =
  | { success: true; data: ReporteEpidemiologico }
  | { success: false; message: string };

export async function generarReporteAction(
  input: GenerateReporteInput,
): Promise<GenerarReporteActionResult> {
  try {
    const data = await generarReporteEpidemiologico(input);
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(
        error,
        "No se pudo generar el reporte epidemiológico.",
      ),
    };
  }
}
