"use client";

import { useState, useTransition } from "react";
import { prepararCorreoMasivoAction } from "@/features/alertas/actions/correo-masivo.action";

type AlertasCorreoFormProps = {
  pacienteIds: string[];
};

export function AlertasCorreoForm({ pacienteIds }: AlertasCorreoFormProps) {
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (pacienteIds.length === 0) {
    return null;
  }

  return (
    <div className="correo-box">
      <button
        type="button"
        className="primary-btn"
        disabled={isPending}
        onClick={() => {
          setMessage(null);
          startTransition(async () => {
            const result = await prepararCorreoMasivoAction(pacienteIds);
            setMessage(result.message);
          });
        }}
      >
        {isPending
          ? "Preparando..."
          : `Preparar correo masivo (${pacienteIds.length})`}
      </button>
      {message ? <p className="form-hint">{message}</p> : null}
    </div>
  );
}
