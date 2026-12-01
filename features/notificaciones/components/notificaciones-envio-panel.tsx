"use client";

import { useMemo, useState, useTransition } from "react";
import { envioMasivoAction } from "@/features/notificaciones/actions/envio-masivo.action";
import type {
  CanalEnvio,
  NotificacionItem,
} from "@/features/notificaciones/types/notificaciones.types";

type NotificacionesEnvioPanelProps = {
  selectedIds: string[];
  items: NotificacionItem[];
  onClearSelection: () => void;
};

function resolveAvailableCanals(
  selected: NotificacionItem[],
): CanalEnvio[] {
  if (selected.length === 0) return [];

  const allHaveCorreo = selected.every((item) => item.canales.correo);
  const allHaveSms = selected.every((item) => item.canales.sms);

  const options: CanalEnvio[] = [];
  if (allHaveCorreo) options.push("CORREO");
  if (allHaveSms) options.push("SMS");
  if (allHaveCorreo && allHaveSms) options.push("AMBOS");
  return options;
}

export function NotificacionesEnvioPanel({
  selectedIds,
  items,
  onClearSelection,
}: NotificacionesEnvioPanelProps) {
  const [canal, setCanal] = useState<CanalEnvio | "">("");
  const [message, setMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [isPending, startTransition] = useTransition();

  const selectedItems = useMemo(
    () => items.filter((item) => selectedIds.includes(item.id)),
    [items, selectedIds],
  );

  const availableCanals = resolveAvailableCanals(selectedItems);

  if (selectedIds.length === 0) {
    return null;
  }

  return (
    <div className="notificaciones-envio-panel">
      <div className="notificaciones-envio-summary">
        <strong>{selectedIds.length}</strong> seleccionado(s)
        <button
          type="button"
          className="table-link"
          onClick={onClearSelection}
          disabled={isPending}
        >
          Limpiar
        </button>
      </div>

      <div className="notificaciones-envio-controls">
        <label htmlFor="canal-envio">Canal</label>
        <select
          id="canal-envio"
          value={canal}
          disabled={isPending || availableCanals.length === 0}
          onChange={(event) => setCanal(event.target.value as CanalEnvio | "")}
        >
          <option value="">Selecciona canal</option>
          {availableCanals.includes("CORREO") ? (
            <option value="CORREO">Solo correo</option>
          ) : null}
          {availableCanals.includes("SMS") ? (
            <option value="SMS">Solo SMS</option>
          ) : null}
          {availableCanals.includes("AMBOS") ? (
            <option value="AMBOS">Correo y SMS</option>
          ) : null}
        </select>

        <button
          type="button"
          className="primary-btn"
          disabled={isPending || !canal || availableCanals.length === 0}
          onClick={() => {
            if (!canal) return;
            setMessage(null);
            startTransition(async () => {
              const result = await envioMasivoAction({
                pacienteIds: selectedIds,
                canal,
              });
              setIsError(!result.success);
              setMessage(result.message);
              if (result.success) {
                onClearSelection();
                setCanal("");
              }
            });
          }}
        >
          {isPending ? "Enviando..." : "Envío masivo"}
        </button>
      </div>

      {availableCanals.length === 0 ? (
        <p className="form-hint">
          La selección no comparte un canal común. Filtra por correo, celular o
          ambos.
        </p>
      ) : null}

      {message ? (
        <div
          className={
            isError ? "form-alert form-alert-error" : "form-alert form-alert-success"
          }
          role="status"
        >
          {message}
        </div>
      ) : null}
    </div>
  );
}
