import styled from "styled-components";
import { INK, SOFT, RULE, OXBLOOD, DEPT, sans } from "./palette";

export const DesignPage = styled.main`
  width: 100%;
  align-self: stretch;
  position: relative;
  isolation: isolate; /* keeps the moving backdrop just behind the page */
  font-family: ${sans};
  color: ${INK};

  h3 {
    font-family: ${sans}; /* over the site-wide heading font */
  }
  a:focus-visible,
  video:focus-visible,
  button:focus-visible {
    outline: 3px solid ${OXBLOOD};
    outline-offset: 3px;
  }
`;

export const DesignHero = styled.header`
  position: relative;
  max-width: 1184px;
  box-sizing: border-box;
  margin: 0 auto;
  padding: 2rem 2rem 5rem;
  color: #fff;

  && a {
    color: #fff;
    font-size: 1.125rem;
    text-underline-offset: 0.25em;
  }
  && a:focus-visible {
    outline-color: #fff;
  }
  h1 {
    border: 0;
    margin: 5rem 0 1.5rem;
    font-family: ${sans};
    font-weight: 500;
    font-size: clamp(2.75rem, 6.5vw, 5.25rem);
    line-height: 1.05;
    letter-spacing: -0.03em;
    text-wrap: balance;
  }
  p {
    max-width: 52ch;
    margin: 0;
    font-size: 1.375rem;
    line-height: 1.5;
  }
  @media (prefers-reduced-motion: reduce) {
    button {
      display: none; /* nothing is moving */
    }
  }

  @media (max-width: 710px) {
    padding: 1.5rem 1.25rem 5rem;
    h1 {
      margin-top: 3rem;
    }
    p {
      font-size: 1.25rem;
    }
  }
`;

export const DesignSheet = styled.div`
  background: #fff;
  padding: 0 2rem;

  footer {
    max-width: 1120px;
    margin: 0 auto;
    padding: 2rem 0 4rem;
    border-top: 1px solid ${INK};
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 2rem;
    font-size: 1.125rem;
  }
  a {
    color: ${OXBLOOD};
    text-underline-offset: 0.2em;
  }

  @media (max-width: 710px) {
    padding: 0 1.25rem;
  }
`;

export const Work = styled.section`
  max-width: 1120px;
  margin: 0 auto;
  padding: 5rem 0;

  h2 {
    margin: 4rem 0 0.75rem;
    font-style: normal;
    font-family: ${sans};
    font-weight: 500;
    font-size: clamp(1.875rem, 2.9vw, 2.625rem);
    line-height: 1.15;
    letter-spacing: -0.015em;
    text-wrap: balance;
  }
  p {
    max-width: 62ch;
    margin: 0 0 1.5rem;
    font-size: 1.25rem;
    line-height: 1.6;
  }
  > figure + p {
    margin-top: 1.5rem;
  }
  > h2:first-child {
    margin-top: 0;
  }
  > h3 {
    margin: 3rem 0 0.75rem;
    font-size: 1.5rem;
    font-weight: 600;
    line-height: 1.3;
  }
  > ul {
    max-width: 62ch;
    margin: 0 0 2rem;
    padding-left: 1.25rem;
    font-size: 1.25rem;
    line-height: 1.6;
  }
  > ul li + li {
    margin-top: 0.35rem;
  }
  p.note {
    margin: 0.75rem 0 3rem;
    font-size: 1.125rem;
    color: ${SOFT};
  }

  @media (max-width: 710px) {
    padding: 3rem 0;
  }
`;

export const Media = styled.figure`
  margin: 0;

  & + & {
    margin-top: 2.5rem;
  }

  img,
  video {
    display: block;
    width: 100%;
    height: auto;
    border: 1px solid ${RULE};
    box-sizing: border-box;
  }
  figcaption {
    margin-top: 0.75rem;
    font-size: 1.125rem;
    line-height: 1.5;
    color: ${SOFT};
  }
`;

