import styled from "styled-components";
import { INK, HEADER, SOFT, RULE, DEPT, serif, sans } from "./palette";

// The dark /work index: each piece is a color field with the product on it.
const QUIET = "#b4b8bd"; // secondary text on HEADER
const LINE = "#3a3d40";
const TONES = {
  oxblood: "#5c0c0c",
  slate: "#c3c8de", // the capacity grid's own cells
  pink: DEPT.Creative,
  blue: DEPT.Engineering,
  mint: DEPT.Product,
  ink: INK,
};
const SHAPES = { wide: "16 / 9", pair: "5 / 4", panel: "5 / 4", band: "auto" };
const PHONE_SHAPES = { ...SHAPES, wide: "5 / 4", panel: "auto" };

export const GalleryPage = styled.main`
  width: 100%;
  align-self: stretch;
  box-sizing: border-box;
  padding: 0 clamp(1.25rem, 4vw, 4rem);
  background: ${HEADER};
  color: #fff;
  font-family: ${sans};

  > * {
    max-width: 1360px;
    margin-left: auto;
    margin-right: auto;
  }
  a {
    text-underline-offset: 0.2em;
  }
  a:focus-visible,
  button:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 3px;
  }
`;

export const GalleryTop = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 2rem;
  padding: 2rem 0;
  font-size: 1.125rem;

  a:first-child {
    margin-right: auto;
  }
