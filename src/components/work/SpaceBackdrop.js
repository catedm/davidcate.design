import React from "react";
import { Backdrop, Glow, Stars, Grain } from "../../styles";

// A small seeded generator, so the stars land in the same places every visit.
const random = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const sky = (seed, count, size) => {
  const next = random(seed);
  return Array.from({ length: count }, () => {
    const x = (next() * 100).toFixed(2);
    const y = next() * 100;
    const bright = next();
    const alpha = (0.12 + bright * bright * 0.45).toFixed(2);
    const star = (top) => `${x}vw ${top.toFixed(2)}vh 0 ${size}px rgba(255, 255, 255, ${alpha})`;
    return `${star(y)}, ${star(y + 100)}`;
  }).join(", ");
};

// The larger stars rise faster, so they look nearer.
const FAR = sky(41, 70, 0);
const NEAR = sky(97, 20, 0.5);

// Colored glows drifting over a dark sky, fixed behind the page.
const SpaceBackdrop = ({ paused }) => (
  <Backdrop aria-hidden="true" data-paused={paused}>
    <Glow tone="violet" />
    <Glow tone="blue" />
    <Glow tone="red" />
    <Glow tone="teal" />
    <Stars time={110} style={{ boxShadow: FAR }} />
    <Stars time={60} style={{ boxShadow: NEAR }} />
    <Grain />
  </Backdrop>
);

export { SpaceBackdrop };
