import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { getDictionary } from "@/dictionaries";
import { SITE_CONFIG } from "@/lib/data/defaults";
import { serializeJsonLd } from "@/lib/url";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";

const dict = getDictionary();
const { siteUrl, ogImage, socialLinks } = SITE_CONFIG;

export const viewport: Viewport = {
  themeColor: "#151312",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: dict.meta.defaultTitle,
    template: dict.meta.titleTemplate,
  },
  description: dict.meta.description,
  keywords: dict.meta.keywords,
  authors: [{ name: dict.defaults.profile.artistName, url: siteUrl }],
  creator: dict.defaults.profile.artistName,
  openGraph: {
    type: "website",
    locale: dict.locale.replace("-", "_"),
    siteName: dict.defaults.profile.artistName,
    title: dict.meta.ogTitle,
    description: dict.meta.ogDescription,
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
    title: dict.meta.twitterTitle,
    description: dict.meta.twitterDescription,
    images: [ogImage],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: dict.defaults.profile.artistName,
  url: siteUrl,
  image: `${siteUrl}${ogImage}`,
  jobTitle: dict.meta.jsonLdJobTitle,
  description: dict.meta.jsonLdDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: dict.footer.locationSuffix,
    addressCountry: "AR",
  },
  sameAs: [
    socialLinks.instagram,
    socialLinks.youtube,
    socialLinks.tiktok,
    socialLinks.spotifySolo,
  ],
  memberOf: {
    "@type": "MusicGroup",
    name: dict.credentials.band,
    sameAs: [socialLinks.youtubeBand, socialLinks.spotifyBand].filter(Boolean),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={dict.htmlLang} data-theme="lina" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-base-100 text-base-content selection:bg-secondary selection:text-secondary-content"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-content focus:shadow-lg"
        >
          {dict.navbar.skipToContent}
        </a>
        {children}
        <ScrollToTopButton ariaLabel={dict.footer.scrollToTopAria} />
      </body>
    </html>
  );
}
