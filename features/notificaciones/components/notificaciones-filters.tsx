"use client";

import { useRouter } from "next/navigation";
import type { ContactoFiltro } from "@/features/notificaciones/types/notificaciones.types";

const FILTERS: { value: ContactoFiltro; label: string }[] = [
  { value: "TODOS", label: "Todos con contacto" },
  { value: "CORREO", label: "Con correo" },
  { value: "CELULAR", label: "Con celular" },
  { value: "AMBOS", label: "Con ambos" },
];

type NotificacionesFiltersProps = {
  contacto: ContactoFiltro;
  limit: number;
};

export function NotificacionesFilters({
  contacto,
  limit,
}: NotificacionesFiltersProps) {
  const router = useRouter();

  return (
    <div className="filter-row" role="group" aria-label="Filtro de contacto">
      {FILTERS.map((filter) => {
        const active = filter.value === contacto;
        const href = `/notificaciones?contacto=${filter.value}&limit=${limit}&page=1`;

        return (
          <button
            key={filter.value}
            type="button"
            className={active ? "chip active" : "chip"}
            aria-pressed={active}
            onClick={() => router.push(href)}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
