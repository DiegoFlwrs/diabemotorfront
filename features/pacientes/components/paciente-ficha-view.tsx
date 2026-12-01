import { PacienteFichaBody } from "@/features/pacientes/components/paciente-ficha-body";
import type { PacienteDetalle } from "@/features/pacientes/types/pacientes.types";

type PacienteFichaViewProps = {
  paciente: PacienteDetalle;
};

export function PacienteFichaView({ paciente }: PacienteFichaViewProps) {
  return (
    <section className="panel">
      <PacienteFichaBody paciente={paciente} />
    </section>
  );
}
