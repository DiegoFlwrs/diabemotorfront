import { CreateUsuarioForm } from "@/features/administrativo/components/create-usuario-form";

export function AdministrativoView() {
  return (
    <section className="panel">
      <header className="panel-header">
        <div>
          <h2>Administrativo</h2>
          <p>Alta de usuarios institucionales y asignación de roles.</p>
        </div>
      </header>

      <CreateUsuarioForm />
    </section>
  );
}
