"use client";

import { useState, type FormEvent } from "react";
import { createUsuarioAction } from "@/features/administrativo/actions/create-usuario.action";
import {
  IconEye,
  IconEyeOff,
  IconRefresh,
} from "@/features/administrativo/components/password-icons";
import type {
  CreateUsuarioFormErrors,
  CreateUsuarioInput,
  RolUsuario,
} from "@/features/administrativo/types/administrativo.types";
import {
  generateSecurePassword,
  getPasswordRequirementStatus,
} from "@/features/administrativo/utils/password";
import {
  hasCreateUsuarioErrors,
  validateCreateUsuario,
} from "@/features/administrativo/utils/validate-create-usuario";

type PasswordMode = "manual" | "generated";

const initialInput: CreateUsuarioInput = {
  usuario: "",
  password: "",
  nombre: "",
  email: "",
  rol: "MEDICO",
};

const ROL_OPTIONS: { value: RolUsuario; label: string }[] = [
  { value: "MEDICO", label: "Médico" },
  { value: "ADMIN", label: "Administrador" },
];

export function CreateUsuarioForm() {
  const [input, setInput] = useState<CreateUsuarioInput>(initialInput);
  const [passwordMode, setPasswordMode] = useState<PasswordMode>("manual");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<CreateUsuarioFormErrors>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [correoEnviado, setCorreoEnviado] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passwordRequirements = getPasswordRequirementStatus(input.password);

  function updateField<K extends keyof CreateUsuarioInput>(
    key: K,
    value: CreateUsuarioInput[K],
  ) {
    setInput((current) => ({ ...current, [key]: value }));
    if (fieldErrors[key as keyof CreateUsuarioFormErrors]) {
      setFieldErrors((current) => ({ ...current, [key]: undefined }));
    }
  }

  function handlePasswordModeChange(mode: PasswordMode) {
    setPasswordMode(mode);
    setFieldErrors((current) => ({ ...current, password: undefined }));

    if (mode === "generated") {
      const generated = generateSecurePassword();
      updateField("password", generated);
      setShowPassword(true);
      return;
    }

    updateField("password", "");
    setShowPassword(false);
  }

  function handleGeneratePassword() {
    const generated = generateSecurePassword();
    updateField("password", generated);
    setShowPassword(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setCorreoEnviado(true);

    const clientErrors = validateCreateUsuario(input);
    setFieldErrors(clientErrors);

    if (hasCreateUsuarioErrors(clientErrors)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await createUsuarioAction(input);

      if (!result.success) {
        setFieldErrors(result.fieldErrors ?? {});
        setErrorMessage(result.message);
        return;
      }

      setCorreoEnviado(result.correoEnviado);
      setSuccessMessage(result.message);
      setInput(initialInput);
      setPasswordMode("manual");
      setShowPassword(false);
      setFieldErrors({});
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`admin-form${isSubmitting ? " is-loading" : ""}`}
      noValidate
      aria-busy={isSubmitting}
    >
      {isSubmitting ? (
        <div
          className="admin-form-progress"
          role="progressbar"
          aria-label="Creando usuario"
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span className="admin-form-progress-bar" />
        </div>
      ) : null}

      <fieldset className="admin-form-fieldset" disabled={isSubmitting}>
        <div className="admin-form-grid">
          <div className="field">
            <label htmlFor="nombre">Nombre completo</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              autoComplete="name"
              placeholder="Ej. Ana Ramírez"
              value={input.nombre}
              aria-invalid={Boolean(fieldErrors.nombre)}
              aria-describedby={fieldErrors.nombre ? "nombre-error" : undefined}
              onChange={(event) => updateField("nombre", event.target.value)}
            />
            {fieldErrors.nombre ? (
              <p id="nombre-error" className="field-error" role="alert">
                {fieldErrors.nombre}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="usuario">Usuario</label>
            <input
              id="usuario"
              name="usuario"
              type="text"
              autoComplete="off"
              placeholder="Ej. aramirez"
              value={input.usuario}
              aria-invalid={Boolean(fieldErrors.usuario)}
              aria-describedby={
                fieldErrors.usuario ? "usuario-error" : undefined
              }
              onChange={(event) => updateField("usuario", event.target.value)}
            />
            {fieldErrors.usuario ? (
              <p id="usuario-error" className="field-error" role="alert">
                {fieldErrors.usuario}
              </p>
            ) : null}
          </div>

          <div className="field field-span-2">
            <span className="field-label" id="password-mode-label">
              Contraseña
            </span>

            <div
              className="password-mode-toggle"
              role="group"
              aria-labelledby="password-mode-label"
            >
              <button
                type="button"
                className={
                  passwordMode === "manual"
                    ? "password-mode-btn active"
                    : "password-mode-btn"
                }
                aria-pressed={passwordMode === "manual"}
                onClick={() => handlePasswordModeChange("manual")}
              >
                Escribir contraseña
              </button>
              <button
                type="button"
                className={
                  passwordMode === "generated"
                    ? "password-mode-btn active"
                    : "password-mode-btn"
                }
                aria-pressed={passwordMode === "generated"}
                onClick={() => handlePasswordModeChange("generated")}
              >
                Generar aleatoria
              </button>
            </div>

            <div className="password-input-row">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder={
                  passwordMode === "manual"
                    ? "Cumple los requisitos de seguridad"
                    : "Se generará automáticamente"
                }
                value={input.password}
                readOnly={passwordMode === "generated"}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby="password-requirements password-error"
                onChange={(event) => {
                  if (passwordMode === "manual") {
                    updateField("password", event.target.value);
                  }
                }}
              />
              <button
                type="button"
                className="password-icon-btn"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Ver contraseña"
                }
                title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
              >
                {showPassword ? <IconEyeOff /> : <IconEye />}
              </button>
              {passwordMode === "generated" ? (
                <button
                  type="button"
                  className="password-icon-btn"
                  onClick={handleGeneratePassword}
                  aria-label="Regenerar contraseña"
                  title="Regenerar contraseña"
                >
                  <IconRefresh />
                </button>
              ) : null}
            </div>

            <ul id="password-requirements" className="password-requirements">
              {passwordRequirements.map((requirement) => (
                <li
                  key={requirement.id}
                  className={
                    requirement.met
                      ? "password-requirement is-met"
                      : "password-requirement"
                  }
                >
                  <span aria-hidden="true">
                    {requirement.met ? "✓" : "○"}
                  </span>
                  {requirement.label}
                </li>
              ))}
            </ul>

            {fieldErrors.password ? (
              <p id="password-error" className="field-error" role="alert">
                {fieldErrors.password}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="email">Correo</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="correo@redsalud.gob.pe"
              value={input.email}
              required
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
              onChange={(event) => updateField("email", event.target.value)}
            />
            {fieldErrors.email ? (
              <p id="email-error" className="field-error" role="alert">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="rol">Rol</label>
            <select
              id="rol"
              name="rol"
              value={input.rol}
              aria-invalid={Boolean(fieldErrors.rol)}
              aria-describedby={fieldErrors.rol ? "rol-error" : undefined}
              onChange={(event) =>
                updateField("rol", event.target.value as RolUsuario)
              }
            >
              {ROL_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {fieldErrors.rol ? (
              <p id="rol-error" className="field-error" role="alert">
                {fieldErrors.rol}
              </p>
            ) : null}
          </div>
        </div>
      </fieldset>

      {errorMessage ? (
        <div className="form-alert form-alert-error" role="alert">
          {errorMessage}
        </div>
      ) : null}

      {successMessage ? (
        <div
          className={
            correoEnviado
              ? "form-alert form-alert-success"
              : "form-alert form-alert-error"
          }
          role="status"
        >
          {successMessage}
        </div>
      ) : null}

      <div className="admin-form-actions">
        <button
          type="submit"
          className="primary-btn"
          disabled={isSubmitting}
          aria-disabled={isSubmitting}
        >
          {isSubmitting ? "Creando usuario..." : "Crear usuario"}
        </button>
        {isSubmitting ? (
          <p className="admin-form-loading-hint">
            Enviando credenciales por correo...
          </p>
        ) : null}
      </div>
    </form>
  );
}
