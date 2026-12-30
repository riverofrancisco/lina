import type { Metadata } from "next";
import { DEFAULT_LOCALE, getDictionary, type Locale } from "@/dictionaries";
import { SITE_CONFIG } from "@/lib/data/defaults";

interface PageMetadataOptions {
  path: string;
  title?: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  locale?: Locale;
}

export function buildPageMetadata({
  path,
  title,
  description,
  ogTitle,
  ogDescription,
  locale = DEFAULT_LOCALE,
}: PageMetadataOptions): Metadata {
  const dict = getDictionary(locale);
  const { ogImage } = SITE_CONFIG;
  const resolvedOgTitle =
    ogTitle ??
    (title
      ? dict.meta.titleTemplate.replace("%s", title)
      : dict.meta.ogTitle);
  const resolvedOgDescription = ogDescription ?? description;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: dict.locale.replace("-", "_"),
      url: path,
      siteName: dict.defaults.profile.artistName,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: dict.meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [ogImage],
    },
  };
}
