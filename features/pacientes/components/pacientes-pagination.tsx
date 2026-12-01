import { DataPagination } from "@/features/shared/components/data-pagination";
import type { PaginationMeta } from "@/features/pacientes/types/pacientes.types";

type PacientesPaginationProps = {
  meta: PaginationMeta;
  q?: string;
};

export function PacientesPagination({ meta, q }: PacientesPaginationProps) {
  return (
    <DataPagination
      page={meta.page}
      limit={meta.limit}
      total={meta.total}
      totalPages={meta.totalPages}
      basePath="/pacientes"
      query={{ q }}
    />
  );
}
