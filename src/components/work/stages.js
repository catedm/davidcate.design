import React, { useState } from "react";
import { PreviewClip } from "./PreviewClip";
import {
  Stage,
  Screen,
  FilterRow,
  FilterChip,
  FilterPanel,
  FilterBar,
  LayeredScreens,
  RunSheet,
  ReviewField,
} from "../../styles";
import scenarioClip from "../../assets/scenario-planning-preview.mp4";
import scenarioPoster from "../../assets/scenario-planning-live-poster.webp";
import gridClip from "../../assets/capacity-grid-before-after.mp4";
import gridPoster from "../../assets/capacity-grid-before-after-poster.webp";
import compareImage from "../../assets/compare-scenarios-live.webp";
import storybookImage from "../../assets/figma-to-production-poster.webp";
import pickerImage from "../../assets/date-picker-shipped.webp";

const ScenarioStage = () => (
  <Stage tone="oxblood" shape="wide">
    <Screen data-keep="left">
      <PreviewClip
        src={scenarioClip}
        poster={scenarioPoster}
        width="1280"
        height="720"
        label="Scenario Planning, scrolling the timeline and the capacity grid"
      />
    </Screen>
  </Stage>
);

const GridStage = () => (
  <Stage tone="slate">
    <Screen>
      <PreviewClip
        src={gridClip}
        poster={gridPoster}
        width="1280"
        height="1000"
        label="The same capacity grid loading before the fix and after it"
      />
    </Screen>
  </Stage>
);

// Sample data, invented for this page. Start and length in tenths.
const PROJECTS = [
  { name: "Brand refresh", dept: "Creative", start: 0, span: 4 },
  { name: "Search rebuild", dept: "Engineering", start: 1, span: 6 },
  { name: "Pricing", dept: "Product", start: 3, span: 3 },
  { name: "Launch film", dept: "Creative", start: 5, span: 4 },
  { name: "Mobile sync", dept: "Engineering", start: 6, span: 4 },
];
const DEPARTMENTS = ["Creative", "Engineering", "Product"];

const FilterStage = () => {
  const [dept, setDept] = useState("Engineering");
  return (
    <Stage tone="pink" shape="panel">
      <FilterPanel>
        <FilterRow role="group" aria-label="Filter the sample timeline by department">
          {DEPARTMENTS.map((name) => (
            <FilterChip
              key={name}
              type="button"
              dept={name}
              aria-pressed={dept === name}
              onClick={() => setDept(dept === name ? null : name)}
            >
              {name}
            </FilterChip>
          ))}
        </FilterRow>
        <ul>
          {PROJECTS.map(({ name, dept: owner, start, span }) => (
            <FilterBar key={name} dept={owner} data-out={Boolean(dept) && dept !== owner}>
              <span style={{ marginLeft: `${start * 10}%`, width: `${span * 10}%` }}>{name}</span>
            </FilterBar>
          ))}
        </ul>
        <p>Sample data. Pick a department.</p>
      </FilterPanel>
    </Stage>
  );
};

const CompareStage = () => (
  <Stage tone="mint" shape="wide">
    <Screen data-keep="right">
      <img
        src={compareImage}
        alt="Compare scenarios: the current plan beside two scenarios, with each difference marked in green or red"
        width="1600"
        height="900"
        loading="lazy"
      />
    </Screen>
  </Stage>
);

const LibraryStage = () => (
  <Stage tone="blue">
    <LayeredScreens>
      <img
        src={storybookImage}
        alt="Compare scenarios in Storybook, with its parts listed in the sidebar"
        width="1600"
        height="900"
        loading="lazy"
      />
      <img
        src={pickerImage}
        alt="The shipped date range picker"
        width="1200"
        height="600"
        loading="lazy"
      />
    </LayeredScreens>
  </Stage>
);

const RUN = [
  { step: "Sign in", result: "Passed" },
  { step: "Create a plan", result: "Passed" },
  { step: "Wait for setup", result: "Passed" },
  { step: "Check the page", result: "Failed", note: "A toolbar button is missing" },
];

const ReleaseStage = () => (
  <Stage tone="ink">
    <RunSheet>
      {RUN.map(({ step, result, note }) => (
        <li key={step} data-result={result}>
          <span>
            {step}
            {note && <small>{note}</small>}
          </span>
          <strong>{result}</strong>
        </li>
      ))}
    </RunSheet>
  </Stage>
);

const REVIEWS = 325;

const ReviewStage = () => (
  <Stage tone="oxblood" shape="band">
    <ReviewField role="img" aria-label={`${REVIEWS} small squares, one for each merge request reviewed`}>
      {Array.from({ length: REVIEWS }, (_, i) => (
        <i key={i} />
      ))}
    </ReviewField>
    <p>One square for each review.</p>
  </Stage>
);

// The picture for each piece on /work, by the path of its page.
export const stages = {
  "/visual-design": ScenarioStage,
  "/work/capacity-grid": GridStage,
  "/work/timeline-filtering": FilterStage,
  "/work/compare-scenarios": CompareStage,
  "/work/component-library": LibraryStage,
  "/work/release-checks": ReleaseStage,
  "/work/mentoring": ReviewStage,
};
