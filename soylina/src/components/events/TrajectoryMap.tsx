"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { IconMapPin } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type { TrajectoryPlace, TrajectoryRegionKey } from "@/types/content";
import { VISITED_REGIONS_GEOJSON } from "@/lib/data/regionsGeoJson";
import { isSafeHttpUrl } from "@/lib/url";

interface TrajectoryMapProps {
  places: TrajectoryPlace[];
  dict: Dictionary["events"]["map"];
}

type PresetId =
  | "caba"
  | "gesell"
  | "entreRios"
  | "barcelona"
  | "argentina"
  | "world";

const MAP_PRESETS: Record<
  PresetId,
  { center: [number, number]; zoom: number; filterRegion?: TrajectoryRegionKey }
> = {
  caba: { center: [-58.47, -34.58], zoom: 10.3, filterRegion: "caba" },
  gesell: { center: [-56.97, -37.255], zoom: 13.0, filterRegion: "buenos-aires" },
  entreRios: { center: [-59.1, -32.1], zoom: 6.8, filterRegion: "entre-rios" },
  barcelona: { center: [2.1734, 41.3851], zoom: 11.2, filterRegion: "barcelona" },
  argentina: { center: [-59.5, -35.2], zoom: 5.0 },
  world: { center: [-28, 6], zoom: 1.7 },
};

/**
 * Estilo vectorial oscuro oficial de OpenFreeMap (100% gratuito, open-source y sin API key).
 */
