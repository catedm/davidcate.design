import React, { useEffect, useState } from "react";
import { ClipToggle } from "../../styles";

export const prefersStill = () =>
  Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

// Whether something that moves by itself should be moving: it is on screen, and
// the visitor hasn't paused it or asked for reduced motion.
export const useOnScreenPlay = (ref) => {
  const [wanted, setWanted] = useState(() => !prefersStill());
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => setOnScreen(entries[entries.length - 1].isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return { playing: wanted && onScreen, wanted, setWanted };
};

export const PlayToggle = ({ wanted, setWanted, label }) => (
  <ClipToggle
    type="button"
    onClick={() => setWanted(!wanted)}
    aria-label={`${wanted ? "Pause" : "Play"}: ${label}`}
  >
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d={wanted ? "M3 2h3.5v12H3zM9.5 2H13v12H9.5z" : "M4 2l10 6-10 6z"} />
    </svg>
  </ClipToggle>
);
