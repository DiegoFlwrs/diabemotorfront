export type SexoFiltro = "M" | "F" | "AMBOS";
export type GrupoEtario =
  | "18-29"
  | "30-44"
  | "45-59"
  | "60+"
  | "PERSONALIZADO";

export type ReportesFiltrosOpciones = {
  distritos: Array<{ value: string; total: number }>;
  periodos: Array<{ anio: number; mes: number; label: string; total: number }>;
  sexos: Array<{ value: string; total: number }>;
  gruposEtarios: Array<{ value: string; label: string }>;
};

export type GenerateReporteInput = {
  distrito?: string;
  anioInicio: number;
  mesInicio: number;
  anioFin: number;
  mesFin: number;
  sexo: SexoFiltro;
  grupoEtario?: GrupoEtario;
  edadMin?: number;
  edadMax?: number;
};

export type SerieItem = {
  clave: string;
  total: number;
  criticos?: number;
  atrasados?: number;
};

export type TendenciaMensualItem = {
  label: string;
  anio: number;
  mes: number;
  pacientes: number;
  atenciones: number;
};

export type ReporteEpidemiologico = {
  meta: {
    titulo: string;
    generadoEn: string;
    filtrosAplicados: {
      distrito: string | null;
      periodo: string;
      sexo: SexoFiltro;
      grupoEtario: string;
      edadMin: number | null;
      edadMax: number | null;
    };
    definiciones: Record<string, string>;
    advertencias: string[];
  };
  resumenEjecutivo: {
    paragrafos: string[];
    hallazgos: string[];
  };
  indicadores: {
    totalPacientes: number;
    casosNuevos: number;
    activosPeriodo: number;
    criticos: number;
    atrasados: number;
    proximos: number;
    citasPendientes: number;
    seguimientoActualizado: number;
    porcentajeSeguimientoActualizado: number | null;
    variacionCasosNuevosPct: number | null;
    variacionCriticosPct: number | null;
    variacionAtrasadosPct: number | null;
  };
  tendencias: {
    mensual: TendenciaMensualItem[];
    porSexo: SerieItem[];
    porEdad: SerieItem[];
    porDistrito: SerieItem[];
    porRiesgo: SerieItem[];
  };
  criticosYRiesgo: {
    totalAltoRiesgo: number;
    criticos: number;
    atrasados: number;
    variacionCriticosPct: number | null;
    grupoEtarioMayorCarga: SerieItem | null;
    distritoMayorCarga: SerieItem | null;
    prioritarios: Array<{
      id: string;
      nombreCompleto: string;
      distrito: string | null;
      nivelRiesgo: string;
      edad: number;
    }>;
  };
  comparaciones: string[];
  conclusiones: string[];
};
