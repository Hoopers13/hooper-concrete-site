import { MEDIA } from "./media.generated";

/**
 * Resolve a /public media path to where it is actually served from — this
 * project's own Vercel Blob store in production (see scripts/upload-blob.mjs),
 * or the local /public file when Blob isn't configured.
 *
 * Accepts "/x.png", "x.png", and URL-encoded paths ("/videos/a%20b.mp4").
 * Unknown paths fall back to the input unchanged.
 */
export function asset(path: string): string {
  let key = path.startsWith("/") ? path.slice(1) : path;
  try {
    key = decodeURIComponent(key);
  } catch {
    /* keep as-is */
  }
  return (MEDIA as Record<string, string>)[key] ?? path;
}

export { MEDIA };
