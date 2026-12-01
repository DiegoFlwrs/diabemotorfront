export type PacienteListItem = {
  id: string;
  tipoDocumento: string;
  numeroDocumento: string;
  apePaterno: string | null;
  apeMaterno: string | null;
  nombres: string;
  sexo: "M" | "F" | null;
  fechaNacimiento: string | null;
  historiaClinica: string | null;
  seguro: string | null;
  email: string | null;
  telefono: string | null;
  proximoControl: string | null;
  establecimiento: { id: string; nombre: string } | null;
};

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type PacientesListResponse = {
  data: PacienteListItem[];
  meta: PaginationMeta;
};

export type PacienteDetalle = PacienteListItem & {
  direccion: string | null;
  distrito: string | null;
  provincia: string | null;
  establecimiento: {
    id: string;
    nombre: string;
    red: string;
    utes: string | null;
    distrito: string | null;
    provincia: string | null;
  } | null;
  atenciones: Array<{
    id: string;
    fechaAtencion: string;
    tipoAtencion: string | null;
    servicioEspecialidad: string | null;
    diagnosticoCodigo: string | null;
    diagnosticoDescripcion: string | null;
    profesional: string | null;
    fuente: string;
  }>;
  seguimientos: Array<{
    id: string;
    fechaControl: string;
    glucosaAyunas: string | null;
    glucosaPost: string | null;
    hba1c: string | null;
    peso: string | null;
    talla: string | null;
    imc: string | null;
    presionSistolica: number | null;
    presionDiastolica: number | null;
    enMeta: boolean | null;
    observaciones: string | null;
  }>;
};
