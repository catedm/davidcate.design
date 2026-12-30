import React from "react";
import { PreviewClip } from "./PreviewClip";
import { Stage, RunSheet, EvalSheet, ReviewField } from "../../styles";
import scenarioClip from "../../assets/scenario-planning-preview.mp4";
import scenarioPoster from "../../assets/scenario-planning-preview-poster.webp";
import gridClip from "../../assets/capacity-grid-before-after.mp4";
import gridPoster from "../../assets/capacity-grid-before-after-poster.webp";
import filterClip from "../../assets/timeline-filtering-preview.mp4";
import filterPoster from "../../assets/timeline-filtering-preview-poster.webp";
import compareClip from "../../assets/compare-scenarios-preview.mp4";
import comparePoster from "../../assets/compare-scenarios-preview-poster.webp";
import libraryClip from "../../assets/component-library-preview.mp4";
import libraryPoster from "../../assets/component-library-preview-poster.webp";

const clipStage = (tone, clip) => () => (
  <Stage tone={tone}>
    <PreviewClip {...clip} />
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

// Sample questions and results, invented for this picture.
const EVALS = [
  { ask: "Are there duplicates?", right: 5 },
  { ask: "Which rows are missing a field?", right: 5 },
  { ask: "What starts next quarter?", right: 3 },
  { ask: "Which projects have no owner?", right: 5 },
];

const EvalStage = () => (
  <Stage tone="umber">
    <EvalSheet>
      {EVALS.map(({ ask, right }) => (
        <li key={ask}>
          <span>{ask}</span>
          <div role="img" aria-label={`Right ${right} times out of 5`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <i key={n} data-right={n <= right} />
            ))}
          </div>
        </li>
      ))}
    </EvalSheet>
    <p>Sample questions, each asked five times</p>
  </Stage>
);

const REVIEWS = 325;

const ReviewStage = () => (
  <Stage tone="plum">
    <ReviewField role="img" aria-label={`${REVIEWS} small squares, one for each merge request reviewed`}>
      {Array.from({ length: REVIEWS }, (_, i) => (
        <i key={i} />
      ))}
    </ReviewField>
  </Stage>
);

// The picture for each piece on /work, by the path of its page.
export const stages = {
  "/visual-design": clipStage("oxblood", {
    src: scenarioClip,
    poster: scenarioPoster,
    width: 1280,
    height: 720,
    label: "Scenario Planning, scrolling the timeline and the capacity grid",
  }),
  "/work/agent-evals": EvalStage,
  "/work/capacity-grid": clipStage("slate", {
    src: gridClip,
    poster: gridPoster,
    width: 1280,
    height: 1000,
    label: "The same capacity grid loading before the fix and after it",
  }),
  "/work/timeline-filtering": clipStage("plum", {
    src: filterClip,
    poster: filterPoster,
    width: 1280,
    height: 720,
    label: "A filtered timeline above a filtered capacity grid",
  }),
  "/work/compare-scenarios": clipStage("teal", {
    src: compareClip,
    poster: comparePoster,
    width: 1280,
    height: 720,
    label: "Compare scenarios, opening a row to see the projects behind a number",
  }),
  "/work/component-library": clipStage("navy", {
    src: libraryClip,
    poster: libraryPoster,
    width: 1280,
    height: 720,
    label: "One view as a Figma design, as Storybook components and as the finished product",
  }),
  "/work/release-checks": ReleaseStage,
  "/work/mentoring": ReviewStage,
};
