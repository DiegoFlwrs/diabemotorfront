import { PacientesListView } from "@/features/pacientes/components/pacientes-list-view";
import { listPacientes } from "@/features/pacientes/services/pacientes.service";
import { resolvePageSize } from "@/features/shared/constants/pagination";

type PacientesContentProps = {
  searchParams: Promise<{ page?: string; q?: string; limit?: string }>;
};

export async function PacientesContent({
  searchParams,
}: PacientesContentProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page ?? "1") || 1);
  const limit = resolvePageSize(params.limit);
  const q = params.q?.trim() ?? "";

  const result = await listPacientes({ page, limit, q });

  return <PacientesListView result={result} q={q} />;
}
