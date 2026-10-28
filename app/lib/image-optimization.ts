import type { ImageProps } from "next/image";

/** Only optimize bundled/local raster images. Preserve external URL and SVG behavior. */
export function canOptimizeImage(source: ImageProps["src"]): boolean {
  if (typeof source !== "string") {
    const image = "default" in source ? source.default : source;
    return /\.(?:png|jpe?g|webp|avif)(?:\?|$)/i.test(image.src);
  }
  return /^\/(?!\/)/.test(source) && /\.(?:png|jpe?g|webp|avif)(?:\?|$)/i.test(source);
}
