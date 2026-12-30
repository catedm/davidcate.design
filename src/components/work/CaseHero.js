import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { DesignHero } from "../../styles";
import { useBackdrop, useCoverBackdrop } from "./backdropState";
import { PlayToggle, useOnScreenPlay } from "./onScreenPlay";

// The top of every case study, open to the moving sky behind the site. The sky
// rests once the white sheet has covered it.
const CaseHero = ({ title, children }) => {
  const ref = useRef(null);
  const { playing } = useOnScreenPlay(ref);
  const { still, setStill } = useBackdrop();
  useCoverBackdrop(!playing);
  return (
    <DesignHero ref={ref}>
      <Link to="/">David Cate</Link>
      <h1>{title}</h1>
      <p>{children}</p>
      <PlayToggle wanted={!still} setWanted={(wanted) => setStill(!wanted)} label="the moving background" />
    </DesignHero>
  );
};

export { CaseHero };
