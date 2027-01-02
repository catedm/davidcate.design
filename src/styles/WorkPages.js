import styled from "styled-components";
import { INK, SOFT, RULE, DEPT, sans } from "./palette";

const GOOD = "#1d6b3a";
const BAD = "#a11212";
const LINK = "#1d3169";

/* Two figures side by side */

export const MediaPair = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin: 0 0 2rem;

  && figure + figure {
    margin-top: 0;
  }

  @media (max-width: 710px) {
    grid-template-columns: 1fr;
  }
`;

/* Demo pieces shared by the /work pages */

export const DemoBody = styled.div`
  padding: 1.25rem;

  h3 {
    margin: 0 0 1rem;
    font-family: ${sans};
    font-size: 1.125rem;
    font-weight: 600;
  }
`;

export const DemoButton = styled.button`
  min-height: 2.75rem;
  margin-top: 1.25rem;
  padding: 0 1.1rem;
  border: 1px solid ${INK};
  border-radius: 4px;
  background: ${INK};
  color: #fff;
  font: 400 1rem ${sans};
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #000;
  }
  &:disabled {
    opacity: 0.55;
    cursor: default;
  }
`;

export const CheckRow = styled.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 2.75rem;
  padding: 0.3rem 0;
  font-size: 1.0625rem;
  line-height: 1.35;
  cursor: pointer;

  input {
    flex: none;
    width: 1.25rem;
    height: 1.25rem;
    margin: 0;
    accent-color: ${INK};
  }
`;

export const PlanRow = styled.div`
  display: grid;
  grid-template-columns: 7rem 1fr;
  gap: 0.75rem;
  align-items: center;
  height: 3rem;
  font-size: 1rem;

  > div {
    position: relative;
    height: 2rem;
    background: #f1f2f4;
  }
`;

export const PlanBar = styled.span`
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 3px;
  background: ${(p) => DEPT[p.dept]};
  transition: left 0.25s ease-out;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const CompareTable = styled.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  text-align: left;

  th {
    padding: 0 0.75rem 0.5rem 0;
    font-size: 1rem;
    font-weight: 400;
    color: ${SOFT};
    vertical-align: bottom;
  }
  td {
    padding: 0.75rem 0.75rem 0.75rem 0;
    border-top: 1px solid ${RULE};
    font-size: 1.375rem;
    font-variant-numeric: tabular-nums;
  }

  @media (max-width: 710px) {
    td {
      font-size: 1.125rem;
    }
  }
`;

export const RunList = styled.ol`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.5rem;
  margin: 0;
  padding: 0;

  li {
    display: grid;
    place-items: center;
    height: 3rem;
    border: 1px solid ${GOOD};
    border-radius: 3px;
    color: ${GOOD};
    font-size: 1rem;
  }
  li[data-right="false"] {
    border-color: ${BAD};
    background: ${BAD};
    color: #fff;
  }
`;

export const StageButton = styled.button`
  min-height: 2.5rem;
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
    border-color: ${INK};
    background: ${INK};
    color: #fff;
  }
`;

export const StageList = styled.ol`
  list-style: none;
  margin: 1.25rem 0 0;
  padding: 0;

  li {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.7rem 0;
    border-top: 1px solid ${RULE};
    font-size: 1.0625rem;
  }
  strong {
    font-weight: 600;
    color: ${GOOD};
  }
  li[data-result="Failed"] strong {
    color: ${BAD};
  }
  li[data-result="Not run"] {
    color: ${SOFT};
  }
  li[data-result="Not run"] strong {
    font-weight: 400;
    color: ${SOFT};
  }
`;

export const ColumnList = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.25rem 0 0;
  padding: 0;

  li {
    padding: 0.6rem 0.9rem;
    border: 1px solid ${RULE};
    background: #f1f2f4;
    font-size: 1rem;
  }
  li[data-needed="true"] {
    border-color: ${GOOD};
    background: #fff;
    color: ${GOOD};
    font-weight: 600;
  }
  li[data-missing="true"] {
    border: 1px dashed ${BAD};
    background: #fff;
    color: ${BAD};
    font-weight: 600;
  }
`;

export const AgentItems = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    display: grid;
    grid-template-columns: 5rem minmax(0, 1fr);
    gap: 0.75rem;
    align-items: center;
    min-height: 3.75rem;
    padding: 0.5rem 0;
    font-size: 1.0625rem;
    line-height: 1.4;
  }
  li + li {
    border-top: 1px solid ${RULE};
  }
  strong {
    font-weight: 600;
  }
  li[data-type="Plan"] strong {
    color: ${GOOD};
  }
  li:not([data-type="Plan"]) span {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.9375rem;
    overflow-wrap: anywhere;
  }
  li[data-hidden="true"],
  li[data-hidden="true"] strong {
    color: ${SOFT};
    font-weight: 400;
  }
  li[data-hidden="true"] span {
    font-family: ${sans};
  }
`;

export const CaptionFields = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  label {
    display: grid;
    gap: 0.4rem;
    font-size: 1rem;
  }
  input {
    box-sizing: border-box;
    width: 100%;
    min-height: 2.75rem;
    padding: 0 0.75rem;
    border: 1px solid ${SOFT};
    border-radius: 4px;
    background: #fff;
    color: ${INK};
    font: 400 1.0625rem ${sans};
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const CaptionPreview = styled.div`
  margin-top: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid ${RULE};
  overflow-wrap: anywhere;

  && p {
    margin: 0;
    font-size: 1.125rem;
    line-height: 1.5;
  }
  && p.tags {
    margin-top: 0.75rem;
    color: ${LINK};
  }
`;

export const SignInCard = styled.div`
  box-sizing: border-box;
  max-width: 20rem;
  margin: 0 auto;
  padding: 1.5rem;
  border: 1px solid ${RULE};
  border-radius: 8px;

  && p {
    margin: 0;
    padding: 0.65rem 0.75rem;
    border: 1px solid ${SOFT};
    border-radius: 4px;
    font-size: 1.0625rem;
    line-height: 1.4;
  }
  button {
    width: 100%;
  }
`;
