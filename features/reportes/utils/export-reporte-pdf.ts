import { jsPDF } from "jspdf";
import type { ReporteEpidemiologico } from "@/features/reportes/types/reportes.types";

const MARGIN = 16;
const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const LINE = 5.6;
const BRAND = { r: 11, g: 61, b: 110 };
const MUTED = { r: 90, g: 113, b: 140 };

const DEFINICION_LABELS: Record<string, string> = {
  casosNuevos: "Casos nuevos",
  activosPeriodo: "Activos en el periodo",
  critico: "Crítico",
  atrasado: "Atrasado",
};

function ensureSpace(doc: jsPDF, y: number, needed: number): number {
  if (y + needed <= PAGE_HEIGHT - MARGIN - 6) return y;
  doc.addPage();
  return MARGIN;
}

/** Helvetica no soporta bien símbolos unicode (p. ej. ≥) y desordena el texto. */
function sanitizePdfText(text: string): string {
  return text
    .replaceAll("≥", ">=")
    .replaceAll("≤", "<=")
    .replaceAll("–", "-")
    .replaceAll("—", "-")
    .replaceAll("·", "-")
    .replaceAll("“", '"')
    .replaceAll("”", '"')
    .replaceAll("‘", "'")
    .replaceAll("’", "'")
    .normalize("NFC");
}

function writeWrapped(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight = LINE,
): number {
  const safeText = sanitizePdfText(text);
  const lines = doc.splitTextToSize(safeText, maxWidth) as string[];
  for (const line of lines) {
    y = ensureSpace(doc, y, lineHeight + 1);
    doc.text(line, x, y);
    y += lineHeight;
  }
  return y;
}

function sectionTitle(doc: jsPDF, title: string, y: number): number {
  y = ensureSpace(doc, y, 14);
  y += 4;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(BRAND.r, BRAND.g, BRAND.b);
  doc.text(title, MARGIN, y);
  y += 8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(15, 39, 68);
  return y;
}

function drawWarningBox(doc: jsPDF, warnings: string[], y: number): number {
  if (warnings.length === 0) return y;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  const lineHeight = 4.4;
  const paddingX = 4;
  const paddingY = 4;
  const maxTextWidth = CONTENT_WIDTH - paddingX * 2;

  const allLines: string[] = [];
  for (const warning of warnings) {
    const wrapped = doc.splitTextToSize(
      sanitizePdfText(`• ${warning}`),
      maxTextWidth,
    ) as string[];
    allLines.push(...wrapped);
  }

  const boxHeight = paddingY * 2 + allLines.length * lineHeight + 1;
  y = ensureSpace(doc, y, boxHeight + 8);

  const boxTop = y;
  doc.setFillColor(255, 232, 230);
  doc.roundedRect(MARGIN, boxTop, CONTENT_WIDTH, boxHeight, 2, 2, "F");

  doc.setTextColor(192, 57, 43);
  let textY = boxTop + paddingY + 3.2;
  for (const line of allLines) {
    doc.text(line, MARGIN + paddingX, textY);
    textY += lineHeight;
  }

  doc.setTextColor(15, 39, 68);
  doc.setFontSize(10);
  return boxTop + boxHeight + 8;
}

