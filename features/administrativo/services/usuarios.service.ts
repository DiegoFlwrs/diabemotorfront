import { apiClient } from "@/lib/api/client";
import type {
  CreateUsuarioPayload,
  UsuarioCreado,
} from "@/features/administrativo/types/administrativo.types";

export async function createUsuario(
  payload: CreateUsuarioPayload,
): Promise<UsuarioCreado> {
  return apiClient<UsuarioCreado>("/usuarios", {
    method: "POST",
    body: payload,
    auth: true,
  });
}
