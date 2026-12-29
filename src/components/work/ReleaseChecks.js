import React, { useState } from "react";
import { WorkPage } from "./WorkPage";
import {
  DemoFrame,
  DemoBody,
  DemoStatus,
  FilterRow,
  StageButton,
  StageList,
} from "../../styles";

const STAGES = ["Sign in", "Create a plan", "Wait for setup", "Check the page"];

const StagesDemo = () => {
  const [broken, setBroken] = useState(null); // index of the failing stage, or null

  const result = (i) => {
    if (broken === null || i < broken) return "Passed";
    return i === broken ? "Failed" : "Not run";
  };

  return (
    <DemoFrame>
      <DemoBody>
        <h3>Break something</h3>
        <FilterRow role="group" aria-label="Choose what breaks">
          <StageButton type="button" aria-pressed={broken === null} onClick={() => setBroken(null)}>
            Nothing
          </StageButton>
          {STAGES.map((stage, i) => (
            <StageButton key={stage} type="button" aria-pressed={broken === i} onClick={() => setBroken(i)}>
              {stage}
            </StageButton>
          ))}
        </FilterRow>
        <StageList>
          {STAGES.map((stage, i) => (
            <li key={stage} data-result={result(i)}>
              <span>{stage}</span>
              <strong>{result(i)}</strong>
            </li>
          ))}
        </StageList>
      </DemoBody>
      <DemoStatus role="status">
        {broken === null
          ? "All four stages pass, so any open alert for this team clears."
          : `Alert: failed at “${STAGES[broken]}”, with the repository and change that triggered the run. It stays open until a run passes.`}
      </DemoStatus>
    </DemoFrame>
  );
};

const ReleaseChecks = () => (
  <WorkPage
    title="Checks on every release"
    intro="Scenario Planning relies on services and a shared view that other teams release on their own schedule. I built a test that uses the product the way a customer would, and added it to those teams’ deploy pipelines."
  >
    <h2>Testing the gap between teams</h2>
    <p>
      Nothing tested all of those parts together, so a change that looked safe on its own could still
      break the feature. I was on loan to another team at the time and picked this
      up alongside that work.
    </p>
    <p>
      The test signs in, creates a real plan, waits for setup and checks that the page works. It runs in
      three teams’ pipelines, so a break shows up with the deploy that caused it.
    </p>

    <h2>An alert that says what to do</h2>
    <p>
      Whoever gets the alert shouldn’t have to hunt for the cause. Every run reports to Datadog with the
      stage that failed and the change that triggered it. Pick a stage to break.
    </p>
    <StagesDemo />
    <p className="note">A simplified version of the test and its alert, made for this page.</p>
    <p>
      Alerts are tracked separately for each team, so one team’s passing run can’t hide another team’s
      failure. Early on, the test caught a real bug: a missing toolbar button that customers use for
      filtering.
    </p>

    <h2>Less work for the next change</h2>
    <ul>
      <li>
        I wrote Playwright tests covering the whole of our older Resource Management app, and they run
        in CI.
      </li>
      <li>
        I built a codemod with Claude Code that moved all of our frontend tests to Vitest when we
        switched to a single repository.
      </li>
    </ul>
  </WorkPage>
);

export { ReleaseChecks };
