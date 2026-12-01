"use server";

import { redirect } from "next/navigation";
import { login } from "@/features/auth/services/auth.service";
import type {
  LoginActionResult,
  LoginCredentials,
} from "@/features/auth/types/auth.types";
import {
  hasLoginErrors,
  validateLoginCredentials,
} from "@/features/auth/utils/validate-login";
import { setSession } from "@/lib/auth/session";
import { getErrorMessage } from "@/lib/api/errors";

export async function loginAction(
  credentials: LoginCredentials,
): Promise<LoginActionResult> {
  const fieldErrors = validateLoginCredentials(credentials);

  if (hasLoginErrors(fieldErrors)) {
    return {
      success: false,
      message: "Revisa los campos del formulario.",
      fieldErrors,
    };
  }

  try {
    const data = await login({
      usuario: credentials.usuario.trim(),
      password: credentials.password,
    });

    await setSession(data.accessToken, data.user);
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(
        error,
        "No se pudo iniciar sesión. Intenta nuevamente.",
      ),
    };
  }

  redirect("/dashboard");
}
