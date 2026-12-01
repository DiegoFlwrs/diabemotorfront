import { apiClient } from "@/lib/api/client";
import type {
  AlertasListResponse,
  AlertasResumen,
  DashboardPanel,
  TipoAlerta,
} from "@/features/alertas/types/alertas.types";

export async function getAlertasResumen(): Promise<AlertasResumen> {
  return apiClient<AlertasResumen>("/alertas/resumen", {
    method: "GET",
    auth: true,
  });
}

export async function getDashboardPanel(): Promise<DashboardPanel> {
  return apiClient<DashboardPanel>("/alertas/panel", {
    method: "GET",
    auth: true,
  });
}

export async function listAlertas(params: {
  page?: number;
  limit?: number;
  tipo?: TipoAlerta;
}): Promise<AlertasListResponse> {
  const search = new URLSearchParams();
  search.set("page", String(params.page ?? 1));
  search.set("limit", String(params.limit ?? 5));
  search.set("tipo", params.tipo ?? "TODOS");

  return apiClient<AlertasListResponse>(`/alertas?${search.toString()}`, {
    method: "GET",
    auth: true,
  });
}

export async function prepararCorreoMasivo(pacienteIds: string[]) {
  return apiClient<{
    preparado: boolean;
    destinatarios: number;
    sinCorreo: number;
    asunto: string;
    mensaje: string;
    correos: string[];
    estado: string;
  }>("/alertas/correo-masivo", {
    method: "POST",
    auth: true,
    body: { pacienteIds },
  });
}
