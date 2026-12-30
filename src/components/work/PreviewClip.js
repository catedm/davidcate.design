import React, { useEffect, useRef } from "react";
import { PlayToggle, useOnScreenPlay } from "./onScreenPlay";

// A silent looping clip that plays only while it is on screen. It has its own
// pause button, and stays on its poster for anyone who prefers reduced motion.
const PreviewClip = ({ src, poster, label, width, height }) => {
  const videoRef = useRef(null);
  const { playing, wanted, setWanted } = useOnScreenPlay(videoRef);

  useEffect(() => {
    const video = videoRef.current;
    if (!playing) {
      video.pause();
      return;
    }
    const started = video.play();
    if (started) started.catch(() => {});
  }, [playing]);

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
      <PlayToggle wanted={wanted} setWanted={setWanted} label={label} />
    </>
  );
};

export { PreviewClip };
