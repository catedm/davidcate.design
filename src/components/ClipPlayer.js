import React, { useRef } from "react";
import { ClipChapters } from "../styles";

const timestamp = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// A silent screen recording with buttons that jump to its key moments.
const ClipPlayer = ({ src, poster, label, chapters, width, height }) => {
  const videoRef = useRef(null);

  const jumpTo = (seconds) => {
    const video = videoRef.current;
    video.currentTime = seconds;
    const playing = video.play();
    if (playing) playing.catch(() => {});
  };

  return (
    <>
      <video
        ref={videoRef}
        controls
        muted
        playsInline
        preload="none"
        poster={poster}
        width={width}
        height={height}
        aria-label={label}
      >
        <source src={src} type="video/mp4" />
      </video>
      <ClipChapters aria-label="Jump to a moment in the recording">
        {chapters.map(({ at, title }) => (
          <li key={at}>
            <button type="button" onClick={() => jumpTo(at)}>
              <span>{timestamp(at)}</span> {title}
            </button>
          </li>
        ))}
      </ClipChapters>
    </>
  );
};

export { ClipPlayer };
