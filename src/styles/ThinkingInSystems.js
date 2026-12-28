import styled from "styled-components";

const INK = "#222426";
const SOFT = "#5a5e63";
const RULE = "#d5d8db";
const WASH = "#f1f2f4";
const CHANGE = "#f2b134"; // the one change being followed
const OVER = "#c8372d";
const COOL = "#4c629e";
const serif = "'Vollkorn', Georgia, serif";
const sans = "'Archivo', 'Helvetica Neue', Arial, sans-serif";

export const MapList = styled.ol`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0 1.5rem;
  margin: 2rem 0;
  padding: 0;

  > li {
    position: relative;
  }
  > li + li::before {
    content: "";
    position: absolute;
    top: 4.75rem;
    left: -1.5rem;
    width: 1.5rem;
    border-top: 2px solid ${RULE};
    transition: border-color 0.4s;
  }
  > li[data-state="current"]::before,
  > li[data-state="done"]::before {
    border-color: ${CHANGE};
  }
  > li[data-state="still"][data-lit="true"]::before {
    border-color: ${INK};
  }
  > li[data-lit="false"] > div:first-child {
    border-style: dashed;
    border-color: #a9adb2;
    background: #fff;
  }
  > li[data-lit="false"] > div:first-child > * {
    opacity: 0.35;
  }
  > li[data-state="current"] > div:first-child {
    box-shadow: 0 0 0 2px ${INK};
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 1.25rem 0;
    > li + li::before {
      top: -1.25rem;
      left: 1.75rem;
      width: 0;
      height: 1.25rem;
      border-top: 0;
      border-left: 2px solid ${RULE};
    }
  }
`;

export const Station = styled.div`
  position: relative;
  box-sizing: border-box;
  height: 9.5rem;
  padding: 0.9rem;
  border: 1.5px solid ${INK};
  border-radius: 6px;
  background: #fff;
  transition: border-color 0.4s;

  > b {
    position: absolute;
    top: -9px;
    left: calc(50% - 9px);
    width: 18px;
    height: 18px;
    box-sizing: border-box;
    border-radius: 50%;
    border: 2px solid ${INK};
    background: ${CHANGE};
    z-index: 1;
  }
  > strong,
  > span {
    display: block;
    transition: opacity 0.4s;
  }
  > strong {
    font-size: 1.0625rem;
    font-weight: 600;
    line-height: 1.25;
  }
  > span {
    margin-top: 0.15rem;
    font-size: 0.875rem;
    line-height: 1.3;
    color: ${SOFT};
  }

  @media (max-width: 900px) {
    display: grid;
    grid-template-columns: 1fr 6.5rem;
    column-gap: 1rem;
    height: auto;
    > b {
      left: calc(1.75rem - 8px);
    }
  }
`;

export const StationArt = styled.div`
  position: absolute;
  left: 0.9rem;
  right: 0.9rem;
  bottom: 0.9rem;
  height: 2.75rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: opacity 0.4s;

  &[data-art="events"],
  &[data-art="worker"] {
    flex-direction: row;
    align-items: center;
  }
  i {
    display: block;
    height: 0.6rem;
    border-radius: 2px;
    background: #cdd2d8;
    transition: transform 0.9s cubic-bezier(0.3, 0, 0.2, 1) 0.4s, background 0.4s 0.4s;
  }
  .bar {
    width: 60%;
  }
  .moving {
    width: 34%;
  }
  .short {
    width: 48%;
    margin-left: 30%;
  }
  .dot,
  .tick {
    width: 0.9rem;
    height: 0.9rem;
    border-radius: 50%;
  }
  .tick {
    border-radius: 3px;
  }
  .total {
    height: 0.85rem;
    width: 70%;
  }
  .load {
    width: 78%;
    background: ${COOL};
    transform-origin: left;
  }
  .light {
    width: 38%;
  }

  [data-state="waiting"] & .load {
    transform: scaleX(0);
  }
  [data-state="current"] & .moving,
  [data-state="done"] & .moving {
    transform: translateX(110%);
    background: ${CHANGE};
  }
  [data-state="current"] & .dot,
  [data-state="current"] & .tick,
  [data-state="current"] & .new,
  [data-state="current"] & .total,
  [data-state="done"] & .new {
    background: ${CHANGE};
  }
  i:nth-child(2) {
    transition-delay: 0.6s;
  }
  i:nth-child(3) {
    transition-delay: 0.8s;
  }
  i:nth-child(4) {
    transition-delay: 1s;
  }
  [data-state="current"] & .over {
    width: 100%;
    background: linear-gradient(90deg, ${COOL} 78%, ${OVER} 78%);
  }

  @media (max-width: 900px) {
    position: static;
    grid-column: 2;
    grid-row: 1 / span 2;
  }
  @media (prefers-reduced-motion: reduce) {
    i {
      transition: none;
    }
  }
`;