`;

export const GalleryHero = styled.header`
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 3rem;
  align-items: end;
  padding: clamp(2.5rem, 7vw, 6rem) 0 clamp(3rem, 6vw, 5rem);

  h1 {
    border: 0;
    font-family: ${serif};
    font-weight: 400;
    font-size: clamp(3rem, 8vw, 7rem);
    line-height: 0.98;
    letter-spacing: -0.03em;
  }
  p {
    max-width: 40ch;
    margin: 1.5rem 0 0;
    font-size: 1.25rem;
    line-height: 1.5;
    color: ${QUIET};
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  li {
    border-top: 1px solid ${LINE};
  }
  li a {
    display: block;
    padding: 0.6rem 0;
    font-size: 1.0625rem;
    line-height: 1.35;
    text-decoration: none;
  }
  li a:hover {
    text-decoration: underline;
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

export const Gallery = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(3.5rem, 7vw, 6.5rem) clamp(1.5rem, 3vw, 2.5rem);
  padding-bottom: clamp(4rem, 8vw, 7rem);

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

/* The title link covers the whole piece; buttons inside a stage sit above it. */
export const Piece = styled.article`
  position: relative;
  min-width: 0;
  scroll-margin-top: 1.5rem;

  &[data-wide] {
    grid-column: 1 / -1;
  }
  h2 a::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  button {
    z-index: 1;
  }
  &:hover h2 a {
    text-decoration: underline;
    text-decoration-thickness: 1px;
  }
`;

export const PieceText = styled.div`
  padding-top: 1.5rem;

  p {
    max-width: 52ch;
    margin: 0;
    font-size: 1.125rem;
    line-height: 1.55;
    color: ${QUIET};
  }
  p.skill-name {
    font-size: 1.0625rem;
  }
  p.fact {
    margin: 0.75rem 0 0.35rem;
    font-weight: 600;
    color: #fff;
  }
  h2 {
    margin: 0.35rem 0 0;
    font-family: ${serif};
    font-style: normal;
    font-weight: 400;
    font-size: clamp(2rem, 3vw, 2.625rem);
    line-height: 1.12;
    letter-spacing: -0.015em;
    text-wrap: balance;
  }
  h2 a {
    text-decoration: none;
  }

  @media (min-width: 861px) {
    ${Piece}[data-wide] & {
      display: grid;
      grid-template-columns: 7fr 5fr;
      gap: 3rem;
    }
    ${Piece}[data-wide] & h2 {
      font-size: clamp(2.5rem, 4.4vw, 3.75rem);
    }
    ${Piece}[data-wide] & p.fact {
      margin-top: 0;
    }
  }
`;

export const Stage = styled.div`
  position: relative;
  overflow: hidden;
  aspect-ratio: ${(p) => SHAPES[p.shape || "pair"]};
  border-radius: 6px;
  background: ${(p) => TONES[p.tone]};

  > p {
    margin: 0;
    padding: 0 6% 1.5rem;
    font-size: 1rem;
    color: #fff;
  }

  @media (max-width: 600px) {
    aspect-ratio: ${(p) => PHONE_SHAPES[p.shape || "pair"]};
  }
`;

/* A product screen centered on its stage. On phones a wide one is enlarged and
   cropped from the side named by data-keep, so it stays readable. */
export const Screen = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;

  img,
  video {
    display: block;
    width: 86%;
    height: auto;
    border-radius: 6px;
    background: #fff;
  }

  @media (max-width: 600px) {
    &[data-keep] {
      display: flex;
      align-items: center;
    }
    &[data-keep="right"] {
      justify-content: flex-end;
    }
    &[data-keep] img,
    &[data-keep] video {
      flex: none;
      width: 132%;
    }
    &[data-keep="left"] > :first-child {
      margin-left: 7%;
    }
    &[data-keep="right"] > :first-child {
      margin-right: 7%;
    }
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
  border-radius: 4px;
  background: ${HEADER};
  color: #fff;
  cursor: pointer;

  &:hover {
    background: #000;
  }
`;

export const FilterPanel = styled.div`
  position: absolute;
  inset: 9% 8%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  box-sizing: border-box;
  padding: clamp(1rem, 2vw, 1.5rem);
  border-radius: 6px;
  background: #fff;
  color: ${INK};

  button {
    position: relative;
  }
  button:focus-visible {
    outline-color: ${INK};
  }
  ul {
    flex: 1;
    display: grid;
    gap: 0.4rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  p {
    margin: 0;
    font-size: 1rem;
    color: ${SOFT};
  }

  @media (max-width: 600px) {
    position: relative;
    inset: auto;
    margin: 8%;

    li {
      height: 2rem;
    }
    button {
      padding: 0 0.6rem;
    }
  }
`;

export const FilterBar = styled.li`
  display: flex;
  align-items: stretch;
  background: linear-gradient(90deg, ${RULE} 1px, transparent 1px) 0 0 / 20% 100%;

  span {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    padding: 0 0.6rem;
    border-radius: 3px;
    background: ${(p) => DEPT[p.dept]};
    font-size: 1rem;
    line-height: 1.1;
    white-space: nowrap;
    transition: background-color 0.2s ease-out;
  }
  &[data-out="true"] span {
    background: #eef0f2;
    color: ${SOFT};
  }

  @media (prefers-reduced-motion: reduce) {
    span {
      transition: none;
    }
  }
`;

export const LayeredScreens = styled.div`
  img {
    position: absolute;
    display: block;
    height: auto;
    border-radius: 6px;
  }
  img:first-child {
    top: 8%;
    left: 8%;
    width: 150%;
  }
  img:last-child {
    right: -14%;
    bottom: -6%;
    width: 84%;
    box-shadow: 0 0 0 6px ${DEPT.Engineering};
  }
`;

export const RunSheet = styled.ol`
  position: absolute;
  inset: 0 8%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem;
    padding: clamp(0.7rem, 1.6vw, 1.25rem) 0;
    font-size: clamp(1.25rem, 2.2vw, 1.75rem);
    line-height: 1.2;
  }
  li + li {
    border-top: 1px solid #4a4e52;
  }
  strong {
    font-weight: 400;
    color: ${DEPT.Product};
  }
  small {
    display: block;
    margin-top: 0.4rem;
    font-size: 1rem;
    color: ${QUIET};
  }
  li[data-result="Failed"] strong {
    color: #ff9d94;
    font-weight: 600;
  }
`;

export const ReviewField = styled.div`
  display: grid;
  grid-template-columns: repeat(65, 1fr);
  gap: clamp(3px, 0.45vw, 7px);
  padding: clamp(2.5rem, 6vw, 5rem) 6% 1.5rem;

  i {
    aspect-ratio: 1;
    background: ${DEPT.Creative};
  }

  @media (max-width: 860px) {
    grid-template-columns: repeat(25, 1fr);
  }
`;

export const GalleryFooter = styled.footer`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2rem;
  padding: 2rem 0 4rem;
  border-top: 1px solid ${LINE};
  font-size: 1.125rem;
`;