export const ClipChapters = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin: 0;
  padding: 0;
  border: 1px solid ${RULE};
  border-top: 0;

  li + li {
    border-left: 1px solid ${RULE};
  }
  button {
    width: 100%;
    height: 100%;
    min-height: 3rem;
    padding: 0.75rem 1rem;
    border: 0;
    background: #fff;
    color: ${INK};
    font: 400 1rem/1.35 ${sans};
    text-align: left;
    cursor: pointer;
  }
  button:hover {
    background: #f1f2f4;
  }
  button:focus-visible {
    outline-offset: -3px;
  }
  span {
    color: ${SOFT};
    font-variant-numeric: tabular-nums;
    margin-right: 0.35rem;
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    li + li {
      border-left: 0;
      border-top: 1px solid ${RULE};
    }
  }
`;

export const VideoFrame = styled.div`
  aspect-ratio: 16 / 9;
  background: ${INK};

  iframe {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
  }
`;

/* Before/after filter demo */

export const DemoFrame = styled.div`
  border: 1px solid ${INK};
`;

export const ModeSwitch = styled.fieldset`
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 0;
  padding: 0;
  border: 0;
  border-bottom: 1px solid ${INK};

  legend {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  label {
    position: relative;
    cursor: pointer;
  }
  input {
    position: absolute;
    opacity: 0;
    inset: 0;
    margin: 0;
    cursor: pointer;
  }
  span {
    display: block;
    height: 100%;
    box-sizing: border-box;
    padding: 0.9rem 1.25rem;
    font-size: 1.0625rem;
    line-height: 1.35;
  }
  input:checked + span {
    background: ${INK};
    color: #fff;
  }
  input:focus-visible + span {
    outline: 3px solid ${OXBLOOD};
    outline-offset: 3px;
  }
`;

export const DemoViews = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;

  > * + * {
    border-left: 1px solid ${RULE};
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    > * + * {
      border-left: 0;
      border-top: 1px solid ${RULE};
    }
  }
`;

export const DemoView = styled.div`
  min-width: 0;
  padding: 1.25rem;

  h3 {
    margin: 0 0 0.75rem;
    font-size: 1.125rem;
    font-weight: 600;
  }
  ul {
    list-style: none;
    margin: 1rem 0 0;
    padding: 0;
    min-height: 15rem;
  }

  @media (max-width: 860px) {
    ul {
      min-height: 0;
    }
  }
`;

export const FilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const FilterChip = styled.button`
  min-height: 2.25rem;
  padding: 0 0.85rem;
  border: 1px solid ${SOFT};
  border-radius: 4px;
  background: #fff;
  color: ${INK};
  font: 400 1rem ${sans};
  cursor: pointer;

  &:hover {
    border-color: ${INK};
    box-shadow: inset 0 0 0 1px ${INK};
  }
  &[aria-pressed="true"] {
    background: ${(p) => DEPT[p.dept]};
    border-color: ${INK};
    font-weight: 600;
  }
`;

export const TimelineRow = styled.li`
  display: grid;
  grid-template-columns: 8.5rem 1fr;
  gap: 0.75rem;
  align-items: center;
  height: 2.5rem;
  font-size: 1rem;

  > div {
    position: relative;
    height: 1.5rem;
    background: #f1f2f4;
  }
`;

export const TimelineBar = styled.span`
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 3px;
  background: ${(p) => DEPT[p.dept]};
`;

export const CapacityRow = styled.li`
  display: grid;
  grid-template-columns: 3.75rem repeat(6, 1fr);
  gap: 2px;
  align-items: center;
  height: 2.5rem;
  font-size: 1rem;
`;

export const CapacityCell = styled.span`
  display: grid;
  place-items: center;
  height: 2rem;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
  background: ${(p) => `rgba(76, 98, 158, ${0.06 + (p.load / 100) * 0.4})`};
`;

export const DemoStatus = styled.div`
  padding: 1rem 1.25rem;
  border-top: 1px solid ${RULE};
  font-size: 1.0625rem;
  line-height: 1.5;

  @media (min-width: 711px) {
    min-height: 3.6rem;
  }
`;
