import { getDictionary, type Dictionary, type Locale } from "@/dictionaries";
import type {
  EventItem,
  GalleryCategory,
  GalleryItem,
  MediaEmbedItem,
  ShowService,
  SiteProfile,
  TestimonialItem,
} from "@/types/content";

/**
 * Configuración técnica no traducible (URLs, rutas de medios, teléfono, email).
 * Todos los textos visibles provienen de `src/dictionaries/*.json`.
 */
export const SITE_CONFIG = {
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://linarivero.com.ar",
  email: "info@linarivero.com.ar",
  whatsappNumber: "5491123986362",
  whatsappDisplay: "+54 9 11 2398-6362",
  developerName: "FREDI",
  developerUrl: "https://frivero.com.ar/",
  heroImage: "/pictures/carousel/carousel_1.webp",
  ogImage: "/pictures/og-lina.jpg",
  heroVideo: "/videos/homeToma1.mp4",
  heroVideoPoster: "/videos/homeToma1_poster.webp",
  aboutImage: "/pictures/Toma1.webp",
  bandImage: "/pictures/qnq.webp",
  logoLight: "/pictures/logolight.png",
  linksVideo: "/videos/lina_portada.mp4",
  linksVideoPoster: "/videos/lina_portada_poster.webp",
  latestVideoUrl: "https://www.youtube.com/watch?v=JwG6TX8m9eg",
  laVozVideoUrl: "https://www.youtube.com/watch?v=uHEmJzp-I1U",
  spotifyEmbedUrl:
    "https://open.spotify.com/embed/artist/3binED05LZgUfuz7ODLCMX?utm_source=generator&theme=0",
  socialLinks: {
    instagram: "https://www.instagram.com/_linarivero/",
    instagramDm: "https://ig.me/m/_linarivero",
    youtube: "https://www.youtube.com/@_linarivero",
    youtubeBand: "https://www.youtube.com/@quenosqueda",
    tiktok: "https://www.tiktok.com/@_linarivero",
    spotifySolo: "https://open.spotify.com/artist/3binED05LZgUfuz7ODLCMX",
    spotifyBand: "https://open.spotify.com/search/Que%20Nos%20Queda",
    mercadopago: "https://link.mercadopago.com.ar/linarivero",
  },
} as const;

const SERVICE_IMAGES = [
  "/pictures/galeria/evento-aire-libre.webp",
  "/pictures/galeria/en-vivo-duo-acustico.webp",
  "/pictures/galeria/en-vivo-piano-intimo.webp",
];

const GALLERY_ASSETS: {
  src: string;
  category: GalleryCategory;
  onHome: boolean;
}[] = [
  { src: "/pictures/galeria/evento-aire-libre.webp", category: "eventos", onHome: true },
  { src: "/pictures/galeria/en-vivo-duo-acustico.webp", category: "en-vivo", onHome: true },
  { src: "/pictures/galeria/en-vivo-piano-duo.webp", category: "en-vivo", onHome: true },
  { src: "/pictures/galeria/banda-qnq-pasaje.webp", category: "banda", onHome: true },
  { src: "/pictures/galeria/calle-corrientes-teclado.webp", category: "calle", onHome: true },
  { src: "/pictures/galeria/retrato-nocturno.webp", category: "retratos", onHome: true },
  { src: "/pictures/galeria/evento-cumpleanos.webp", category: "eventos", onHome: false },
  { src: "/pictures/galeria/en-vivo-moscu.webp", category: "en-vivo", onHome: false },
  { src: "/pictures/galeria/en-vivo-escenario-luces.webp", category: "en-vivo", onHome: false },
  { src: "/pictures/galeria/en-vivo-piano-intimo.webp", category: "en-vivo", onHome: false },
  { src: "/pictures/galeria/en-vivo-duo-cantando.webp", category: "en-vivo", onHome: false },
  { src: "/pictures/galeria/en-vivo-percusion.webp", category: "en-vivo", onHome: false },
  { src: "/pictures/galeria/en-vivo-perfil-atelier.webp", category: "en-vivo", onHome: false },
  { src: "/pictures/galeria/en-vivo-exterior-guitarra.webp", category: "calle", onHome: false },
  { src: "/pictures/galeria/banda-qnq-retrato.webp", category: "banda", onHome: false },
  { src: "/pictures/galeria/calle-corrientes-obelisco-atardecer.webp", category: "calle", onHome: false },
  { src: "/pictures/galeria/retrato-guitarra-estudio.webp", category: "retratos", onHome: false },
  { src: "/pictures/galeria/retrato-ensayo-acustico.webp", category: "retratos", onHome: false },
  { src: "/pictures/galeria/retrato-videoclip-te-1.webp", category: "retratos", onHome: false },
  { src: "/pictures/galeria/retrato-videoclip-te-2.webp", category: "retratos", onHome: false },
];

const MEDIA_ASSETS: {
  platform: "youtube" | "spotify";
  url: string;
  category: MediaEmbedItem["category"];
}[] = [
  {
    platform: "youtube",
    url: "https://www.youtube.com/watch?v=JwG6TX8m9eg",
    category: "solista",
  },
  {
    platform: "youtube",
    url: "https://www.youtube.com/watch?v=3R3GrJli9V0",
    category: "tv",
  },
  {
    platform: "spotify",
    url: SITE_CONFIG.spotifyEmbedUrl,
    category: "solista",
  },
  {
    platform: "youtube",
    url: "https://www.youtube.com/watch?v=xMhXdmYQ64U",
    category: "banda",
  },
  {
    platform: "youtube",
    url: "https://www.youtube.com/watch?v=759-1RIFkLs",
    category: "banda",
  },
];

