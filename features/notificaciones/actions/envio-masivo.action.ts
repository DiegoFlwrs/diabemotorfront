"use server";

import { envioMasivoNotificaciones } from "@/features/notificaciones/services/notificaciones.service";
import type {
  CanalEnvio,
  EnvioMasivoActionResult,
} from "@/features/notificaciones/types/notificaciones.types";
import { getErrorMessage } from "@/lib/api/errors";

export async function envioMasivoAction(input: {
  pacienteIds: string[];
  canal: CanalEnvio;
}): Promise<EnvioMasivoActionResult> {
  if (input.pacienteIds.length === 0) {
    return {
      success: false,
      message: "Selecciona al menos un paciente.",
    };
  }

  try {
    const data = await envioMasivoNotificaciones(input);
    const message = `Procesados: ${data.procesados}. Correos: ${data.enviadosCorreo}. SMS: ${data.enviadosSms}. Omitidos: ${data.omitidos}.`;

    return { success: true, data, message };
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(
        error,
        "No se pudo completar el envío masivo.",
      ),
    };
  }
}
