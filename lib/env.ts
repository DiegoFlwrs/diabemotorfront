export function getBackendUrl(): string {
  const url = process.env.URL_BACK?.trim();

  if (!url) {
    throw new Error(
      "La variable de entorno URL_BACK no está definida. Configúrala en .env.local",
    );
  }

  return url.replace(/\/$/, "");
}
