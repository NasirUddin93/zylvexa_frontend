"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VideoMedia } from "@/types/content";

type AutoplayVideoProps = {
  media: VideoMedia;
  className?: string;
  /** Load the clip immediately (above the fold) instead of when it scrolls into view. */
  priority?: boolean;
};

/**
 * Muted, looping product clip.
 * - Downloads nothing but the poster until it is near the viewport.
 * - Plays only while visible, pauses when scrolled away (saves CPU and data).
 * - Respects prefers-reduced-motion: shows the poster and lets the visitor press play.
 * - Always offers a pause/play control (WCAG 2.2.2).
 */
export function AutoplayVideo({ media, className, priority = false }: AutoplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // null = follow visibility; true/false = the visitor chose explicitly.
  const userChoice = useRef<boolean | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion && userChoice.current === null) userChoice.current = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.preload !== "auto") video.preload = "auto";
          if (userChoice.current !== false) video.play().catch(() => setPlaying(false));
        } else if (!video.paused) {
          video.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userChoice.current = true;
      video.play().catch(() => setPlaying(false));
    } else {
      userChoice.current = false;
      video.pause();
    }
  }

  return (
    <div className={cn("group relative overflow-hidden rounded-2xl bg-navy-900", className)}>
      <video
        ref={videoRef}
        className="aspect-video h-full w-full object-cover"
        poster={media.poster}
        muted
        loop
        playsInline
        preload={priority ? "metadata" : "none"}
        aria-label={media.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={media.video} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-navy/70 text-white backdrop-blur transition-opacity hover:bg-navy focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
      >
        {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
      </button>
    </div>
  );
}
