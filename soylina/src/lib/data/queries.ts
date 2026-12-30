import { createSupabasePublicClient } from "@/lib/supabase/server";
import { DEFAULT_LOCALE, getDictionary, type Locale } from "@/dictionaries";
import {
  getDefaultGallery,
  getDefaultMediaEmbeds,
  getDefaultPastHighlights,
  getDefaultServices,
  getDefaultSiteProfile,
  getDefaultTestimonials,
  getDefaultUpcomingEvents,
} from "@/lib/data/defaults";
import { getDefaultTrajectoryPlaces } from "@/lib/data/trajectoryPlaces";
import type {
  EventItem,
  GalleryCategory,
  GalleryItem,
  MediaEmbedItem,
  ShowService,
  SiteProfile,
  TestimonialItem,
  TrajectoryCategory,
  TrajectoryPlace,
  TrajectoryRegionKey,
} from "@/types/content";

export async function getSiteProfile(
  locale: Locale = DEFAULT_LOCALE
): Promise<SiteProfile> {
  const dict = getDictionary(locale);
  const fallback = getDefaultSiteProfile(dict);
  const supabase = createSupabasePublicClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("site_profile")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) return fallback;

    const rawSocial = (data.social_links ?? {}) as Record<string, unknown>;
    const cleanSocial: Partial<SiteProfile["socialLinks"]> = {};
    for (const [key, value] of Object.entries(rawSocial)) {
      if (typeof value === "string" && value.trim().length > 0) {
        cleanSocial[key as keyof SiteProfile["socialLinks"]] = value.trim();
      }
    }
    const bioParagraphs =
      typeof data.bio_full === "string" && data.bio_full.trim().length > 0
        ? data.bio_full
            .split(/\n\n+/)
            .map((p: string) => p.trim())
            .filter(Boolean)
        : fallback.bioFull;

    return {
      artistName: data.artist_name || fallback.artistName,
      tagline: data.tagline || fallback.tagline,
      bioShort: data.bio_short || fallback.bioShort,
      bioFull: bioParagraphs,
      email: data.email || fallback.email,
      whatsappNumber: data.whatsapp_number || fallback.whatsappNumber,
      whatsappDisplay: data.whatsapp_display || fallback.whatsappDisplay,
      epkPdfUrl: data.epk_pdf_url ?? null,
      showTipLink:
        typeof data.show_tip_link === "boolean"
          ? data.show_tip_link
          : fallback.showTipLink,
      socialLinks: {
        ...fallback.socialLinks,
        ...cleanSocial,
      },
    };
  } catch {
    return fallback;
  }
}

export async function getEvents(locale: Locale = DEFAULT_LOCALE): Promise<{
  upcoming: EventItem[];
  past: EventItem[];
  fromDatabase: boolean;
}> {
  const dict = getDictionary(locale);
  const now = Date.now();
  const defaultUpcoming = getDefaultUpcomingEvents(dict).filter(
    (item) => new Date(item.date).getTime() >= now
  );
  const defaultPast = getDefaultPastHighlights(dict);
  const supabase = createSupabasePublicClient();

  if (!supabase) {
    return {
      upcoming: defaultUpcoming,
      past: defaultPast,
      fromDatabase: false,
    };
  }

  try {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("deleted", false)
      .order("date", { ascending: true });

    if (error || !data || data.length === 0) {
      return {
        upcoming: defaultUpcoming,
        past: defaultPast,
        fromDatabase: false,
      };
    }

    const mapped: EventItem[] = data.map((row) => ({
      id: Number(row.id),
      title: String(row.title ?? ""),
      date: String(row.date),
      scheduleLabel: row.schedule_label ?? null,
      picture: row.picture ?? null,
      locationName: String(row.location_name ?? row.locationName ?? ""),
      locationLink: row.location_link ?? row.locationLink ?? null,
      country: String(row.country ?? "Argentina"),
      tickets: row.tickets ?? null,
      eventType: String(row.event_type ?? dict.defaults.fallbackEventType),
      isFeatured: Boolean(row.is_featured),
    }));

    const upcoming = mapped
      .filter((item) => new Date(item.date).getTime() >= now)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const past = mapped
      .filter((item) => new Date(item.date).getTime() < now)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return {
      upcoming,
      past: past.length > 0 ? past : defaultPast,
      fromDatabase: true,
    };
  } catch {
    return {
      upcoming: defaultUpcoming,
      past: defaultPast,
      fromDatabase: false,
    };
  }
}

