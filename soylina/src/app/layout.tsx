import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://linarivero.com.ar";

export const viewport: Viewport = {
  themeColor: "#161413",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lina Rivero | Cantante, Pianista y Productora — Shows & Eventos",
    template: "%s | Lina Rivero",
  },
  description:
    "Cantante, pianista, autora y productora en Buenos Aires. Participante de La Voz Argentina y Canta Conmigo Ahora. Shows en vivo para casamientos, eventos privados, restaurantes y corporativos.",
  keywords: [
    "Lina Rivero",
    "cantante para eventos Buenos Aires",
    "cantante para casamientos",
    "show en vivo eventos sociales",
    "La Voz Argentina",
    "Canta Conmigo Ahora",
    "Que Nos Queda banda",
    "pianista y cantante CABA",
    "contratar cantante Buenos Aires",
  ],
  authors: [{ name: "Lina Rivero", url: siteUrl }],
  creator: "Lina Rivero",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: "Lina Rivero",
    title: "Lina Rivero | Cantante, Pianista y Productora — Shows & Eventos",
    description:
      "Voz y piano en vivo para casamientos, restaurantes, eventos corporativos y escenarios. Participante de La Voz Argentina y Canta Conmigo Ahora.",
    images: [
      {
        url: "/pictures/carousel/carousel_1.webp",
        width: 1200,
        height: 630,
        alt: "Lina Rivero — Cantante y Pianista en vivo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lina Rivero | Cantante & Pianista — Shows y Eventos",
    description:
      "Shows en vivo para casamientos, restaurantes y eventos corporativos en Buenos Aires. La Voz Argentina · Canta Conmigo Ahora · Que Nos Queda.",
    images: ["/pictures/carousel/carousel_1.webp"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lina Rivero",
  url: siteUrl,
  image: `${siteUrl}/pictures/carousel/carousel_1.webp`,
  jobTitle: "Cantante, Pianista, Autora y Productora Musical",
  description:
    "Cantante y pianista argentina. Participante de La Voz Argentina y Canta Conmigo Ahora, vocalista y pianista de la banda Que Nos Queda. Shows en vivo para eventos sociales, casamientos y restaurantes.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Buenos Aires",
    addressCountry: "AR",
  },
  sameAs: [
    "https://www.instagram.com/_linarivero/",
    "https://www.youtube.com/@_linarivero",
    "https://www.tiktok.com/@_linarivero",
    "https://open.spotify.com/artist/3binED05LZgUfuz7ODLCMX",
  ],
  memberOf: {
    "@type": "MusicGroup",
    name: "Que Nos Queda",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-theme="lina">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-base-100 text-base-content selection:bg-secondary selection:text-secondary-content">
        {children}
      </body>
    </html>
  );
}
