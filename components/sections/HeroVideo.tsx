"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Background loop for the home hero. The poster still (rendered by the parent with
 * next/image) is the first paint; the video fades in over it once it is actually playing.
 * Nothing plays for visitors who ask for reduced motion, and it pauses while off screen.
 *
 * Footage: "A room with blue walls and white trim", Pexels (free to use, no attribution
 * required): https://www.pexels.com/video/a-room-with-blue-walls-and-white-trim-19227399/
 * Re-encoded as a seamless loop (last second cross-faded into the first) at 1080p and 720p.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    video.muted = true;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      disableRemotePlayback
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${
        playing ? "opacity-100" : "opacity-0"
      }`}
    >
      <source src="/media/hero-720.mp4" type="video/mp4" media="(max-width: 767px)" />
      <source src="/media/hero-1080.mp4" type="video/mp4" />
    </video>
  );
}
