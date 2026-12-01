import { apiClient } from "@/lib/api/client";
import type {
  PacienteDetalle,
  PacientesListResponse,
} from "@/features/pacientes/types/pacientes.types";

export async function listPacientes(params: {
  page?: number;
  limit?: number;
  q?: string;
}): Promise<PacientesListResponse> {
  const search = new URLSearchParams();
  search.set("page", String(params.page ?? 1));
  search.set("limit", String(params.limit ?? 5));
  if (params.q?.trim()) {
    search.set("q", params.q.trim());
  }

  return apiClient<PacientesListResponse>(`/pacientes?${search.toString()}`, {
    method: "GET",
    auth: true,
  });
}

export async function getPacienteById(id: string): Promise<PacienteDetalle> {
  return apiClient<PacienteDetalle>(`/pacientes/${id}`, {
    method: "GET",
    auth: true,
  });
}
