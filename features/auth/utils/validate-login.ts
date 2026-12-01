import type {
  LoginCredentials,
  LoginFormErrors,
} from "@/features/auth/types/auth.types";

export function validateLoginCredentials(
  credentials: LoginCredentials,
): LoginFormErrors {
  const errors: LoginFormErrors = {};
  const usuario = credentials.usuario.trim();
  const password = credentials.password;

  if (!usuario) {
    errors.usuario = "Ingresa tu usuario.";
  } else if (usuario.length < 3) {
    errors.usuario = "El usuario debe tener al menos 3 caracteres.";
  }

  if (!password) {
    errors.password = "Ingresa tu contraseña.";
  } else if (password.length < 6) {
    errors.password = "La contraseña debe tener al menos 6 caracteres.";
  }

  return errors;
}

export function hasLoginErrors(errors: LoginFormErrors): boolean {
  return Boolean(errors.usuario || errors.password);
}
