import type { PacienteDetalle } from "@/features/pacientes/types/pacientes.types";

export async function getPacienteByIdClient(
  id: string,
): Promise<PacienteDetalle> {
  const response = await fetch(`/api/pacientes/${id}`, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      payload &&
      typeof payload === "object" &&
      "message" in payload &&
      typeof payload.message === "string"
        ? payload.message
        : "No se pudo cargar la ficha del paciente.";
    throw new Error(message);
  }

  return payload as PacienteDetalle;
}
