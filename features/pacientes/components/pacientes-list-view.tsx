import { PacientesPagination } from "@/features/pacientes/components/pacientes-pagination";
import { PacientesSearch } from "@/features/pacientes/components/pacientes-search";
import { PacientesTable } from "@/features/pacientes/components/pacientes-table";
import type { PacientesListResponse } from "@/features/pacientes/types/pacientes.types";

type PacientesListViewProps = {
  result: PacientesListResponse;
  q?: string;
};

export function PacientesListView({ result, q }: PacientesListViewProps) {
  return (
    <section className="panel">
      <header className="panel-header">
        <div>
          <h2>Pacientes</h2>
          <p>Consulta paginada desde el servidor para evitar cargas masivas.</p>
        </div>
      </header>

      <PacientesSearch q={q} limit={result.meta.limit} />
      <PacientesTable pacientes={result.data} />
      <PacientesPagination meta={result.meta} q={q} />
    </section>
  );
}
