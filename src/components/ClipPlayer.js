import React, { useRef } from "react";
import { CaseVideo } from "./work/CaseVideo";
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
      <CaseVideo
        ref={videoRef}
        src={src}
        poster={poster}
        width={width}
        height={height}
        label={label}
      />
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
