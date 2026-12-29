import React, { useEffect, useRef, useState } from "react";
import { ClipToggle } from "../../styles";

const prefersStill = () =>
  Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

// A silent looping clip that plays only while it is on screen. It has its own
// pause button, and stays on its poster for anyone who prefers reduced motion.
const PreviewClip = ({ src, poster, label, width, height }) => {
  const videoRef = useRef(null);
  const [wanted, setWanted] = useState(() => !prefersStill());

  useEffect(() => {
    const video = videoRef.current;
    if (!wanted) {
      video.pause();
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return video.pause();
        const playing = video.play();
        if (playing) playing.catch(() => {});
        return undefined;
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [wanted]);

  return (
    <>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        width={width}
        height={height}
        aria-label={label}
      >
        <source src={src} type="video/mp4" />
      </video>
      <ClipToggle
        type="button"
        onClick={() => setWanted(!wanted)}
        aria-label={`${wanted ? "Pause" : "Play"} the clip: ${label}`}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={wanted ? "M3 2h3.5v12H3zM9.5 2H13v12H9.5z" : "M4 2l10 6-10 6z"} />
        </svg>
      </ClipToggle>
    </>
  );
};

export { PreviewClip };
