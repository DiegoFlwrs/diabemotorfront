export type ContactoFiltro = "TODOS" | "CORREO" | "CELULAR" | "AMBOS";
export type CanalEnvio = "CORREO" | "SMS" | "AMBOS";

export type NotificacionCanales = {
  correo: boolean;
  sms: boolean;
  ambos: boolean;
};

export type NotificacionItem = {
  id: string;
  nombreCompleto: string;
  numeroDocumento: string;
  historiaClinica: string | null;
  email: string | null;
  telefono: string | null;
  proximoControl: string | null;
  establecimiento: {
    id: string;
    nombre: string;
    distrito: string | null;
    provincia: string | null;
    utes: string | null;
  } | null;
  mapsUrl: string;
  canales: NotificacionCanales;
};

export type NotificacionesListResponse = {
  data: NotificacionItem[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    ventanaDias: number;
    desde: string;
    hasta: string;
  };
};

export type EnvioMasivoResult = {
  canal: CanalEnvio;
  solicitados: number;
  procesados: number;
  enviadosCorreo: number;
  enviadosSms: number;
  omitidos: number;
  resultados: Array<{
    pacienteId: string;
    nombreCompleto: string;
    correoEnviado: boolean;
    smsEnviado: boolean;
    errores: string[];
  }>;
};

export type EnvioMasivoActionResult =
  | { success: true; data: EnvioMasivoResult; message: string }
  | { success: false; message: string };
