import React, { useState } from "react";
import { WorkPage } from "./WorkPage";
import { ModeToggle } from "./ModeToggle";
import { DemoFrame, DemoBody, DemoStatus, RunList } from "../../styles";

// Sample results, invented for this demo.
const RESULTS = [true, false, true, false, false];

const RunsDemo = () => {
  const [runs, setRuns] = useState("one");
  const results = runs === "one" ? RESULTS.slice(0, 1) : RESULTS;
  return (
    <DemoFrame>
      <ModeToggle
        name="runs"
        legend="How many times to ask"
        value={runs}
        onChange={setRuns}
        options={[
          { value: "one", label: "Ask once" },
          { value: "five", label: "Ask five times" },
        ]}
      />
      <DemoBody>
        <h3>“Who is over capacity next month?”</h3>
        <RunList>
          {results.map((right, i) => (
            <li key={i} data-right={right}>
              {right ? "Right" : "Wrong"}
            </li>
          ))}
        </RunList>
      </DemoBody>
      <DemoStatus role="status">
        {runs === "one"
          ? "One right answer looks like a pass."
          : "Two right out of five. The agent isn’t ready, and one try would have hidden it."}
      </DemoStatus>
    </DemoFrame>
  );
};

const Mentoring = () => (
  <WorkPage
    title="Teaching the workflow"
    intro="I try to leave a team able to do the work without me. That means careful code review, guidelines people can look up, and training built around the real task."
  >
    <h2>Learn it, then hand it on</h2>
    <p>
      I was loaned to Smartsheet’s agent engineering team with no background in evals, the tests that
      check whether an AI agent gives right answers. Within a few weeks I owned them for two product
      lines.
    </p>
    <p>
      Evals only ran in the CI pipeline, so every change meant a long wait. I built a way to run them
      locally in minutes, then trained five engineers on the whole workflow so it didn’t depend on me.
      An agent can answer the same question differently each time, so a single pass isn’t enough.
    </p>
    <RunsDemo />
    <p className="note">An illustration with made-up results.</p>

    <h2>Code review across teams</h2>
    <p>
      At Smartsheet I’ve reviewed 325 merge requests from 43 people across 13 repositories. I use AI
      review agents for a first pass, and I still read the code myself for correctness, performance and
      accessibility.
    </p>

    <h2>Guidance that stays put</h2>
    <ul>
      <li>I wrote my team’s guidelines for how we test.</li>
      <li>
        I designed the frontend architecture for a new login experience and set its TypeScript
        standards, then handed it over with documentation and knowledge-sharing sessions.
      </li>
      <li>I’m the person my product area comes to with frontend questions.</li>
    </ul>
  </WorkPage>
);

export { Mentoring };
