import styled, { keyframes } from "styled-components";
import { INK, HEADER, DEPT, sans } from "./palette";

// The dark /work index: a row per project, picture on the left, words on the right.
const QUIET = "#cdd1d5"; // secondary text
const RAISED = "#222426"; // the nav
const TONES = {
  oxblood: "#5c0c0c", // the site's wave background
  slate: "#3d4366", // the rest are deep versions of the product's own colors
  plum: "#54203c",
  teal: "#0f4d45",
  navy: "#1d3169",
  ink: INK,
};
const STACK = "@media (max-width: 1100px)";

export const GalleryPage = styled.main`
  width: 100%;
  align-self: stretch;
  box-sizing: border-box;
  padding: 0 clamp(1.25rem, 5vw, 4rem);
  position: relative;
  isolation: isolate; /* keeps the moving backdrop just behind the page */
  color: #fff;
  font-family: ${sans};

  @media (min-width: 1101px) {
    padding: 0 6rem;
  }

  > header,
  > footer {
    max-width: 1336px;
    margin: 0 auto;
  }
  > header {
    padding: 9rem 0 3rem;
  }
  h1 {
    border: 0;
    font-family: ${sans};
    font-weight: 500;
    font-size: clamp(3.25rem, 6.5vw, 5.25rem);
    line-height: 1.05;
    letter-spacing: -0.03em;
  }
  > header p {
    max-width: 46ch;
    margin: 1.25rem 0 0;
    font-size: clamp(1.25rem, 1.8vw, 1.5rem);
    line-height: 1.5;
    color: ${QUIET};
  }
  > footer {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 2rem;
    padding: 4rem 0;
    font-size: 1.25rem;
  }
  > footer button {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-decoration: underline;
    text-underline-offset: 0.25em;
    cursor: pointer;
  }
  @media (prefers-reduced-motion: reduce) {
    > footer button {
      display: none; /* nothing is moving */
    }
  }
  a {
    text-underline-offset: 0.25em;
  }
  a:focus-visible,
  button:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 3px;
  }

  ${STACK} {
    > header {
      padding: 7rem 0 2rem;
    }
  }
`;

export const GalleryNav = styled.nav`
  position: fixed;
  z-index: 2;
  top: 1rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.25rem;
  padding: 0.375rem;
  border-radius: 999px;
  background: ${RAISED};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);

  a {
    display: flex;
    align-items: center;
    min-height: 2.75rem;
    padding: 0 1rem;
    border-radius: 999px;
    font-size: 1.125rem;
    white-space: nowrap;
    text-decoration: none;
  }
  a:hover,
  a[aria-current] {
    background: #3a3d40;
  }
  a[data-main] {
    background: #fff;
    color: ${INK};
  }
  a[data-main]:hover {
    background: #dfe1e3;
  }

  @media (max-width: 420px) {
    a {
      padding: 0 0.75rem;
      font-size: 0.9375rem;
    }
  }
  @media (max-width: 360px) {
    gap: 0;
    a {
      padding: 0 0.55rem;
    }
  }
`;