const OPENFREEMAP_DARK_STYLE = "https://tiles.openfreemap.org/styles/dark";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export default function TrajectoryMap({ places, dict }: TrajectoryMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapFrameRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const popupRef = useRef<maplibregl.Popup | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);

  const [activePreset, setActivePreset] = useState<PresetId>("argentina");
  const [selectedPlaceId, setSelectedPlaceId] = useState<number | null>(null);
  const [mapError, setMapError] = useState(false);

  const openPlacePopup = (place: TrajectoryPlace) => {
    const map = mapRef.current;
    if (!map) return;

    popupRef.current?.remove();

    const categoryLabel = dict.categories[place.category];
    const showsText =
      place.showsCount > 1
        ? `${place.showsCount} ${dict.showsCountPlural}`
        : `1 ${dict.showsCountSingular}`;

    const metaParts = [categoryLabel, showsText, place.periodLabel].filter(Boolean);

    const safeMapsUrl = isSafeHttpUrl(place.mapsUrl) ? place.mapsUrl : null;

    const html = `
      <div style="min-width:190px;max-width:250px;font-family:inherit;">
        <p style="font-size:10px;text-transform:uppercase;letter-spacing:0.16em;color:#DF6E2C;margin:0 0 4px;">
          ${escapeHtml(metaParts.join(" · "))}
        </p>
        <p style="font-size:15px;font-weight:600;color:#EAC5A8;margin:0 0 3px;">
          ${escapeHtml(place.name)}
        </p>
        <p style="font-size:12px;color:rgba(243,230,218,0.75);margin:0;">
          ${escapeHtml(place.locationLabel)}
        </p>
        ${
          place.note
            ? `<p style="font-size:12px;color:rgba(243,230,218,0.65);margin:6px 0 0;">${escapeHtml(place.note)}</p>`
            : ""
        }
        ${
          safeMapsUrl
            ? `<a href="${escapeHtml(safeMapsUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:8px;font-size:12px;color:#EAC5A8;text-decoration:underline;">${escapeHtml(dict.openMaps)} ↗</a>`
            : ""
        }
      </div>
    `;

    popupRef.current = new maplibregl.Popup({
      offset: 14,
      maxWidth: "270px",
      focusAfterOpen: false,
    })
      .setLngLat([place.lng, place.lat])
      .setHTML(html)
      .addTo(map);
  };

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Evita el fallo de empaquetado del Web Worker en Next.js 15 + Turbopack
    if (typeof window !== "undefined") {
      maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");
    }

    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: OPENFREEMAP_DARK_STYLE,
        center: MAP_PRESETS.argentina.center,
        zoom: MAP_PRESETS.argentina.zoom,
        attributionControl: false,
      });
    } catch {
      setMapError(true);
      return;
    }

    map.on("error", () => {
      if (!map.isStyleLoaded()) {
        setMapError(true);
      }
    });

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "top-right"
    );
    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      "bottom-right"
    );

    map.on("load", () => {
      map.resize();

      // Regiones visitadas pintadas en bordó suave + borde naranja cálido
      map.addSource("visited-regions", {
        type: "geojson",
        data: VISITED_REGIONS_GEOJSON,
      });

      map.addLayer({
        id: "visited-regions-fill",
        type: "fill",
        source: "visited-regions",
        paint: {
          "fill-color": "#932637",
          "fill-opacity": [
            "interpolate",
            ["linear"],
            ["zoom"],
            2,
            0.36,
            9,
            0.18,
            12,
            0.06,
          ],
        },
      });

      map.addLayer({
        id: "visited-regions-outline",
        type: "line",
        source: "visited-regions",
        paint: {
          "line-color": "#DF6E2C",
          "line-width": 1.5,
          "line-opacity": [
            "interpolate",
            ["linear"],
            ["zoom"],
            2,
            0.75,
            11,
            0.4,
          ],
        },
      });
    });

    // Marcadores HTML interactivos con área táctil >= 28px (WCAG 2.5.8) + punto visual interno
    const createdMarkers = places.map((place) => {
      const wrapper = document.createElement("div");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", `${place.name} - ${place.locationLabel}`);
      btn.style.cssText =
        "display:flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;background:transparent;border:none;cursor:pointer;";

      const dot = document.createElement("span");
      dot.style.cssText =
        "display:flex;align-items:center;justify-content:center;border:2px solid #F3E6DA;border-radius:9999px;background:#DF6E2C;color:#19120E;font-size:10px;font-weight:700;box-shadow:0 2px 10px rgba(0,0,0,0.55);transition:transform 150ms ease;";
      if (place.showsCount > 1) {
        dot.style.width = "22px";
        dot.style.height = "22px";
        dot.style.background = "#932637";
        dot.style.color = "#FFF7F2";
        dot.textContent = String(place.showsCount);
      } else {
        dot.style.width = "13px";
        dot.style.height = "13px";
      }

      btn.appendChild(dot);

      btn.addEventListener("mouseenter", () => {
        dot.style.transform = "scale(1.25)";
      });
      btn.addEventListener("mouseleave", () => {
        dot.style.transform = "scale(1)";
      });
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        setSelectedPlaceId(place.id);
        map.flyTo({
          center: [place.lng, place.lat],
          zoom: Math.max(map.getZoom(), 13),
          duration: 700,
          essential: false,
        });
        openPlacePopup(place);
      });

      wrapper.appendChild(btn);

      return new maplibregl.Marker({ element: wrapper, anchor: "center" })
        .setLngLat([place.lng, place.lat])
        .addTo(map);
    });

    markersRef.current = createdMarkers;
    mapRef.current = map;

    return () => {
      popupRef.current?.remove();
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePresetClick = (presetId: PresetId) => {
    setActivePreset(presetId);
    setSelectedPlaceId(null);
    popupRef.current?.remove();

    const preset = MAP_PRESETS[presetId];
    mapRef.current?.flyTo({
      center: preset.center,
      zoom: preset.zoom,
      duration: 1000,
      essential: false,
    });
  };

  const handleSelectPlace = (place: TrajectoryPlace) => {
    setSelectedPlaceId(place.id);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      mapFrameRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
    mapRef.current?.flyTo({
      center: [place.lng, place.lat],
      zoom: 13.8,
      duration: 900,
      essential: false,
    });
    openPlacePopup(place);
  };

  const visiblePlaces = useMemo(() => {
    if (activePreset === "caba") {
      return places.filter(
        (p) =>
          p.region === "caba" ||
          (p.region === "buenos-aires" &&
            !p.locationLabel.toLowerCase().includes("gesell"))
      );
    }
    if (activePreset === "gesell") {
      return places.filter((p) =>
        p.locationLabel.toLowerCase().includes("gesell")
      );
    }
    if (activePreset === "entreRios") {
      return places.filter((p) => p.region === "entre-rios");
    }
    if (activePreset === "barcelona") {
      return places.filter((p) => p.region === "barcelona");
    }
    if (activePreset === "argentina") {
      return places.filter((p) => p.country === "AR");
    }
    return places;
  }, [activePreset, places]);

  const presetButtons: { id: PresetId; label: string }[] = [
    { id: "argentina", label: dict.presets.argentina },
    { id: "caba", label: dict.presets.caba },
    { id: "gesell", label: dict.presets.gesell },
    { id: "entreRios", label: dict.presets.entreRios },
    { id: "barcelona", label: dict.presets.barcelona },
    { id: "world", label: dict.presets.world },
  ];

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label={dict.regionsAria}
        className="flex flex-wrap gap-5 border-b border-base-content/10 text-sm"
      >
        {presetButtons.map((btn) => (
          <button
            key={btn.id}
            id={`map-tab-${btn.id}`}
            type="button"
            role="tab"
            aria-selected={activePreset === btn.id}
            aria-controls="map-places-panel"
            onClick={() => handlePresetClick(btn.id)}
            className={`-mb-px cursor-pointer border-b-2 pb-2.5 font-medium transition-colors ${
              activePreset === btn.id
                ? "border-secondary text-accent"
                : "border-transparent text-base-content/55 hover:text-base-content"
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div
        id="map-places-panel"
        role="tabpanel"
        aria-labelledby={`map-tab-${activePreset}`}
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        <div
          ref={mapFrameRef}
          className="relative h-[420px] scroll-mt-24 overflow-hidden rounded-2xl border border-base-content/10 bg-base-200 sm:h-[480px] lg:col-span-8"
        >
          <div ref={containerRef} className="h-full w-full" />
          {mapError && (
            <div className="absolute inset-0 flex items-center justify-center bg-base-200/95 p-6 text-center text-sm text-base-content/70">
              {dict.unavailable}
            </div>
          )}
        </div>

        <div className="flex max-h-[420px] flex-col rounded-2xl border border-base-content/10 bg-base-200/50 sm:max-h-[480px] lg:col-span-4">
          <div className="flex items-center justify-between border-b border-base-content/10 px-4 py-3 text-xs uppercase tracking-[0.18em] text-base-content/55">
            <span>{dict.presets[activePreset]}</span>
            <span>
              {visiblePlaces.length} {dict.placesCountSuffix}
            </span>
          </div>

          <ul className="flex-1 divide-y divide-base-content/10 overflow-y-auto px-2 py-1">
            {visiblePlaces.map((place) => {
              const isSelected = selectedPlaceId === place.id;
              return (
                <li key={place.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectPlace(place)}
                    className={`flex w-full cursor-pointer items-start gap-2.5 rounded-lg px-2.5 py-3 text-left transition-colors ${
                      isSelected
                        ? "bg-base-300/80 text-accent"
                        : "hover:bg-base-300/40"
                    }`}
                  >
                    <IconMapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-secondary"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-medium text-base-content">
                          {place.name}
                        </span>
                        {place.showsCount > 1 && (
                          <span className="shrink-0 text-[11px] font-medium text-secondary">
                            ×{place.showsCount}
                          </span>
                        )}
                      </span>
                      <span className="block truncate text-xs text-base-content/60">
                        {place.locationLabel}
                      </span>
                      <span className="mt-0.5 flex items-center gap-2 text-[11px] text-base-content/60">
                        <span>{dict.categories[place.category]}</span>
                        {place.periodLabel && <span>· {place.periodLabel}</span>}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
