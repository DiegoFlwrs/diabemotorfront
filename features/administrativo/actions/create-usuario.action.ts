"use server";

import { createUsuario } from "@/features/administrativo/services/usuarios.service";
import type {
  CreateUsuarioActionResult,
  CreateUsuarioInput,
} from "@/features/administrativo/types/administrativo.types";
import {
  hasCreateUsuarioErrors,
  validateCreateUsuario,
} from "@/features/administrativo/utils/validate-create-usuario";
import { getErrorMessage } from "@/lib/api/errors";
import { getSessionUser } from "@/lib/auth/session";

export async function createUsuarioAction(
  input: CreateUsuarioInput,
): Promise<CreateUsuarioActionResult> {
  const sessionUser = await getSessionUser();

  if (!sessionUser || sessionUser.rol !== "ADMIN") {
    return {
      success: false,
      message: "Solo un administrador puede crear usuarios.",
    };
  }

  const fieldErrors = validateCreateUsuario(input);

  if (hasCreateUsuarioErrors(fieldErrors)) {
    return {
      success: false,
      message: "Revisa los campos del formulario.",
      fieldErrors,
    };
  }

  const email = input.email.trim().toLowerCase();

  try {
    const data = await createUsuario({
      usuario: input.usuario.trim().toLowerCase(),
      password: input.password,
      nombre: input.nombre.trim(),
      email,
      rol: input.rol,
    });

    const correoEnviado = data.correoEnviado !== false;
    const message = correoEnviado
      ? `Usuario "${data.usuario}" creado y correo de bienvenida enviado a ${email}.`
      : (data.correoError ??
        `Usuario "${data.usuario}" creado, pero no se pudo enviar el correo de bienvenida.`);

    return {
      success: true,
      data,
      message,
      correoEnviado,
    };
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(
        error,
        "No se pudo crear el usuario. Intenta nuevamente.",
      ),
    };
  }
}
