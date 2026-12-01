import { Suspense } from "react";
import { PacientesSkeleton } from "@/features/pacientes/components/pacientes-skeleton";
import { PacientesContent } from "./pacientes-content";

type PacientesPageProps = {
  searchParams: Promise<{ page?: string; q?: string; limit?: string }>;
};

export default function PacientesPage({ searchParams }: PacientesPageProps) {
  return (
    <Suspense fallback={<PacientesSkeleton />}>
      <PacientesContent searchParams={searchParams} />
    </Suspense>
  );
}
