import { createSupabasePublicClient } from "@/lib/supabase/server";
import {
  DEFAULT_GALLERY,
  DEFAULT_MEDIA_EMBEDS,
  DEFAULT_PAST_HIGHLIGHTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_PROFILE,
  DEFAULT_TESTIMONIALS,
} from "@/lib/data/defaults";
import type {
  EventItem,
  GalleryCategory,
  GalleryItem,
  MediaEmbedItem,
  ShowService,
  SiteProfile,
  TestimonialItem,
} from "@/types/content";

export async function getSiteProfile(): Promise<SiteProfile> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return DEFAULT_SITE_PROFILE;

  try {
    const { data, error } = await supabase
      .from("site_profile")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) return DEFAULT_SITE_PROFILE;

    const social = (data.social_links ?? {}) as Partial<SiteProfile["socialLinks"]>;
    const bioParagraphs =
      typeof data.bio_full === "string" && data.bio_full.trim().length > 0
        ? data.bio_full
            .split(/\n\n+/)
            .map((p: string) => p.trim())
            .filter(Boolean)
        : DEFAULT_SITE_PROFILE.bioFull;

    return {
      artistName: data.artist_name || DEFAULT_SITE_PROFILE.artistName,
      tagline: data.tagline || DEFAULT_SITE_PROFILE.tagline,
      bioShort: data.bio_short || DEFAULT_SITE_PROFILE.bioShort,
      bioFull: bioParagraphs,
      email: data.email || DEFAULT_SITE_PROFILE.email,
      whatsappNumber: data.whatsapp_number || DEFAULT_SITE_PROFILE.whatsappNumber,
      whatsappDisplay: data.whatsapp_display || DEFAULT_SITE_PROFILE.whatsappDisplay,
      epkPdfUrl: data.epk_pdf_url ?? null,
      showTipLink:
        typeof data.show_tip_link === "boolean"
          ? data.show_tip_link
          : DEFAULT_SITE_PROFILE.showTipLink,
      socialLinks: {
        ...DEFAULT_SITE_PROFILE.socialLinks,
        ...social,
      },
    };
  } catch {
    return DEFAULT_SITE_PROFILE;
  }
}

export async function getEvents(): Promise<{
  upcoming: EventItem[];
  past: EventItem[];
  fromDatabase: boolean;
}> {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return {
      upcoming: [],
      past: DEFAULT_PAST_HIGHLIGHTS,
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
        upcoming: [],
        past: DEFAULT_PAST_HIGHLIGHTS,
        fromDatabase: false,
      };
    }

    const now = Date.now();
    const mapped: EventItem[] = data.map((row) => ({
      id: Number(row.id),
      title: String(row.title ?? ""),
      date: String(row.date),
      picture: row.picture ?? null,
      locationName: String(row.location_name ?? row.locationName ?? ""),
      locationLink: row.location_link ?? row.locationLink ?? null,
      country: String(row.country ?? "Argentina"),
      tickets: row.tickets ?? null,
      eventType: String(row.event_type ?? "Show en vivo"),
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
      past: past.length > 0 ? past : DEFAULT_PAST_HIGHLIGHTS,
      fromDatabase: true,
    };
  } catch {
    return {
      upcoming: [],
      past: DEFAULT_PAST_HIGHLIGHTS,
      fromDatabase: false,
    };
  }
}

export async function getGalleryItems(options?: {
  onlyHome?: boolean;
}): Promise<GalleryItem[]> {
  const supabase = createSupabasePublicClient();
  const fallback = options?.onlyHome
    ? DEFAULT_GALLERY.filter((g) => g.onHome)
    : DEFAULT_GALLERY;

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
      altText: String(row.alt_text || "Lina Rivero en vivo"),
      category: (row.category || "en-vivo") as GalleryCategory,
      displayOrder: Number(row.display_order ?? 0),
      onHome: Boolean(row.on_home),
    }));
  } catch {
    return fallback;
  }
}

export async function getMediaEmbeds(): Promise<MediaEmbedItem[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return DEFAULT_MEDIA_EMBEDS;

  try {
    const { data, error } = await supabase
      .from("media_embeds")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return DEFAULT_MEDIA_EMBEDS;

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
    return DEFAULT_MEDIA_EMBEDS;
  }
}

export async function getServices(): Promise<ShowService[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return DEFAULT_SERVICES;

  try {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return DEFAULT_SERVICES;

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
    return DEFAULT_SERVICES;
  }
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return DEFAULT_TESTIMONIALS;

  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .eq("active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return DEFAULT_TESTIMONIALS;

    return data.map((row) => ({
      id: Number(row.id),
      authorName: String(row.author_name),
      eventContext: String(row.event_context),
      quote: String(row.quote),
    }));
  } catch {
    return DEFAULT_TESTIMONIALS;
  }
}
