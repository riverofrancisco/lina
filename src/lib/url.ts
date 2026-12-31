/**
 * Helpers defensivos para validar URLs dinámicas provenientes de base de datos
 * antes de inyectarlas en atributos `href` o `iframe src`.
 */
export function isSafeHttpUrl(url: string | null | undefined): url is string {
  if (typeof url !== "string") return false;
  const trimmed = url.trim();
  return /^https?:\/\/\S+$/i.test(trimmed);
}

export function isSafeSpotifyEmbedUrl(
  url: string | null | undefined
): url is string {
  if (typeof url !== "string") return false;
  return /^https:\/\/open\.spotify\.com\/embed\/[A-Za-z0-9/_?=&%-]+$/i.test(
    url.trim()
  );
}

/**
 * Serializa JSON-LD escapando `<` para evitar cierre prematuro de `<script>`.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}