const UPCOMING_EVENT_ASSETS = [
  {
    date: "2026-12-31T21:00:00-03:00",
    picture: "/pictures/carousel/carousel_1b.webp",
  },
];

const PAST_HIGHLIGHT_ASSETS = [
  { date: "2025-12-31T21:30:00-03:00", picture: "/pictures/carousel/carousel_1b.webp" },
  { date: "2024-08-15T21:00:00-03:00", picture: "/pictures/carousel/holaguido.webp" },
  { date: "2025-10-18T21:30:00-03:00", picture: "/pictures/qnq.webp" },
];

export function getDefaultSiteProfile(
  dictOrLocale?: Dictionary | Locale
): SiteProfile {
  const dict =
    typeof dictOrLocale === "object"
      ? dictOrLocale
      : getDictionary(dictOrLocale);

  return {
    artistName: dict.defaults.profile.artistName,
    tagline: dict.defaults.profile.tagline,
    bioShort: dict.defaults.profile.bioShort,
    bioFull: dict.defaults.profile.bioFull,
    email: SITE_CONFIG.email,
    whatsappNumber: SITE_CONFIG.whatsappNumber,
    whatsappDisplay: SITE_CONFIG.whatsappDisplay,
    epkPdfUrl: null,
    socialLinks: { ...SITE_CONFIG.socialLinks },
    showTipLink: true,
  };
}

export function getDefaultServices(
  dictOrLocale?: Dictionary | Locale
): ShowService[] {
  const dict =
    typeof dictOrLocale === "object"
      ? dictOrLocale
      : getDictionary(dictOrLocale);

  return dict.defaults.services.map((item, idx) => ({
    id: idx + 1,
    slug: item.slug,
    title: item.title,
    subtitle: item.subtitle,
    description: item.description,
    idealFor: item.idealFor,
    highlights: [],
    imageUrl: SERVICE_IMAGES[idx] ?? SERVICE_IMAGES[0],
  }));
}

export function getDefaultGallery(
  dictOrLocale?: Dictionary | Locale
): GalleryItem[] {
  const dict =
    typeof dictOrLocale === "object"
      ? dictOrLocale
      : getDictionary(dictOrLocale);

  return GALLERY_ASSETS.map((asset, idx) => ({
    id: idx + 1,
    src: asset.src,
    altText: dict.defaults.galleryAlts[idx] ?? dict.defaults.fallbackGalleryAlt,
    category: asset.category,
    displayOrder: idx + 1,
    onHome: asset.onHome,
  }));
}

export function getDefaultMediaEmbeds(
  dictOrLocale?: Dictionary | Locale
): MediaEmbedItem[] {
  const dict =
    typeof dictOrLocale === "object"
      ? dictOrLocale
      : getDictionary(dictOrLocale);

  return MEDIA_ASSETS.map((asset, idx) => ({
    id: idx + 1,
    title: dict.defaults.mediaEmbeds[idx]?.title ?? "",
    subtitle: dict.defaults.mediaEmbeds[idx]?.subtitle ?? null,
    platform: asset.platform,
    url: asset.url,
    category: asset.category,
    displayOrder: idx + 1,
    isFeatured: true,
  }));
}

export function getDefaultUpcomingEvents(
  dictOrLocale?: Dictionary | Locale
): EventItem[] {
  const dict =
    typeof dictOrLocale === "object"
      ? dictOrLocale
      : getDictionary(dictOrLocale);

  const now = Date.now();
  return UPCOMING_EVENT_ASSETS.map((asset, idx) => {
    const copy = dict.defaults.upcomingEvents[idx];
    return {
      id: 201 + idx,
      title: copy?.title ?? "",
      date: asset.date,
      scheduleLabel: copy?.scheduleLabel ?? null,
      picture: asset.picture,
      locationName: copy?.locationName ?? "",
      locationLink: null,
      country: "Argentina",
      tickets: copy?.tickets ?? null,
      eventType: copy?.eventType ?? dict.defaults.fallbackEventType,
      isFeatured: true,
    };
  }).filter((evt) => new Date(evt.date).getTime() >= now);
}

export function getDefaultPastHighlights(
  dictOrLocale?: Dictionary | Locale
): EventItem[] {
  const dict =
    typeof dictOrLocale === "object"
      ? dictOrLocale
      : getDictionary(dictOrLocale);

  return PAST_HIGHLIGHT_ASSETS.map((asset, idx) => {
    const copy = dict.defaults.pastHighlights[idx];
    return {
      id: 101 + idx,
      title: copy?.title ?? "",
      date: asset.date,
      picture: asset.picture,
      locationName: copy?.locationName ?? "",
      locationLink: null,
      country: "Argentina",
      tickets: null,
      eventType: copy?.eventType ?? dict.defaults.fallbackEventType,
      isFeatured: true,
    };
  });
}

export function getDefaultTestimonials(
  dictOrLocale?: Dictionary | Locale
): TestimonialItem[] {
  const dict =
    typeof dictOrLocale === "object"
      ? dictOrLocale
      : getDictionary(dictOrLocale);

  return dict.defaults.testimonials.map((item, idx) => ({
    id: idx + 1,
    authorName: item.authorName,
    eventContext: item.eventContext,
    quote: item.quote,
  }));
}
