import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { DesignHero } from "../../styles";
import { SpaceBackdrop } from "./SpaceBackdrop";
import { PlayToggle, useOnScreenPlay } from "./onScreenPlay";

// The top of every case study, on the same moving sky as /work. The sky is
// fixed behind the page, and rests once the white sheet has covered it.
const CaseHero = ({ title, children }) => {
  const ref = useRef(null);
  const { playing, wanted, setWanted } = useOnScreenPlay(ref);
  return (
    <DesignHero ref={ref}>
      <SpaceBackdrop paused={!playing} />
      <Link to="/">David Cate</Link>
      <h1>{title}</h1>
      <p>{children}</p>
      <PlayToggle wanted={wanted} setWanted={setWanted} label="the moving background" />
    </DesignHero>
  );
};

export { CaseHero };
