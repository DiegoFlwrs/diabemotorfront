"use server";

import { prepararCorreoMasivo } from "@/features/alertas/services/alertas.service";
import { getErrorMessage } from "@/lib/api/errors";

export async function prepararCorreoMasivoAction(pacienteIds: string[]) {
  try {
    const result = await prepararCorreoMasivo(pacienteIds);
    return {
      ok: true,
      message: `Listo para envío: ${result.destinatarios} correo(s). Sin correo: ${result.sinCorreo}. Estado: ${result.estado}.`,
    };
  } catch (error) {
    return {
      ok: false,
      message: getErrorMessage(error, "No se pudo preparar el correo masivo."),
    };
  }
}
