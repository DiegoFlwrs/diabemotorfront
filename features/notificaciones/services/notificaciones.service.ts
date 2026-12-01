import { apiClient } from "@/lib/api/client";
import type {
  CanalEnvio,
  ContactoFiltro,
  EnvioMasivoResult,
  NotificacionesListResponse,
} from "@/features/notificaciones/types/notificaciones.types";

export async function listNotificaciones(params: {
  page: number;
  limit: number;
  contacto: ContactoFiltro;
}): Promise<NotificacionesListResponse> {
  const search = new URLSearchParams({
    page: String(params.page),
    limit: String(params.limit),
    contacto: params.contacto,
  });

  return apiClient<NotificacionesListResponse>(
    `/notificaciones?${search.toString()}`,
    { auth: true },
  );
}

export async function envioMasivoNotificaciones(payload: {
  pacienteIds: string[];
  canal: CanalEnvio;
}): Promise<EnvioMasivoResult> {
  return apiClient<EnvioMasivoResult>("/notificaciones/envio-masivo", {
    method: "POST",
    body: payload,
    auth: true,
  });
}
