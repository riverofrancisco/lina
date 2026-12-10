import type {
  EventItem,
  GalleryItem,
  MediaEmbedItem,
  ShowService,
  SiteProfile,
  TestimonialItem,
} from "@/types/content";

export const DEFAULT_SITE_PROFILE: SiteProfile = {
  artistName: "Lina Rivero",
  tagline: "Cantante, pianista y productora",
  bioShort:
    "Cantante, pianista y productora en Buenos Aires. Participante de La Voz Argentina y Canta Conmigo Ahora. Shows en vivo para casamientos, restaurantes y eventos privados.",
  bioFull: [
    "Cantante, pianista, autora y productora radicada en Buenos Aires. Su paso por La Voz Argentina y Canta Conmigo Ahora respalda una voz versátil y una presencia escénica pensada para emocionar en casamientos, restaurantes, cenas de Año Nuevo y eventos corporativos.",
    "Además de sus presentaciones privadas y su música cotidiana en Avenida Corrientes, publica sus propias canciones en Spotify y es pianista y vocalista de la banda Que Nos Queda.",
  ],
  email: "info@linarivero.com.ar",
  whatsappNumber: "5491123986362",
  whatsappDisplay: "+54 9 11 2398-6362",
  epkPdfUrl: null,
  socialLinks: {
    instagram: "https://www.instagram.com/_linarivero/",
    instagramDm: "https://ig.me/m/_linarivero",
    youtube: "https://www.youtube.com/@_linarivero",
    tiktok: "https://www.tiktok.com/@_linarivero",
    spotifySolo: "https://open.spotify.com/artist/3binED05LZgUfuz7ODLCMX",
    spotifyBand: "https://open.spotify.com/search/Que%20Nos%20Queda",
    mercadopago: "https://link.mercadopago.com.ar/linarivero",
  },
  showTipLink: true,
};

export const DEFAULT_SERVICES: ShowService[] = [
  {
    id: 1,
    slug: "casamientos-sociales",
    title: "Casamientos y Sociales",
    subtitle: "Ceremonia, recepción y cena",
    description:
      "Voz y piano en vivo con repertorio a medida y canciones especiales para momentos clave.",
    idealFor: "Casamientos y celebraciones privadas",
    highlights: [],
    imageUrl: "/pictures/carousel/carousel_1.webp",
  },
  {
    id: 2,
    slug: "restaurantes-corporativos",
    title: "Restaurantes y Corporativos",
    subtitle: "Cenas show, hoteles y galas",
    description:
      "Sets elegantes y curados para gastronomía destacada, cenas de Año Nuevo y eventos de marca.",
    idealFor: "Restaurantes, hoteles y empresas",
    highlights: [],
    imageUrl: "/pictures/carousel/toma1.webp",
  },
  {
    id: 3,
    slug: "show-acustico-o-banda",
    title: "Show en Vivo o Banda",
    subtitle: "Solista, acústico o Que Nos Queda",
    description:
      "Desde formato íntimo solista hasta show completo junto a su banda para escenarios y fiestas.",
    idealFor: "Escenarios, festivales y eventos privados",
    highlights: [],
    imageUrl: "/pictures/qnq.webp",
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 1,
    src: "/pictures/carousel/carousel_1.webp",
    altText: "Lina Rivero cantando en vivo",
    category: "en-vivo",
    displayOrder: 1,
    onHome: true,
  },
  {
    id: 2,
    src: "/pictures/carousel/holaguido.webp",
    altText: "Lina Rivero en Canta Conmigo Ahora",
    category: "tv",
    displayOrder: 2,
    onHome: true,
  },
  {
    id: 3,
    src: "/pictures/carousel/toma1.webp",
    altText: "Retrato escénico de Lina Rivero",
    category: "eventos",
    displayOrder: 3,
    onHome: true,
  },
  {
    id: 4,
    src: "/pictures/qnq.webp",
    altText: "Lina Rivero junto a la banda Que Nos Queda",
    category: "banda",
    displayOrder: 4,
    onHome: true,
  },
  {
    id: 5,
    src: "/pictures/carousel/corrientes.webp",
    altText: "Lina Rivero en Avenida Corrientes, Buenos Aires",
    category: "calle",
    displayOrder: 5,
    onHome: true,
  },
  {
    id: 6,
    src: "/pictures/carousel/guitarra.webp",
    altText: "Sesión acústica en vivo",
    category: "en-vivo",
    displayOrder: 6,
    onHome: true,
  },
  {
    id: 7,
    src: "/pictures/carousel/carousel_5.webp",
    altText: "Presentación nocturna en vivo",
    category: "eventos",
    displayOrder: 7,
    onHome: false,
  },
  {
    id: 8,
    src: "/pictures/carousel/lacabeza.webp",
    altText: "Sesión artística y producción musical",
    category: "en-vivo",
    displayOrder: 8,
    onHome: false,
  },
];

