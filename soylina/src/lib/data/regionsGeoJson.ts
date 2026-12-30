import type { GeoJSONSourceSpecification } from "maplibre-gl";
import visitedRegions from "@/lib/data/visitedRegions.json";

/**
 * Polígonos GeoJSON oficiales (IGN / GeoRef AR y provincias de España)
 * simplificados con Douglas-Peucker (~15 KB total):
 * - Provincia de Buenos Aires
 * - Ciudad Autónoma de Buenos Aires (CABA)
 * - Provincia de Entre Ríos
 * - Provincia de Barcelona (España)
 */
export const VISITED_REGIONS_GEOJSON =
  visitedRegions as GeoJSONSourceSpecification["data"];
