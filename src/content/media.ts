import type { VideoMedia } from "@/types/content";

/**
 * Clips and stills reused from the previous Globix Tech website, re-encoded for
 * the web (1280px H.264, no audio, ~1 MB each) into /public/media.
 */
export function clip(name: string, alt: string): VideoMedia {
  return { video: `/media/videos/${name}.mp4`, poster: `/media/posters/${name}.jpg`, alt };
}

export const showcaseClip = clip(
  "connected-workflow",
  "Retail POS, e-commerce, warehouse and accounting screens updating together in one connected system.",
);
