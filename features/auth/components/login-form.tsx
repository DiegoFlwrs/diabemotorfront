"use client";

import { useState, type FormEvent } from "react";
import { loginAction } from "@/features/auth/actions/login.action";
import type {
  LoginCredentials,
  LoginFormErrors,
} from "@/features/auth/types/auth.types";
import {
  hasLoginErrors,
  validateLoginCredentials,
} from "@/features/auth/utils/validate-login";

const initialCredentials: LoginCredentials = {
  usuario: "",
  password: "",
};

export function LoginForm() {
  const [credentials, setCredentials] =
    useState<LoginCredentials>(initialCredentials);
  const [fieldErrors, setFieldErrors] = useState<LoginFormErrors>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const clientErrors = validateLoginCredentials(credentials);
    setFieldErrors(clientErrors);

    if (hasLoginErrors(clientErrors)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await loginAction(credentials);

      if (!result.success) {
        setFieldErrors(result.fieldErrors ?? {});
        setErrorMessage(result.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="login-form"
      noValidate
      aria-busy={isSubmitting}
    >
      <div className="field">
        <label htmlFor="usuario">Usuario</label>
        <input
          id="usuario"
          name="usuario"
          type="text"
          autoComplete="username"
          placeholder="Tu usuario institucional"
          value={credentials.usuario}
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.usuario)}
          aria-describedby={fieldErrors.usuario ? "usuario-error" : undefined}
          onChange={(event) => {
            setCredentials((current) => ({
              ...current,
              usuario: event.target.value,
            }));
            if (fieldErrors.usuario) {
              setFieldErrors((current) => ({ ...current, usuario: undefined }));
            }
          }}
        />
        {fieldErrors.usuario ? (
          <p id="usuario-error" className="field-error" role="alert">
            {fieldErrors.usuario}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={credentials.password}
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby={fieldErrors.password ? "password-error" : undefined}
          onChange={(event) => {
            setCredentials((current) => ({
              ...current,
              password: event.target.value,
            }));
            if (fieldErrors.password) {
              setFieldErrors((current) => ({
                ...current,
                password: undefined,
              }));
            }
          }}
        />
        {fieldErrors.password ? (
          <p id="password-error" className="field-error" role="alert">
            {fieldErrors.password}
          </p>
        ) : null}
      </div>

      {errorMessage ? (
        <div className="form-alert form-alert-error" role="alert">
          {errorMessage}
        </div>
      ) : null}

      <button type="submit" className="submit-button" disabled={isSubmitting}>
        {isSubmitting ? "Ingresando..." : "Iniciar sesión"}
      </button>

      <p className="access-note">
        Acceso restringido al personal autorizado de la Red de Salud.
      </p>
    </form>
  );
}