function drawBars(
  doc: jsPDF,
  title: string,
  data: Array<{ clave: string; total: number }>,
  y: number,
): number {
  y = sectionTitle(doc, title, y);
  if (data.length === 0) {
    doc.setTextColor(MUTED.r, MUTED.g, MUTED.b);
    y = writeWrapped(doc, "Sin datos para este gráfico.", MARGIN, y, CONTENT_WIDTH);
    doc.setTextColor(15, 39, 68);
    return y + 5;
  }

  const max = Math.max(...data.map((item) => item.total), 1);
  const barMaxWidth = CONTENT_WIDTH - 55;

  for (const item of data.slice(0, 10)) {
    y = ensureSpace(doc, y, 11);
    doc.setFontSize(9);
    doc.setTextColor(BRAND.r, BRAND.g, BRAND.b);
    doc.text(sanitizePdfText(item.clave).slice(0, 28), MARGIN, y);
    doc.setTextColor(MUTED.r, MUTED.g, MUTED.b);
    doc.text(item.total.toLocaleString("es-PE"), PAGE_WIDTH - MARGIN, y, {
      align: "right",
    });
    y += 2.5;
    const width = Math.max(2, (item.total / max) * barMaxWidth);
    doc.setFillColor(26, 111, 181);
    doc.roundedRect(MARGIN, y, width, 3.2, 0.8, 0.8, "F");
    y += 8;
  }

  doc.setTextColor(15, 39, 68);
  doc.setFontSize(10);
  return y + 4;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

export function downloadReportePdf(reporte: ReporteEpidemiologico) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const { meta, indicadores, tendencias, criticosYRiesgo } = reporte;
  let y = MARGIN;

  doc.setFillColor(BRAND.r, BRAND.g, BRAND.b);
  doc.rect(0, 0, PAGE_WIDTH, 28, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("DiabeMonitor", MARGIN, 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("Red de Salud de Trujillo · Reporte epidemiológico DM2", MARGIN, 19);

  y = 38;
  doc.setTextColor(BRAND.r, BRAND.g, BRAND.b);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  y = writeWrapped(doc, meta.titulo, MARGIN, y, CONTENT_WIDTH, 6.2);
  y += 5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(MUTED.r, MUTED.g, MUTED.b);
  const generado = new Date(meta.generadoEn).toLocaleString("es-PE");
  y = writeWrapped(
    doc,
    `Generado: ${generado}`,
    MARGIN,
    y,
    CONTENT_WIDTH,
    4.8,
  );
  y = writeWrapped(
    doc,
    `Periodo: ${meta.filtrosAplicados.periodo}   ·   Sexo: ${meta.filtrosAplicados.sexo}   ·   Edad: ${meta.filtrosAplicados.grupoEtario}${meta.filtrosAplicados.distrito ? `   ·   Distrito: ${meta.filtrosAplicados.distrito}` : ""}`,
    MARGIN,
    y,
    CONTENT_WIDTH,
    4.8,
  );
  y += 7;

  y = drawWarningBox(doc, meta.advertencias, y);

  y = sectionTitle(doc, "A. Resumen ejecutivo", y);
  for (const p of reporte.resumenEjecutivo.paragrafos) {
    y = writeWrapped(doc, p, MARGIN, y, CONTENT_WIDTH);
    y += 3;
  }
  y += 1;
  for (const h of reporte.resumenEjecutivo.hallazgos) {
    y = writeWrapped(doc, `• ${h}`, MARGIN, y, CONTENT_WIDTH);
    y += 1.5;
  }
  y += 5;

  y = sectionTitle(doc, "B. Indicadores epidemiológicos", y);
  const cards = [
    `Total pacientes: ${indicadores.totalPacientes.toLocaleString("es-PE")}`,
    `Casos nuevos: ${indicadores.casosNuevos.toLocaleString("es-PE")}`,
    `Críticos: ${indicadores.criticos.toLocaleString("es-PE")}`,
    `Atrasados: ${indicadores.atrasados.toLocaleString("es-PE")}`,
    `Citas pendientes: ${indicadores.citasPendientes.toLocaleString("es-PE")}`,
    `Seguimiento actualizado: ${
      indicadores.porcentajeSeguimientoActualizado == null
        ? "N/D"
        : `${indicadores.porcentajeSeguimientoActualizado}%`
    }`,
  ];
  for (const card of cards) {
    y = writeWrapped(doc, `• ${card}`, MARGIN, y, CONTENT_WIDTH);
    y += 1.2;
  }
  y += 5;

  y = sectionTitle(doc, "C. Análisis de tendencias", y);
  y = drawBars(doc, "Distribución por sexo", tendencias.porSexo, y);
  y = drawBars(doc, "Distribución por grupo etario", tendencias.porEdad, y);
  y = drawBars(doc, "Distribución geográfica", tendencias.porDistrito, y);
  y = drawBars(doc, "Nivel de riesgo operativo", tendencias.porRiesgo, y);

  if (tendencias.mensual.length > 0) {
    y = sectionTitle(doc, "Evolución mensual (pacientes atendidos)", y);
    for (const item of tendencias.mensual) {
      y = writeWrapped(
        doc,
        `• ${item.label}: ${item.pacientes.toLocaleString("es-PE")} pacientes · ${item.atenciones.toLocaleString("es-PE")} atenciones`,
        MARGIN,
        y,
        CONTENT_WIDTH,
      );
      y += 1.2;
    }
    y += 4;
  }

  y = sectionTitle(doc, "D. Casos críticos y factores de riesgo", y);
  y = writeWrapped(
    doc,
    `Pacientes en riesgo operativo (crítico + atrasado): ${criticosYRiesgo.totalAltoRiesgo.toLocaleString("es-PE")}.`,
    MARGIN,
    y,
    CONTENT_WIDTH,
  );
  y += 2;
  if (criticosYRiesgo.grupoEtarioMayorCarga) {
    y = writeWrapped(
      doc,
      `Mayor carga etaria: ${criticosYRiesgo.grupoEtarioMayorCarga.clave} (${criticosYRiesgo.grupoEtarioMayorCarga.total.toLocaleString("es-PE")}).`,
      MARGIN,
      y,
      CONTENT_WIDTH,
    );
    y += 2;
  }
  if (criticosYRiesgo.distritoMayorCarga) {
    y = writeWrapped(
      doc,
      `Mayor carga geográfica: ${criticosYRiesgo.distritoMayorCarga.clave} (${criticosYRiesgo.distritoMayorCarga.total.toLocaleString("es-PE")}).`,
      MARGIN,
      y,
      CONTENT_WIDTH,
    );
    y += 2;
  }
  if (criticosYRiesgo.prioritarios.length > 0) {
    y += 2;
    y = writeWrapped(doc, "Pacientes prioritarios:", MARGIN, y, CONTENT_WIDTH);
    y += 2;
    for (const item of criticosYRiesgo.prioritarios) {
      y = writeWrapped(
        doc,
        `• ${item.nombreCompleto} · ${item.edad} años · ${item.distrito ?? "S/D"} · ${item.nivelRiesgo}`,
        MARGIN,
        y,
        CONTENT_WIDTH,
      );
      y += 1.2;
    }
  }
  y += 5;

  y = sectionTitle(doc, "E. Comparación con periodos anteriores", y);
  for (const item of reporte.comparaciones) {
    y = writeWrapped(doc, `• ${item}`, MARGIN, y, CONTENT_WIDTH);
    y += 2;
  }
  y += 5;

  y = sectionTitle(doc, "F. Conclusiones y recomendaciones", y);
  for (const item of reporte.conclusiones) {
    y = writeWrapped(doc, `• ${item}`, MARGIN, y, CONTENT_WIDTH);
    y += 2;
  }
  y += 6;

  y = sectionTitle(doc, "Definiciones utilizadas", y);
  for (const [key, value] of Object.entries(meta.definiciones)) {
    const label = DEFINICION_LABELS[key] ?? key;
    y = ensureSpace(doc, y, 14);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(BRAND.r, BRAND.g, BRAND.b);
    y = writeWrapped(doc, `• ${label}`, MARGIN, y, CONTENT_WIDTH, 5);
    y += 1;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(MUTED.r, MUTED.g, MUTED.b);
    y = writeWrapped(doc, value, MARGIN + 4, y, CONTENT_WIDTH - 4, 4.8);
    y += 4;
  }

  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i += 1) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(MUTED.r, MUTED.g, MUTED.b);
    doc.text(
      `DiabeMonitor · Página ${i} de ${pageCount}`,
      PAGE_WIDTH / 2,
      PAGE_HEIGHT - 8,
      { align: "center" },
    );
  }

  const fileName = `reporte-dm2-${slugify(meta.filtrosAplicados.periodo)}-${slugify(meta.filtrosAplicados.distrito ?? "red")}.pdf`;
  doc.save(fileName);
}