export async function getGalleryItems(options?: {
  onlyHome?: boolean;
  locale?: Locale;
}): Promise<GalleryItem[]> {
  const dict = getDictionary(options?.locale ?? DEFAULT_LOCALE);
  const defaultGallery = getDefaultGallery(dict);
  const fallback = options?.onlyHome
    ? defaultGallery.filter((g) => g.onHome)
    : defaultGallery;

  const supabase = createSupabasePublicClient();
  if (!supabase) return fallback;

  try {
    let query = supabase
      .from("gallery_items")
      .select("*")
      .eq("deleted", false)
      .order("display_order", { ascending: true });

    if (options?.onlyHome) {
      query = query.eq("on_home", true);
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) return fallback;

    return data.map((row) => ({
      id: Number(row.id),
      src: String(row.src),
      altText: String(row.alt_text || dict.defaults.fallbackGalleryAlt),
      category: (row.category || "en-vivo") as GalleryCategory,
      displayOrder: Number(row.display_order ?? 0),
      onHome: Boolean(row.on_home),
    }));
  } catch {
    return fallback;
  }
}

export async function getMediaEmbeds(
  locale: Locale = DEFAULT_LOCALE
): Promise<MediaEmbedItem[]> {
  const dict = getDictionary(locale);
  const fallback = getDefaultMediaEmbeds(dict);
  const supabase = createSupabasePublicClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("media_embeds")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return fallback;

    return data.map((row) => ({
      id: Number(row.id),
      title: String(row.title),
      subtitle: row.subtitle ?? null,
      platform: row.platform === "youtube" ? "youtube" : "spotify",
      url: String(row.url),
      category: (row.category || "en-vivo") as MediaEmbedItem["category"],
      displayOrder: Number(row.display_order ?? 0),
      isFeatured: Boolean(row.is_featured),
    }));
  } catch {
    return fallback;
  }
}

export async function getServices(
  locale: Locale = DEFAULT_LOCALE
): Promise<ShowService[]> {
  const dict = getDictionary(locale);
  const fallback = getDefaultServices(dict);
  const supabase = createSupabasePublicClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return fallback;

    return data.map((row) => ({
      id: Number(row.id),
      slug: String(row.slug),
      title: String(row.title),
      subtitle: String(row.subtitle),
      description: String(row.description),
      idealFor: String(row.ideal_for),
      highlights: Array.isArray(row.highlights) ? row.highlights : [],
      imageUrl: row.image_url ?? null,
    }));
  } catch {
    return fallback;
  }
}

export async function getTestimonials(
  locale: Locale = DEFAULT_LOCALE
): Promise<TestimonialItem[]> {
  const dict = getDictionary(locale);
  const fallback = getDefaultTestimonials(dict);
  const supabase = createSupabasePublicClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .eq("active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return fallback;

    return data.map((row) => ({
      id: Number(row.id),
      authorName: String(row.author_name),
      eventContext: String(row.event_context),
      quote: String(row.quote),
    }));
  } catch {
    return fallback;
  }
}

export async function getTrajectoryPlaces(
  locale: Locale = DEFAULT_LOCALE
): Promise<TrajectoryPlace[]> {
  const fallback = getDefaultTrajectoryPlaces(locale);
  const supabase = createSupabasePublicClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("trajectory_places")
      .select("*")
      .eq("active", true)
      .order("id", { ascending: true });

    if (error || !data || data.length === 0) {
      return fallback;
    }

    return data.map((row) => ({
      id: Number(row.id),
      name: String(row.name),
      locationLabel: String(row.location_label),
      region: (row.region || "caba") as TrajectoryRegionKey,
      country: String(row.country || "AR").toUpperCase(),
      lat: Number(row.lat),
      lng: Number(row.lng),
      category: (row.category || "bar") as TrajectoryCategory,
      showsCount: Number(row.shows_count ?? 1),
      periodLabel: row.period_label ?? null,
      note: row.note ?? null,
      mapsUrl: row.maps_url ?? null,
    }));
  } catch {
    return fallback;
  }
}
