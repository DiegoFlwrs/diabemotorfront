"use client";

import { useEffect, useId, useState } from "react";
import type { PacienteDetalle } from "@/features/pacientes/types/pacientes.types";
import "leaflet/dist/leaflet.css";

type EstablecimientoMapProps = {
  establecimiento: NonNullable<PacienteDetalle["establecimiento"]>;
};

type GeoResult = {
  lat: number;
  lng: number;
  label: string;
};

function buildQuery(
  establecimiento: NonNullable<PacienteDetalle["establecimiento"]>,
) {
  return [
    establecimiento.nombre,
    establecimiento.distrito,
    establecimiento.provincia ?? "Trujillo",
    "Perú",
  ]
    .filter(Boolean)
    .join(", ");
}

export function EstablecimientoMap({
  establecimiento,
}: EstablecimientoMapProps) {
  const mapId = useId().replace(/:/g, "");
  const [geo, setGeo] = useState<GeoResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const query = buildQuery(establecimiento);

    setLoading(true);
    setError(null);
    setGeo(null);

    fetch(`/api/geocode?q=${encodeURIComponent(query)}`)
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) {
          throw new Error(
            typeof payload?.message === "string"
              ? payload.message
              : "No se pudo ubicar el establecimiento",
          );
        }
        if (!cancelled) {
          setGeo({
            lat: payload.lat,
            lng: payload.lng,
            label: payload.label,
          });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudo ubicar el establecimiento",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [establecimiento]);

  useEffect(() => {
    if (!geo) return;

    let map: import("leaflet").Map | null = null;
    let cancelled = false;

    async function mountMap() {
      const L = await import("leaflet");

      if (cancelled) return;

      const container = document.getElementById(`map-${mapId}`);
      if (!container) return;

      container.innerHTML = "";
      map = L.map(container, {
        scrollWheelZoom: false,
        zoomControl: true,
      }).setView([geo!.lat, geo!.lng], 15);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      const icon = L.divIcon({
        className: "establecimiento-marker",
        html: '<span class="establecimiento-marker-pin"></span>',
        iconSize: [28, 28],
        iconAnchor: [14, 28],
      });

      L.marker([geo!.lat, geo!.lng], { icon })
        .addTo(map)
        .bindPopup(establecimiento.nombre);

      setTimeout(() => map?.invalidateSize(), 80);
    }

    void mountMap();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [geo, mapId, establecimiento.nombre]);

  return (
    <article className="establecimiento-map-card">
      <h3>Ubicación del establecimiento</h3>
      <div className="establecimiento-map-frame">
        {loading ? (
          <div className="establecimiento-map-state">Cargando mapa...</div>
        ) : null}
        {!loading && error ? (
          <div className="establecimiento-map-state">{error}</div>
        ) : null}
        <div
          id={`map-${mapId}`}
          className="establecimiento-map-canvas"
          hidden={loading || Boolean(error)}
        />
      </div>
      <p className="establecimiento-map-caption">
        Establecimiento: <strong>{establecimiento.nombre}</strong>
        {establecimiento.distrito ? ` · ${establecimiento.distrito}` : ""}
        {establecimiento.utes ? ` · UTES ${establecimiento.utes}` : ""}
      </p>
    </article>
  );
}
