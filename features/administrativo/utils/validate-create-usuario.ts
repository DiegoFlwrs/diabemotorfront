import type {
  CreateUsuarioFormErrors,
  CreateUsuarioInput,
  RolUsuario,
} from "@/features/administrativo/types/administrativo.types";
import { getPasswordValidationMessage } from "@/features/administrativo/utils/password";

const ROLES_VALIDOS: RolUsuario[] = ["ADMIN", "MEDICO"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCreateUsuario(
  input: CreateUsuarioInput,
): CreateUsuarioFormErrors {
  const errors: CreateUsuarioFormErrors = {};
  const usuario = input.usuario.trim();
  const nombre = input.nombre.trim();
  const email = input.email.trim();
  const password = input.password;

  if (!usuario) {
    errors.usuario = "Ingresa el usuario.";
  } else if (usuario.length < 3) {
    errors.usuario = "El usuario debe tener al menos 3 caracteres.";
  }

  const passwordError = getPasswordValidationMessage(password);
  if (passwordError) {
    errors.password = passwordError;
  }

  if (!nombre) {
    errors.nombre = "Ingresa el nombre.";
  } else if (nombre.length < 2) {
    errors.nombre = "El nombre debe tener al menos 2 caracteres.";
  }

  if (!email) {
    errors.email = "Ingresa el correo.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Ingresa un correo válido.";
  }

  if (!input.rol) {
    errors.rol = "Selecciona un rol.";
  } else if (!ROLES_VALIDOS.includes(input.rol)) {
    errors.rol = "El rol seleccionado no es válido.";
  }

  return errors;
}

export function hasCreateUsuarioErrors(
  errors: CreateUsuarioFormErrors,
): boolean {
  return Boolean(
    errors.usuario ||
      errors.password ||
      errors.nombre ||
      errors.email ||
      errors.rol,
  );
}
