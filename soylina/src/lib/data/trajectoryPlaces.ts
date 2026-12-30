import { getDictionary, type Dictionary, type Locale } from "@/dictionaries";
import type {
  TrajectoryCategory,
  TrajectoryPlace,
  TrajectoryRegionKey,
} from "@/types/content";

type TrajectoryPlaceId = keyof Dictionary["defaults"]["trajectoryPlaces"];

interface TrajectoryPlaceAsset {
  id: number;
  dictKey: TrajectoryPlaceId;
  region: TrajectoryRegionKey;
  country: string;
  lat: number;
  lng: number;
  category: TrajectoryCategory;
  showsCount: number;
  periodLabel: string | null;
  mapsUrl: string | null;
}

/**
 * Datos geográficos y estructurales de trayectoria (CABA, PBA, Villa Gesell,
 * Entre Ríos y Barcelona). Todos los textos visibles viven en `src/dictionaries/*.json`.
 */
const TRAJECTORY_PLACE_ASSETS: TrajectoryPlaceAsset[] = [
  // --- CABA ---
  {
    id: 1,
    dictKey: "1",
    region: "caba",
    country: "AR",
    lat: -34.6037,
    lng: -58.3816,
    category: "evento",
    showsCount: 2,
    periodLabel: "2025 – 2026",
    mapsUrl: null,
  },
  {
    id: 2,
    dictKey: "2",
    region: "caba",
    country: "AR",
    lat: -34.6022,
    lng: -58.4648,
    category: "bar",
    showsCount: 3,
    periodLabel: "2024",
    mapsUrl: "https://maps.app.goo.gl/MDraVMxDNegZWz5LA",
  },
  {
    id: 3,
    dictKey: "3",
    region: "caba",
    country: "AR",
    lat: -34.5856,
    lng: -58.4368,
    category: "bar",
    showsCount: 1,
    periodLabel: "2025",
    mapsUrl: "https://maps.app.goo.gl/3DfFAF2RZYkkv8U79",
  },
  {
    id: 4,
    dictKey: "4",
    region: "caba",
    country: "AR",
    lat: -34.5831,
    lng: -58.4375,
    category: "banda",
    showsCount: 1,
    periodLabel: "2025",
    mapsUrl: "https://maps.app.goo.gl/hCVGhwZAxm72FNA87",
  },
  {
    id: 5,
    dictKey: "5",
    region: "caba",
    country: "AR",
    lat: -34.6095,
    lng: -58.3765,
    category: "banda",
    showsCount: 1,
    periodLabel: "2025",
    mapsUrl: "https://g.co/kgs/dRBy2HB",
  },
  {
    id: 6,
    dictKey: "6",
    region: "caba",
    country: "AR",
    lat: -34.5821,
    lng: -58.4451,
    category: "bar",
    showsCount: 1,
    periodLabel: "2025",
    mapsUrl: "https://maps.app.goo.gl/j5LTu9CZUsWVjEDw6",
  },
  {
    id: 7,
    dictKey: "7",
    region: "caba",
    country: "AR",
    lat: -34.5973,
    lng: -58.3782,
    category: "bar",
    showsCount: 1,
    periodLabel: "2024",
    mapsUrl: "https://maps.app.goo.gl/FVmuLV2m16ZDyPqP6",
  },
  {
    id: 8,
    dictKey: "8",
    region: "caba",
    country: "AR",
    lat: -34.6238,
    lng: -58.4419,
    category: "bar",
    showsCount: 1,
    periodLabel: "2025",
    mapsUrl: "https://g.co/kgs/UBGjvoC",
  },
  {
    id: 9,
    dictKey: "9",
    region: "caba",
    country: "AR",
    lat: -34.5973,
    lng: -58.4418,
    category: "bar",
    showsCount: 1,
    periodLabel: "2024",
    mapsUrl: "https://maps.app.goo.gl/gFpda1e5SNspsgFx9",
  },
  {
    id: 10,
    dictKey: "10",
    region: "caba",
    country: "AR",
    lat: -34.5855,
    lng: -58.4312,
    category: "bar",
    showsCount: 1,
    periodLabel: "2024",
    mapsUrl: "https://maps.app.goo.gl/NJUTRDzEpYucaFXEA",
  },
  {
    id: 11,
    dictKey: "11",
    region: "caba",
    country: "AR",
    lat: -34.5882,
    lng: -58.4426,
    category: "bar",
    showsCount: 1,
    periodLabel: "2024",
    mapsUrl: "https://maps.app.goo.gl/Ggf23CQXggGcVF5g6",
  },
  {
    id: 12,
    dictKey: "12",
    region: "caba",
    country: "AR",
    lat: -34.591,
    lng: -58.4265,
    category: "evento",
    showsCount: 1,
    periodLabel: "2024",
    mapsUrl: "https://maps.app.goo.gl/1QQtqch5PXttAe8WA",
  },
  {
    id: 13,
    dictKey: "13",
    region: "caba",
    country: "AR",
    lat: -34.6041,
    lng: -58.3855,
    category: "calle",
    showsCount: 1,
    periodLabel: null,
    mapsUrl: null,
  },
  {
    id: 14,
    dictKey: "14",
    region: "caba",
    country: "AR",
    lat: -34.6227,
    lng: -58.3821,
    category: "tv",
    showsCount: 1,
    periodLabel: null,
    mapsUrl: null,
  },

  // --- Provincia de Buenos Aires (GBA + Costa Atlántica) ---
  {
    id: 15,
    dictKey: "15",
    region: "buenos-aires",
    country: "AR",
    lat: -34.6054,
    lng: -58.5644,
    category: "festival",
    showsCount: 1,
    periodLabel: "2024",
    mapsUrl: "https://maps.app.goo.gl/D1cnW5fRD7s6PatG7",
  },
  {
    id: 16,
    dictKey: "16",
    region: "buenos-aires",
    country: "AR",
    lat: -34.6828,
    lng: -58.3422,
    category: "banda",
    showsCount: 1,
    periodLabel: "2024",
    mapsUrl: "https://maps.app.goo.gl/Nrsws1q4F2sUZe769",
  },
  {
    id: 17,
    dictKey: "17",
    region: "buenos-aires",
    country: "AR",
    lat: -34.5426,
    lng: -58.7115,
    category: "bar",
    showsCount: 1,
    periodLabel: "2025",
    mapsUrl: "https://maps.app.goo.gl/WHiNj4WsYrHqBMRF9",
  },
  {
    id: 18,
    dictKey: "18",
    region: "buenos-aires",
    country: "AR",
    lat: -34.4924,
    lng: -58.5135,
    category: "tv",
    showsCount: 1,
    periodLabel: null,
    mapsUrl: null,
  },
  {
    id: 19,
    dictKey: "19",
    region: "buenos-aires",
    country: "AR",
    lat: -37.2512,
    lng: -56.9685,
    category: "bar",
    showsCount: 1,
    periodLabel: "2026",
    mapsUrl: "https://maps.app.goo.gl/mLdELekFGi7dEVft6?g_st=aw",
  },
  {
    id: 20,
    dictKey: "20",
    region: "buenos-aires",
    country: "AR",
    lat: -37.2419,
    lng: -56.9612,
    category: "bar",
    showsCount: 1,
    periodLabel: "2026",
    mapsUrl: "https://maps.app.goo.gl/EMyiA4hC4WxxXKA16?g_st=aw",
  },
  {
    id: 21,
    dictKey: "21",
    region: "buenos-aires",
    country: "AR",
    lat: -37.2624,
    lng: -56.9735,
    category: "bar",
    showsCount: 1,
    periodLabel: "2026",
    mapsUrl: "https://maps.app.goo.gl/QjqX2bcK48Avg9eT6",
  },
  {
    id: 22,
    dictKey: "22",
    region: "buenos-aires",
    country: "AR",
    lat: -37.258,
    lng: -56.9756,
    category: "bar",
    showsCount: 1,
    periodLabel: "2026",
    mapsUrl: "https://maps.app.goo.gl/i7eYWArQvU4LWEEF6",
  },

  // --- Entre Ríos ---
  {
    id: 23,
    dictKey: "23",
    region: "entre-rios",
    country: "AR",
    lat: -32.0589,
    lng: -59.22,
    category: "evento",
    showsCount: 1,
    periodLabel: null,
    mapsUrl: null,
  },

  // --- Barcelona, España ---
  {
    id: 24,
    dictKey: "24",
    region: "barcelona",
    country: "ES",
    lat: 41.3851,
    lng: 2.1734,
    category: "calle",
    showsCount: 1,
    periodLabel: null,
    mapsUrl: null,
  },
];

export function getDefaultTrajectoryPlaces(
  dictOrLocale?: Dictionary | Locale
): TrajectoryPlace[] {
  const dict =
    typeof dictOrLocale === "object"
      ? dictOrLocale
      : getDictionary(dictOrLocale);

  return TRAJECTORY_PLACE_ASSETS.map((asset) => {
    const copy = dict.defaults.trajectoryPlaces[asset.dictKey];
    return {
      id: asset.id,
      name: copy.name,
      locationLabel: copy.locationLabel,
      region: asset.region,
      country: asset.country,
      lat: asset.lat,
      lng: asset.lng,
      category: asset.category,
      showsCount: asset.showsCount,
      periodLabel: asset.periodLabel,
      note: copy.note,
      mapsUrl: asset.mapsUrl,
    };
  });
}
