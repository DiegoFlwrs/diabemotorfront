type PacientesSearchProps = {
  q?: string;
  limit?: number;
};

export function PacientesSearch({ q = "", limit = 5 }: PacientesSearchProps) {
  return (
    <form className="search-form" action="/pacientes" method="get">
      <input type="hidden" name="limit" value={limit} />
      <label htmlFor="q">Buscar paciente</label>
      <div className="search-row">
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={q}
          placeholder="DNI, historia clínica o nombre"
        />
        <button type="submit">Buscar</button>
      </div>
    </form>
  );
}
