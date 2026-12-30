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

// Each glow follows its own loop, with a different length, so the overlaps
// keep changing. Offsets are from the glow's own center.
const loop = (a, b, c) => keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  25% { transform: translate3d(${a}, 0) scale(1.15); }
  50% { transform: translate3d(${b}, 0) scale(0.9); }
  75% { transform: translate3d(${c}, 0) scale(1.08); }
`;

const GLOWS = {
  violet: {
    color: "78, 44, 160",
    at: "18%, 12%",
    motion: loop("26vw, 14vh", "44vw, 48vh", "8vw, 40vh"),
    time: 34,
  },
  blue: {
    color: "24, 70, 150",
    at: "82%, 30%",
    motion: loop("-22vw, 30vh", "-50vw, 16vh", "-26vw, -18vh"),
    time: 28,
  },
  red: {
    color: "122, 20, 38", // the site's oxblood, a little brighter
    at: "70%, 92%",
    motion: loop("-30vw, -12vh", "-46vw, -44vh", "-6vw, -40vh"),
    time: 40,
  },
  teal: {
    color: "14, 88, 92",
    at: "10%, 88%",
    motion: loop("24vw, -24vh", "56vw, -10vh", "36vw, 8vh"),
    time: 46,
  },
};

export const Glow = styled.div`
  ${({ tone }) => {
    const { color, at, motion, time } = GLOWS[tone];
    const [left, top] = at.split(", ");
    return css`
      left: ${left};
      top: ${top};
      background: radial-gradient(
        circle closest-side,
        rgba(${color}, 0.36),
        rgba(${color}, 0.2) 35%,
        rgba(${color}, 0.06) 70%,
        rgba(${color}, 0)
      );
      animation: ${motion} ${time}s ease-in-out infinite;
    `;
  }}
  position: absolute;
  width: 100vmax;
  height: 100vmax;
  margin: -50vmax 0 0 -50vmax;
  mix-blend-mode: screen;
  will-change: transform;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Stars = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 1.5px;
  height: 1.5px;
  border-radius: 50%;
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
