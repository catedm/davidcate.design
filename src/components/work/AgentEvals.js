import React, { useState } from "react";
import { Link } from "react-router-dom";
import { WorkPage } from "./WorkPage";
import { ModeToggle } from "./ModeToggle";
import {
  DemoFrame,
  DemoBody,
  DemoStatus,
  FilterRow,
  StageButton,
  RunList,
  ColumnList,
} from "../../styles";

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
        <h3>“Are there duplicates in my portfolio?”</h3>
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

// A made-up sheet, and questions that do or don't fit it.
const COLUMNS = ["Project", "Owner", "Start date", "End date", "Status"];
const QUESTIONS = [
  {
    ask: "Which projects have no owner?",
    needs: "Owner",
    status: "The sheet has an Owner column, so there’s a right answer to check against.",
  },
  {
    ask: "How many projects are in each industry?",
    needs: "Industry",
    status: "There’s no Industry column. Any number the agent gives is made up.",
  },
  {
    ask: "What starts next quarter?",
    needs: "Start date",
    status:
      "The column exists, but “next quarter” could mean the calendar or the company’s own year. People have to agree on that first.",
  },
];

const FieldsDemo = () => {
  const [picked, setPicked] = useState(1);
  const { needs, status } = QUESTIONS[picked];
  const missing = !COLUMNS.includes(needs);
  return (
    <DemoFrame>
      <DemoBody>
        <h3>Can this sheet answer the question?</h3>
        <FilterRow role="group" aria-label="Choose a question">
          {QUESTIONS.map(({ ask }, i) => (
            <StageButton key={ask} type="button" aria-pressed={picked === i} onClick={() => setPicked(i)}>
              {ask}
            </StageButton>
          ))}
        </FilterRow>
        <ColumnList aria-label="Columns in the sheet">
          {COLUMNS.map((column) => (
            <li key={column} data-needed={column === needs}>
              {column}
            </li>
          ))}
          {missing && <li data-missing="true">{needs}: not in the sheet</li>}
        </ColumnList>
      </DemoBody>
      <DemoStatus role="status">{status}</DemoStatus>
    </DemoFrame>
  );
};

const AgentEvals = () => (
  <WorkPage
    title="Right answers from an AI agent"
    intro="I asked to join Smartsheet’s agent engineering team with no background in AI agents. Within a few weeks I owned the tests that decided whether a new one was ready to launch, for two product lines."
  >
    <h2>Wrong answers sound right</h2>
    <p>
      The agent answers questions about people’s own project data, such as whether a portfolio has
      duplicates or missing fields. When it gets one wrong, it sounds just as sure as when it’s right.
    </p>
    <p>
      Product had chosen a set of scenarios the agent had to handle before it could launch. Tests like
      these are called evals. The agent can answer the same question differently each time, so passing
      once doesn’t prove much.
    </p>
    <RunsDemo />
    <p className="note">An illustration with made-up results.</p>

    <h2>Test one scenario in minutes</h2>
    <p>
      The evals only ran in the CI pipeline. Every small change meant pushing code and waiting for a full
      run. I built a way to run them locally, so we could try a change on a single scenario and see the
      result in minutes.
    </p>
    <p>
      The changes weren’t only to prompts. They included the MCP tools the agent calls to get data, and
      the skill files that tell it how to do a job.
    </p>

    <h2>The goal wasn’t to pass the tests</h2>
    <p>
      It was to give real people right answers, and that changed what I looked for. Some of our prompts
      asked about fields that don’t exist in the data, so the agent had nothing to go on and would make
      something up. Others used phrases like “next quarter” that could mean two things. I pushed the team
      to agree on a meaning before launch, so the model wasn’t left to guess.
    </p>
    <FieldsDemo />
    <p className="note">A made-up sheet and questions, to show the kind of problem I found.</p>

    <h2>Taking back my own fix</h2>
    <p>
      At one point I had a fix ready for a failing scenario. Testing showed its results varied from run to
      run, and that it could upset dozens of other scenarios. We had nothing in place to tell us if it
      did, so I reverted it.
    </p>
    <p>
      Next time I’d set up that wider check first, before fixing scenarios one at a time.
    </p>

    <h2>Ready to launch</h2>
    <p>
      The weakest scenarios ended up passing five times out of five. That cleared the way for the agent to
      launch company-wide in October 2026, and I was named a core contributor.
    </p>
    <p>
      Then I trained five engineers on the whole workflow, so it didn’t depend on me.{" "}
      <Link to="/work/mentoring">More on how I teach and review</Link>.
    </p>
  </WorkPage>
);

export { AgentEvals };
