import styled, { css, keyframes } from "styled-components";

export const Backdrop = styled.div`
  position: fixed;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: #07080c;

  &[data-paused="true"] * {
    animation-play-state: paused;
  }
`;

// Holds the pause button in the corner of pages that have no place for one.
export const PageToggle = styled.div`
  position: fixed;
  z-index: 103; /* over an open project, under the nav */
  right: 0;
  bottom: 0;

  @media (prefers-reduced-motion: reduce) {
    display: none; /* nothing is moving */
  }
`;

// A closed curve with no stops, drawn as many short straight steps. Offsets are
// from the glow's own center; turns and phases differ so the overlaps keep changing.
const STEPS = 32;
const loop = ({ across, down, turns: [tx, ty], phase }) =>
  keyframes`
    ${Array.from({ length: STEPS + 1 }, (_, i) => {
      const t = (i / STEPS) * 2 * Math.PI;
      const x = (across * Math.sin(tx * t + phase)).toFixed(2);
      const y = (down * Math.cos(ty * t + phase)).toFixed(2);
      const scale = (1 + 0.15 * Math.sin(t + phase)).toFixed(3);
      return `${(i / STEPS) * 100}% { transform: translate3d(${x}vw, ${y}vh, 0) scale(${scale}); }`;
    }).join("\n")}
  `;

const GLOWS = {
  violet: {
    color: "98, 52, 210",
    at: ["38%", "40%"],
    rest: "-20vw, -28vh",
    motion: loop({ across: 36, down: 34, turns: [1, 1], phase: 0.4 }),
    time: 20,
  },
  blue: {
    color: "24, 92, 200",
    at: ["62%", "45%"],
    rest: "24vw, -10vh",
    motion: loop({ across: 38, down: 38, turns: [1, 2], phase: 2.6 }),
    time: 27,
  },
  red: {
    color: "168, 26, 50", // the site's oxblood, brighter
    at: ["55%", "60%"],
    rest: "18vw, 36vh",
    motion: loop({ across: 42, down: 34, turns: [1, 1], phase: 3.9 }),
    time: 24,
  },
  teal: {
    color: "14, 120, 124",
    at: ["45%", "60%"],
    rest: "-36vw, 30vh",
    motion: loop({ across: 40, down: 36, turns: [2, 1], phase: 5.2 }),
    time: 36,
  },
};

export const Glow = styled.div`
  ${({ tone }) => {
    const { color, at, rest, motion, time } = GLOWS[tone];
    return css`
      left: ${at[0]};
      top: ${at[1]};
      background: radial-gradient(
        circle closest-side,
        rgba(${color}, 0.43),
        rgba(${color}, 0.24) 35%,
        rgba(${color}, 0.07) 70%,
        rgba(${color}, 0)
      );
      transform: translate(${rest}); /* where it sits without motion */
      animation: ${motion} ${time}s linear infinite;
    `;
  }}
  position: absolute;
  width: 70vmax;
  height: 70vmax;
  margin: -35vmax 0 0 -35vmax;
  mix-blend-mode: screen;
  will-change: transform;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const rise = keyframes`
  to { transform: translate3d(0, -100vh, 0); }
`;

// One point whose shadows are the stars. They repeat a screen lower, so the
// loop has no visible seam.
export const Stars = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 1.5px;
  height: 1.5px;
  border-radius: 50%;
  animation: ${rise} ${({ time }) => time}s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

// Fine noise, which keeps the dark gradients from showing bands.
const NOISE = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="200" height="200" filter="url(#n)"/></svg>'
);

export const Grain = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.06;
  background-image: url("data:image/svg+xml,${NOISE}");
`;
