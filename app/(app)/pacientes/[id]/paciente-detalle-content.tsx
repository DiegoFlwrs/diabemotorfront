import { PacienteFichaView } from "@/features/pacientes/components/paciente-ficha-view";
import { getPacienteById } from "@/features/pacientes/services/pacientes.service";
import { getErrorMessage } from "@/lib/api/errors";

type PacienteDetalleContentProps = {
  params: Promise<{ id: string }>;
};

export async function PacienteDetalleContent({
  params,
}: PacienteDetalleContentProps) {
  const { id } = await params;

  try {
    const paciente = await getPacienteById(id);
    return <PacienteFichaView paciente={paciente} />;
  } catch (error) {
    return (
      <section className="panel">
        <h2>No se pudo cargar el paciente</h2>
        <p className="muted">{getErrorMessage(error, "Error desconocido")}</p>
      </section>
    );
  }
}
