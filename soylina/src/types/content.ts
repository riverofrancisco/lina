export interface SocialLinks {
  instagram: string;
  instagramDm: string;
  youtube: string;
  youtubeBand?: string;
  tiktok: string;
  spotifySolo: string;
  spotifyBand?: string;
  mercadopago?: string;
}

export interface SiteProfile {
  artistName: string;
  tagline: string;
  bioShort: string;
  bioFull: string[];
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  epkPdfUrl?: string | null;
  socialLinks: SocialLinks;
  showTipLink: boolean;
}

export interface EventItem {
  id: number;
  title: string;
  date: string;
  scheduleLabel?: string | null;
  picture?: string | null;
  locationName: string;
  locationLink?: string | null;
  country: string;
  tickets?: string | null;
  eventType: string;
  isFeatured: boolean;
}

export type GalleryCategory =
  | "eventos"
  | "tv"
  | "en-vivo"
  | "calle"
  | "banda"
  | "retratos";

export interface GalleryItem {
  id: number;
  src: string;
  altText: string;
  category: GalleryCategory;
  displayOrder: number;
  onHome: boolean;
}

export type MediaCategory = "tv" | "en-vivo" | "solista" | "banda" | "entrevistas";

export interface MediaEmbedItem {
  id: number;
  title: string;
  subtitle?: string | null;
  platform: "youtube" | "spotify";
  url: string;
  category: MediaCategory;
  displayOrder: number;
  isFeatured: boolean;
}

export interface ShowService {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  idealFor: string;
  highlights: string[];
  imageUrl?: string | null;
}

export interface TestimonialItem {
  id: number;
  authorName: string;
  eventContext: string;
  quote: string;
}

export interface BookingInquiryInput {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventType: string;
  eventDate?: string;
  location: string;
  showFormat: string;
  message: string;
  website?: string; // honeypot
}

export type TrajectoryCategory =
  | "bar"
  | "banda"
  | "evento"
  | "tv"
  | "calle"
  | "festival";

export type TrajectoryRegionKey =
  | "caba"
  | "buenos-aires"
  | "entre-rios"
  | "barcelona";

export interface TrajectoryPlace {
  id: number;
  name: string;
  locationLabel: string;
  region: TrajectoryRegionKey;
  country: string;
  lat: number;
  lng: number;
  category: TrajectoryCategory;
  showsCount: number;
  periodLabel?: string | null;
  note?: string | null;
  mapsUrl?: string | null;
}
