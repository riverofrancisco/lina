import type { MetadataRoute } from "next";
import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";

export default function manifest(): MetadataRoute.Manifest {
  const dict = getDictionary(DEFAULT_LOCALE);

  return {
    name: dict.meta.defaultTitle,
    short_name: dict.defaults.profile.artistName,
    description: dict.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#151312",
    theme_color: "#151312",
    lang: dict.locale,
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
