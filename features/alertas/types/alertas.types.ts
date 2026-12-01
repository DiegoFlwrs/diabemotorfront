export type TipoAlerta = "TODOS" | "CRITICO" | "ATRASADO" | "PROXIMO";

export type AlertaItem = {
  id: string;
  tipoDocumento: string;
  numeroDocumento: string;
  apePaterno: string | null;
  apeMaterno: string | null;
  nombres: string;
  nombreCompleto: string;
  email: string | null;
  telefono: string | null;
  proximoControl: string | null;
  establecimientoNombre: string | null;
  ultimaAtencion: string | null;
  ultimoControl: string | null;
  hba1c: string | null;
  glucosaAyunas: string | null;
  enMeta: boolean | null;
  tipoAlerta: Exclude<TipoAlerta, "TODOS">;
  motivo: string;
};

export type AlertasListResponse = {
  data: AlertaItem[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    tipo: TipoAlerta;
  };
};

export type AlertasResumen = {
  critico: number;
  atrasado: number;
  proximo: number;
  total: number;
  reglas: {
    hba1cCritico: number;
    glucosaAyunasCritica: number;
    diasSinControl: number;
    diasProximoControl: number;
  };
};

export type AlertaSector = {
  sector: string;
  critico: number;
  atrasado: number;
  proximo: number;
  total: number;
};

export type TendenciaMensual = {
  mes: string;
  atenciones: number;
  seguimientos: number;
};

export type DashboardPanel = {
  resumen: AlertasResumen;
  porSector: AlertaSector[];
  tendenciaMensual: TendenciaMensual[];
  prioritarios: AlertaItem[];
};
