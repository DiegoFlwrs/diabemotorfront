import { NextResponse } from "next/server";
import { getAccessToken } from "@/lib/auth/session";
import { getBackendUrl } from "@/lib/env";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json(
      { message: "Sesión no válida. Vuelve a iniciar sesión." },
      { status: 401 },
    );
  }

  const { id } = await context.params;

  try {
    const response = await fetch(`${getBackendUrl()}/pacientes/${id}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const contentType = response.headers.get("content-type") ?? "";
    const payload = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    return NextResponse.json(payload, { status: response.status });
  } catch {
    return NextResponse.json(
      { message: "No se pudo obtener la ficha del paciente." },
      { status: 502 },
    );
  }
}
