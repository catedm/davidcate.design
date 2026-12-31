import React, { forwardRef, useEffect, useRef } from "react";
import { prefersStill } from "./onScreenPlay";

// A silent recording that plays while it is on screen, with the browser's own
// controls. Once someone pauses it, it stays paused until they press play. It
// waits for a press from the start for anyone who prefers reduced motion.
const CaseVideo = forwardRef(({ src, label, ...rest }, outerRef) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    let wanted = !prefersStill();
    let pausedHere = false; // the next pause event is ours, not the viewer's

    const onPlay = () => {
      wanted = true;
      pausedHere = false;
    };
    const onPause = () => {
      if (!pausedHere && !document.hidden) wanted = false;
      pausedHere = false;
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[entries.length - 1].isIntersecting) {
          const started = wanted && video.play();
          if (started) started.catch(() => {});
        } else if (!video.paused) {
          pausedHere = true;
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  return (
    <video
      ref={(video) => {
        videoRef.current = video;
        if (outerRef) outerRef.current = video;
      }}
      controls
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      {...rest}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
});

export { CaseVideo };
