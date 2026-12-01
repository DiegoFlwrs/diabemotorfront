import { NextResponse } from "next/server";

type NominatimResult = {
  lat: string;
  lon: string;
  display_name: string;
};

const cache = new Map<
  string,
  { lat: number; lng: number; label: string; expiresAt: number }
>();

const CACHE_TTL_MS = 1000 * 60 * 60 * 24;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();

  if (!q) {
    return NextResponse.json(
      { message: "Parámetro q requerido" },
      { status: 400 },
    );
  }

  const cacheKey = q.toLowerCase();
  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return NextResponse.json({
      lat: cached.lat,
      lng: cached.lng,
      label: cached.label,
      cached: true,
    });
  }

  try {
    const url = new URL("https://nominatim.openstreetmap.org/search");
    url.searchParams.set("q", q);
    url.searchParams.set("format", "json");
    url.searchParams.set("limit", "1");
    url.searchParams.set("countrycodes", "pe");

    const response = await fetch(url.toString(), {
      headers: {
        Accept: "application/json",
        "User-Agent": "DiabeMonitor/1.0 (Red de Salud de Trujillo)",
      },
      cache: "force-cache",
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: "No se pudo geocodificar la ubicación" },
        { status: 502 },
      );
    }

    const results = (await response.json()) as NominatimResult[];
    const first = results[0];

    if (!first) {
      return NextResponse.json(
        { message: "No se encontró la ubicación del establecimiento" },
        { status: 404 },
      );
    }

    const payload = {
      lat: Number(first.lat),
      lng: Number(first.lon),
      label: first.display_name,
      cached: false,
    };

    cache.set(cacheKey, {
      ...payload,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });

    return NextResponse.json(payload);
  } catch {
    return NextResponse.json(
      { message: "Error al consultar el servicio de mapas" },
      { status: 502 },
    );
  }
}
