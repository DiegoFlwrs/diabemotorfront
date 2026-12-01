export function nombreCompleto(paciente: {
  apePaterno?: string | null;
  apeMaterno?: string | null;
  nombres: string;
}): string {
  return [paciente.apePaterno, paciente.apeMaterno, paciente.nombres]
    .filter(Boolean)
    .join(" ");
}

export function formatDate(value?: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("es-PE");
}

export function formatDateTime(value?: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("es-PE", {
    dateStyle: "short",
    timeStyle: "short",
  });
}