export const Support = styled.div`
  position: relative;
  margin-top: 1.25rem;
  padding: 0.5rem 0.75rem;
  border-radius: 4px;
  background: ${WASH};
  font-size: 0.9375rem;
  line-height: 1.3;
  text-align: center;
  transition: color 0.4s, background 0.4s;

  &::before {
    content: "";
    position: absolute;
    left: 50%;
    top: -1.25rem;
    height: 1.25rem;
    border-left: 2px solid ${RULE};
  }
  &[data-lit="false"] {
    background: transparent;
    color: #85898e;
  }

  @media (max-width: 900px) {
    margin: 0.35rem 0 0 3rem;
    text-align: left;
    &::before {
      display: none;
    }
  }
`;

const flatButton = `
  border: 0;
  background: #fff;
  color: ${INK};
  font: 400 1.0625rem/1.35 ${sans};
  text-align: left;
  cursor: pointer;
`;

export const StageButtons = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1px solid ${INK};

  button {
    ${flatButton}
    padding: 0.85rem 1.1rem;
  }
  button + button {
    border-left: 1px solid ${RULE};
  }
  button span {
    display: block;
    font-size: 0.9375rem;
    color: ${SOFT};
  }
  button:hover {
    background: ${WASH};
  }
  button[aria-pressed="true"] {
    background: ${INK};
    color: #fff;
  }
  button[aria-pressed="true"] span {
    color: #d5d8db;
  }

  @media (max-width: 710px) {
    grid-template-columns: 1fr 1fr;
    button:nth-child(3) {
      border-left: 0;
    }
    button:nth-child(n + 3) {
      border-top: 1px solid ${RULE};
    }
  }
`;

export const Narration = styled.div`
  min-height: 9.5rem;

  && h3 {
    margin: 0 0 0.5rem;
    font-family: ${serif};
    font-size: 1.625rem;
    font-weight: 400;
    line-height: 1.25;
  }
  && p {
    margin: 0;
  }
  &[data-split="true"] {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 1.5rem 3rem;
    margin-top: 1.75rem;
  }
  && .ask {
    font-family: ${serif};
    font-size: 1.375rem;
    line-height: 1.35;
  }
  .ask span {
    display: block;
    margin-bottom: 0.4rem;
    font: 400 1rem/1.4 ${sans};
    color: ${SOFT};
  }

  @media (max-width: 710px) {
    min-height: 13rem;
    &[data-split="true"] {
      grid-template-columns: 1fr;
      min-height: 19rem;
      align-content: start;
    }
  }
`;

export const FlowControls = styled.div`
  display: flex;
  gap: 0.75rem;

  button {
    ${flatButton}
    min-height: 2.75rem;
    padding: 0.5rem 0.75rem;
    text-align: center;
  }
  .play {
    flex: 0 0 7.5rem;
    background: ${INK};
    color: #fff;
  }
  > div {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    border: 1px solid ${RULE};
  }
  > div button + button {
    border-left: 1px solid ${RULE};
  }
  > div button:hover {
    background: ${WASH};
  }
  > div button[aria-pressed="true"] {
    background: ${WASH};
    font-weight: 600;
    box-shadow: inset 0 -3px 0 ${CHANGE};
  }

  @media (max-width: 710px) {
    flex-direction: column;
    .play {
      flex: none;
    }
    > div {
      grid-template-columns: repeat(3, 1fr);
    }
    > div button:nth-child(4) {
      border-left: 0;
    }
    > div button:nth-child(n + 4) {
      border-top: 1px solid ${RULE};
    }
  }
`;

export const Moments = styled.ul`
  && {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem 3rem;
    max-width: none;
    margin: 1.5rem 0 0;
    padding: 0;
  }
  && li + li {
    margin-top: 0;
  }
  && h3 {
    margin: 0 0 0.5rem;
    font-size: 1.1875rem;
    font-weight: 600;
    line-height: 1.3;
  }
  p {
    margin: 0;
  }

  @media (max-width: 860px) {
    && {
      grid-template-columns: 1fr;
    }
  }
`;
