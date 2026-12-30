import React, { useEffect, useRef, useState } from "react";
import { PlayToggle, useOnScreenPlay } from "./onScreenPlay";
import { Stage, EvalSheet, EvalChange } from "../../styles";

// A looping picture of the work: scenarios fail, a tool and a skill file are
// changed, and each scenario is run again until it passes. All of it is sample
// data, invented for this page.
const SCENARIOS = [
  "Find duplicates",
  "Find missing fields",
  "List next quarter’s work",
  "Find missing owners",
];
const TRIES = 5;
const PASS = [true, true, true, true, true];

// Times are in ticks. A run fills in one try per tick.
const TICK = 120; // ms
const END = 110;
const RUNS = [
  { at: 2, row: 0, tries: PASS },
  { at: 4, row: 1, tries: [false, true, false, false, false] },
  { at: 6, row: 2, tries: [true, false, false, true, false] },
  { at: 8, row: 3, tries: [false, false, true, false, false] },
  { at: 38, row: 1, tries: PASS },
  { at: 42, row: 3, tries: PASS },
  { at: 72, row: 2, tries: PASS },
];
const CHANGES = [
  { at: 0, name: "First run", text: "Five tries at each scenario" },
  { at: 14, name: "First run", text: "Three of the four scenarios fail" },
  {
    at: 22,
    name: "MCP tool: get_columns",
    before: "Gets sheet data",
    after: "Lists every column",
  },
  {
    at: 56,
    name: "Skill file: SKILL.md",
    before: "Work out what dates mean",
    after: "Next quarter = fiscal quarter",
  },
  { at: 80, name: "Last run", text: "Every scenario passes 5 out of 5" },
];

const latest = (items, tick) => items.filter(({ at }) => at <= tick).pop();

// true, false, or undefined while the try is still to come.
const resultAt = (row, attempt, tick) => {
  const run = latest(RUNS.filter((r) => r.row === row), tick);
  return run && tick > run.at + attempt ? run.tries[attempt] : undefined;
};

const LABEL =
  "Sample agent evals: scenarios fail at first, then pass five out of five after an MCP tool and a skill file are changed";

const EvalStage = () => {
  const ref = useRef(null);
  const { playing, wanted, setWanted } = useOnScreenPlay(ref);
  // Without motion, the picture is the finished run.
  const [tick, setTick] = useState(() => (wanted ? 0 : END - 1));

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => setTick((t) => (t + 1) % END), TICK);
    return () => clearInterval(timer);
  }, [playing]);

  const change = latest(CHANGES, tick);

  return (
    <Stage tone="ink" shape="steps" ref={ref}>
      <EvalSheet role="img" aria-label={LABEL}>
        <ol>
          {SCENARIOS.map((name, row) => (
            <li key={name}>
              <span>{name}</span>
              <div>
                {Array.from({ length: TRIES }, (_, attempt) => {
                  const right = resultAt(row, attempt, tick);
                  return (
                    <i key={attempt} data-right={right}>
                      {right !== undefined && (
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d={right ? "M3.5 8.5l3 3 6-7" : "M4.5 4.5l7 7M11.5 4.5l-7 7"} />
                        </svg>
                      )}
                    </i>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
        <EvalChange key={change.name}>
          <strong>
            {change.name} <small>Sample data</small>
          </strong>
          {change.text ? (
            <span>{change.text}</span>
          ) : (
            <>
              <del>− {change.before}</del>
              <ins>+ {change.after}</ins>
            </>
          )}
        </EvalChange>
      </EvalSheet>
      <PlayToggle wanted={wanted} setWanted={setWanted} label="the sample eval run" />
    </Stage>
  );
};

export { EvalStage };
