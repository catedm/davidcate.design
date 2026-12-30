import React from "react";
import { Backdrop, Glow, Stars, Grain } from "../../styles";

// A small seeded generator, so the stars land in the same places every visit.
const random = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const next = random(41);
const STARS = Array.from({ length: 90 }, () => {
  const x = (next() * 100).toFixed(2);
  const y = (next() * 100).toFixed(2);
  const bright = next();
  const alpha = (0.12 + bright * bright * 0.45).toFixed(2);
  return `${x}vw ${y}vh 0 ${bright > 0.85 ? 0.5 : 0}px rgba(255, 255, 255, ${alpha})`;
}).join(", ");

// Slow colored glows drifting over a dark sky, fixed behind the page.
const SpaceBackdrop = ({ paused }) => (
  <Backdrop aria-hidden="true" data-paused={paused}>
    <Glow tone="violet" />
    <Glow tone="blue" />
    <Glow tone="red" />
    <Glow tone="teal" />
    <Stars style={{ boxShadow: STARS }} />
    <Grain />
  </Backdrop>
);

export { SpaceBackdrop };
