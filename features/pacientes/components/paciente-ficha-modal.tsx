"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { PacienteFichaBody } from "@/features/pacientes/components/paciente-ficha-body";
import { getPacienteByIdClient } from "@/features/pacientes/services/pacientes-client.service";
import type { PacienteDetalle } from "@/features/pacientes/types/pacientes.types";
import {
  Bone,
  ModuleSkeletonFrame,
  TableSkeletonRows,
} from "@/features/shared/components/ui-skeleton";

function FichaModalSkeleton() {
  return (
    <ModuleSkeletonFrame label="Cargando ficha...">
      <div className="skel-panel">
        <Bone className="skel-title" />
        <Bone className="skel-subtitle" />
        <div className="ficha-grid" style={{ marginTop: "1rem" }}>
          <article className="skel-ficha-card">
            <Bone className="skel-line skel-line-md" />
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="skel-detail-row">
                <Bone className="skel-line skel-line-sm" />
                <Bone className="skel-line skel-line-md" />
              </div>
            ))}
          </article>
          <article className="skel-ficha-card">
            <Bone className="skel-line skel-line-md" />
            <TableSkeletonRows rows={3} cols={4} />
          </article>
        </div>
      </div>
    </ModuleSkeletonFrame>
  );
}

type PacienteFichaModalProps = {
  pacienteId: string | null;
  onClose: () => void;
};

export function PacienteFichaModal({
  pacienteId,
  onClose,
}: PacienteFichaModalProps) {
  const [mounted, setMounted] = useState(false);
  const [paciente, setPaciente] = useState<PacienteDetalle | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!pacienteId) {
      setPaciente(null);
      setError(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setPaciente(null);

    getPacienteByIdClient(pacienteId)
      .then((data) => {
        if (!cancelled) setPaciente(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudo cargar la ficha del paciente.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [pacienteId]);

  useEffect(() => {
    if (!pacienteId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [pacienteId]);

  if (!pacienteId || !mounted) return null;

  return createPortal(
    <div className="ficha-modal-root" role="presentation">
      <div className="ficha-modal-backdrop" aria-hidden="true" />
      <div
        className="ficha-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ficha-modal-title"
      >
        <div className="ficha-modal-toolbar">
          <h2 id="ficha-modal-title">Ficha del paciente</h2>
          <button
            type="button"
            className="ficha-modal-close"
            onClick={onClose}
            aria-label="Cerrar ficha"
            title="Cerrar"
          >
            ×
          </button>
        </div>

        <div className="ficha-modal-content">
          {loading ? <FichaModalSkeleton /> : null}
          {!loading && error ? (
            <div className="empty-state">{error}</div>
          ) : null}
          {!loading && !error && paciente ? (
            <PacienteFichaBody paciente={paciente} />
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}