export const DEFAULT_MEDIA_EMBEDS: MediaEmbedItem[] = [
  {
    id: 1,
    title: "Último Videoclip Oficial",
    subtitle: "Lanzamiento propio · Autora y productora",
    platform: "youtube",
    url: "https://www.youtube.com/watch?v=JwG6TX8m9eg",
    category: "solista",
    displayOrder: 1,
    isFeatured: true,
  },
  {
    id: 2,
    title: "La Voz Argentina",
    subtitle: "Participación en televisión nacional",
    platform: "youtube",
    url: "https://www.youtube.com/watch?v=uHEmJzp-I1U",
    category: "tv",
    displayOrder: 2,
    isFeatured: true,
  },
  {
    id: 3,
    title: "Canta Conmigo Ahora",
    subtitle: "Participación en televisión nacional",
    platform: "youtube",
    url: "https://www.youtube.com/watch?v=3R3GrJli9V0",
    category: "tv",
    displayOrder: 3,
    isFeatured: true,
  },
  {
    id: 4,
    title: "Lina Rivero en Spotify",
    subtitle: "Canciones originales",
    platform: "spotify",
    url: "https://open.spotify.com/embed/artist/3binED05LZgUfuz7ODLCMX?utm_source=generator&theme=0",
    category: "solista",
    displayOrder: 4,
    isFeatured: true,
  },
];

export const DEFAULT_PAST_HIGHLIGHTS: EventItem[] = [
  {
    id: 101,
    title: "Cenas de Año Nuevo & Restaurantes",
    date: "2025-12-31T22:00:00-03:00",
    picture: "/pictures/carousel/toma1.webp",
    locationName: "Buenos Aires",
    locationLink: null,
    country: "Argentina",
    tickets: null,
    eventType: "Eventos Privados",
    isFeatured: true,
  },
  {
    id: 102,
    title: "La Voz Argentina & Canta Conmigo Ahora",
    date: "2024-08-15T21:00:00-03:00",
    picture: "/pictures/carousel/holaguido.webp",
    locationName: "Televisión Nacional",
    locationLink: null,
    country: "Argentina",
    tickets: null,
    eventType: "Televisión",
    isFeatured: true,
  },
  {
    id: 103,
    title: "Shows con Que Nos Queda",
    date: "2025-10-18T21:30:00-03:00",
    picture: "/pictures/qnq.webp",
    locationName: "Escenarios de CABA",
    locationLink: null,
    country: "Argentina",
    tickets: null,
    eventType: "Banda",
    isFeatured: true,
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    authorName: "Ceremonia y Recepción",
    eventContext: "Casamiento · Buenos Aires",
    quote:
      "Su voz emocionó a todos desde la primera canción y le dio una calidez inolvidable a la noche.",
  },
  {
    id: 2,
    authorName: "Cena de Fin de Año",
    eventContext: "Restaurante · CABA",
    quote:
      "Profesionalismo impecable y un repertorio elegante que elevó todo el salón.",
  },
  {
    id: 3,
    authorName: "Evento Corporativo",
    eventContext: "Zona Norte",
    quote:
      "Presencia, buen gusto y versatilidad, tanto en piano y voz como en temas con más energía.",
  },
];

export const BOOKING_FAQS = [
  {
    question: "¿En qué zonas trabaja Lina?",
    answer:
      "Principalmente en CABA y Gran Buenos Aires, con disponibilidad para viajar al interior coordinando con anticipación.",
  },
  {
    question: "¿Qué formatos se pueden contratar?",
    answer:
      "Solista (piano y voz o pistas), dúo acústico o banda completa junto a Que Nos Queda.",
  },
  {
    question: "¿Prepara canciones especiales a pedido?",
    answer:
      "Sí, para ceremonias o momentos especiales se pueden acordar temas con anticipación.",
  },
  {
    question: "¿Incluye equipamiento de sonido?",
    answer:
      "Se puede coordinar sonido propio para eventos íntimos o trabajar con el equipamiento del salón.",
  },
];

export const CREDENTIALS_LIST = [
  "La Voz Argentina",
  "Canta Conmigo Ahora",
  "Casamientos & Galas",
  "Que Nos Queda",
  "Spotify Artist",
];
