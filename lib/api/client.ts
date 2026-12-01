import { getBackendUrl } from "@/lib/env";
import { ApiError } from "@/lib/api/errors";
import { getAccessToken } from "@/lib/auth/session";

type ApiClientOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  token?: string;
  auth?: boolean;
};

async function parseResponseBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  return text.length > 0 ? text : null;
}

function resolveErrorMessage(payload: unknown, status: number): string {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "message" in payload
  ) {
    const message = (payload as { message: unknown }).message;

    if (typeof message === "string" && message.trim()) {
      return message;
    }

    if (
      Array.isArray(message) &&
      message.every((item) => typeof item === "string")
    ) {
      return message.join(", ");
    }
  }

  if (status === 401) {
    return "Credenciales incorrectas o sesión expirada.";
  }

  if (status === 403) {
    return "No tienes permiso para acceder al sistema.";
  }

  if (status >= 500) {
    return "El servicio no está disponible en este momento. Intenta más tarde.";
  }

  return "No se pudo completar la solicitud.";
}

export async function apiClient<T>(
  path: string,
  options: ApiClientOptions = {},
): Promise<T> {
  const { body, headers, token, auth = false, ...rest } = options;
  const url = `${getBackendUrl()}${path.startsWith("/") ? path : `/${path}`}`;

  let accessToken = token;
  if (auth && !accessToken) {
    accessToken = await getAccessToken();
  }

  let response: Response;

  try {
    response = await fetch(url, {
      ...rest,
      headers: {
        Accept: "application/json",
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      "No se pudo conectar con el servidor. Revisa tu conexión o URL_BACK.",
      0,
    );
  }

  const payload = await parseResponseBody(response);

  if (!response.ok) {
    throw new ApiError(
      resolveErrorMessage(payload, response.status),
      response.status,
      payload,
    );
  }

  return payload as T;
}
