import { Suspense } from "react";
import { PacienteFichaSkeleton } from "@/features/pacientes/components/paciente-ficha-skeleton";
import { PacienteDetalleContent } from "./paciente-detalle-content";

type PacienteDetallePageProps = {
  params: Promise<{ id: string }>;
};

export default function PacienteDetallePage({
  params,
}: PacienteDetallePageProps) {
  return (
    <Suspense fallback={<PacienteFichaSkeleton />}>
      <PacienteDetalleContent params={params} />
    </Suspense>
  );
}