export const FilterChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
  max-width: 1336px;
  margin: 0 auto 3rem;

  button {
    flex: none;
    min-height: 2.75rem;
    padding: 0 1.125rem;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.25);
    color: #fff;
    font: 400 1.0625rem ${sans};
    white-space: nowrap;
    cursor: pointer;
  }
  button:hover {
    border-color: #fff;
  }
  button[aria-pressed="true"] {
    border-color: #fff;
    background: #fff;
    color: ${INK};
  }
  span {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* One row that scrolls sideways, out to both edges of the screen. */
  @media (max-width: 710px) {
    flex-wrap: nowrap;
    margin: 0 calc(-1 * clamp(1.25rem, 5vw, 4rem)) 2.5rem;
    padding: 0.25rem clamp(1.25rem, 5vw, 4rem);
    overflow-x: auto;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

export const Gallery = styled.div`
  display: grid;
  gap: 1.5rem;
  max-width: 1384px;
  margin: 0 auto;

  ${STACK} {
    gap: 4rem;
  }
`;

/* The title link covers the whole row; the pause button sits above it. The
   negative margin lines pictures up with the page heading, and leaves room for
   the hover panel around them. */
export const Piece = styled.article`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 3rem;
  align-items: center;
  padding: 1.5rem;
  border-radius: 24px;
  transition: background-color 0.2s ease-out;

  h2 a::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 24px;
  }
  button {
    z-index: 1;
  }
  .more svg {
    transition: transform 0.2s ease-out;
  }

  @media (hover: hover) and (min-width: 1101px) {
    &:hover {
      background: rgba(255, 255, 255, 0.05);
    }
    &:hover .tags li {
      background: rgba(255, 255, 255, 0.14);
    }
    &:hover .more svg {
      transform: translateX(4px);
    }
  }
  @media (max-width: 1576px) {
    margin: 0 -1.5rem;
  }
  ${STACK} {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
    margin: 0;
    padding: 0;
  }
  @media (prefers-reduced-motion: reduce) {
    &,
    .more svg {
      transition: none;
    }
  }
`;

export const PieceText = styled.div`
  ul {
    display: flex;
    flex-wrap: wrap;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .meta {
    font-size: 1.125rem;
    line-height: 1.4;
    color: ${QUIET};
  }
  .meta li + li::before {
    content: "";
    display: inline-block;
    width: 4px;
    height: 4px;
    margin: 0 0.6rem;
    border-radius: 50%;
    background: currentColor;
    vertical-align: middle;
  }
  h2 {
    margin: 0.75rem 0 0;
    font-family: ${sans};
    font-style: normal;
    font-weight: 500;
    font-size: clamp(1.875rem, 2.9vw, 2.625rem);
    line-height: 1.15;
    letter-spacing: -0.015em;
    text-wrap: balance;
  }
  h2 a {
    text-decoration: none;
  }
  p {
    max-width: 56ch;
    margin: 0.9rem 0 0;
    font-size: 1.25rem;
    line-height: 1.5;
    color: ${QUIET};
  }
  p.result {
    color: #fff;
  }
  p.result strong {
    margin-right: 0.15rem;
    font-size: 1.5rem;
    font-weight: 600;
  }
  .tags {
    gap: 0.5rem;
    margin-top: 1.25rem;
  }
  .tags li {
    padding: 0.4rem 1rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.11);
    color: #fff;
    font-size: 1.125rem;
    line-height: 1.35;
    transition: background-color 0.2s ease-out;
  }
  .more {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 1.75rem;
    font-size: 1.25rem;
    font-weight: 500;
  }
`;

/* The screen is a little larger than its stage and runs off two edges, so the
   product stays readable at this size. */
export const Stage = styled.div`
  position: relative;
  overflow: hidden;
  overflow: clip; /* unlike hidden, focus can't scroll it */
  aspect-ratio: 16 / 10;
  border-radius: 16px;
  background: ${(p) => TONES[p.tone]};

  @media (max-width: 600px) {
    aspect-ratio: ${(p) => (p.shape === "steps" ? "1 / 1" : "16 / 10")};
  }

  img,
  video {
    position: absolute;
    top: 8%;
    left: 6%;
    display: block;
    width: 112%;
    height: auto;
    border-radius: 8px 0 0 0;
    background: #fff;
  }
  video[height="1000"] {
    left: 14%;
    width: 72%;
    border-radius: 8px;
  }
`;

export const ClipToggle = styled.button`
  position: absolute;
  right: 0.75rem;
  bottom: 0.75rem;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: ${HEADER};
  color: #fff;
  cursor: pointer;

  &:hover {
    background: #000;
  }
`;

const PASSED = DEPT.Product;
const FAILED = "#ff8276";
const BULB = "#ffd98a"; // a merge request on its way

export const EvalSheet = styled.div`
  position: absolute;
  inset: 7% 7% 7%;
  display: flex;
  flex-direction: column;
  gap: clamp(0.75rem, 1.8vw, 1.5rem);

  ol {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    font-size: clamp(1.0625rem, 1.75vw, 1.5rem);
    line-height: 1.2;
  }
  li div {
    display: flex;
    gap: clamp(3px, 0.4vw, 6px);
  }
  i {
    flex: none;
    box-sizing: border-box;
    width: clamp(20px, 2.1vw, 28px);
    aspect-ratio: 1;
    border: 2px solid #55595e;
    border-radius: 5px;
    color: ${INK};
    transition: background-color 0.15s ease-out, border-color 0.15s ease-out;
  }
  i[data-right="true"] {
    border-color: ${PASSED};
    background: ${PASSED};
  }
  i[data-right="false"] {
    border-color: ${FAILED};
    background: ${FAILED};
  }
  svg {
    display: block;
    width: 100%;
  }
`;

const changeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
`;

export const EvalChange = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.3rem;
  box-sizing: border-box;
  height: 7rem;
  margin-right: 3.25rem; /* clear of the pause button */
  padding: 0 1rem;
  border-radius: 8px;
  background: ${HEADER};
  font-size: 1.125rem;
  line-height: 1.3;
  animation: ${changeIn} 0.25s ease-out;

  strong {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem;
    font-weight: 600;
  }
  small {
    font-size: 1rem;
    font-weight: 400;
    white-space: nowrap;
    color: ${QUIET};
  }
  del,
  ins {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 1rem;
    text-decoration: none;
  }
  del {
    color: ${FAILED};
  }
  ins {
    color: ${PASSED};
  }

  @media (max-width: 600px) {
    height: 6.25rem;
    padding: 0 0.75rem;
    font-size: 0.9375rem;
    strong {
      gap: 0.5rem;
      font-size: 0.9375rem;
    }
    small {
      font-size: 0.8125rem;
    }
    del,
    ins {
      font-size: 0.8125rem;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const FlowChart = styled.div`
  position: absolute;
  inset: 0;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  svg.tall {
    display: none;
  }
  @media (max-width: 600px) {
    svg.wide {
      display: none;
    }
    svg.tall {
      display: block;
    }
  }

  text {
    fill: #fff;
    dominant-baseline: central;
  }
  .line {
    fill: none;
    stroke: #6b7076;
    stroke-width: 2;
  }
  .box {
    fill: ${HEADER};
    stroke: #6b7076;
    stroke-width: 2;
  }
  .bulb {
    fill: ${BULB};
  }
  .mark {
    fill: none;
    stroke: ${INK};
    stroke-width: 3;
  }
  [data-state="running"] .box {
    stroke: ${BULB};
  }
  [data-state="passed"] {
    .box {
      fill: ${PASSED};
      stroke: ${PASSED};
    }
    .line {
      stroke: ${PASSED};
    }
    text {
      fill: ${INK};
    }
  }
  [data-state="failed"] {
    .box {
      fill: ${FAILED};
      stroke: ${FAILED};
    }
    .line {
      stroke: ${FAILED};
    }
    text {
      fill: ${INK};
    }
  }
  .smoke text,
  .title {
    font-weight: 600;
  }
  .alert {
    rect {
      fill: ${FAILED};
      stroke: ${INK}; /* an edge while it grows out of the failed check */
      stroke-width: 3;
    }
    text {
      fill: ${INK};
    }
    path {
      fill: none;
      stroke: ${INK};
      stroke-width: 3;
      stroke-linecap: round;
    }
  }
`;

export const ReviewField = styled.div`
  position: absolute;
  inset: 0 8%;
  display: grid;
  grid-template-columns: repeat(25, 1fr);
  gap: clamp(3px, 0.5vw, 7px);
  align-content: center;

  i {
    aspect-ratio: 1;
    background: ${DEPT.Creative};
  }
`;

/* The sample agent chat, on /work and on its own page */

export const ChatSheet = styled.div`
  position: absolute;
  inset: 7% 7% 7%;
  display: flex;
  flex-direction: column;
  gap: clamp(1rem, 2vw, 1.75rem);
  color: #fff;
  font-family: ${sans};

  && p {
    max-width: none;
    margin: 0;
    font-size: clamp(1.125rem, 1.9vw, 1.625rem);
    line-height: 1.35;
    animation: ${changeIn} 0.25s ease-out;
  }
  && .question {
    align-self: flex-end;
    max-width: 85%;
    margin-bottom: 0.25rem;
    padding: 0.65rem 1rem;
    border-radius: 14px 14px 3px 14px;
    background: #fff;
    color: ${INK};
    animation: none;
  }
  && .update {
    position: relative;
    padding-left: 1.5rem;
  }
  .update::before {
    content: "";
    position: absolute;
    left: 0.15rem;
    top: 0.45em;
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
    background: ${PASSED};
  }
  && .answer {
    margin-right: 3.25rem;
    padding: 0.8rem 1rem;
    border-radius: 14px 14px 14px 3px;
    background: ${HEADER};
  }

  @media (prefers-reduced-motion: reduce) {
    && p {
      animation: none;
    }
  }
`;

export const ChatStage = styled.div`
  position: relative;
  height: 18rem;
  background: ${TONES.navy};
`;
