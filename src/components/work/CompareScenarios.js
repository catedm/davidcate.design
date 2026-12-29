import React, { useEffect, useState } from "react";
import { WorkPage } from "./WorkPage";
import { ModeToggle } from "./ModeToggle";
import { Media, DemoFrame, DemoBody, DemoButton, DemoStatus, CompareTable } from "../../styles";
import compareImage from "../../assets/compare-scenarios-live.webp";

// Sample data, invented for this demo.
const CURRENT = 400;
const START = 360;
const STEP = 40;

const difference = (hours) => {
  const change = hours - CURRENT;
  if (change === 0) return "No change";
  return `${change > 0 ? "+" : "−"}${Math.abs(change)} hours`;
};

const StaleDemo = () => {
  const [mode, setMode] = useState("before");
  const [hours, setHours] = useState(START);
  const [compared, setCompared] = useState(START); // what the comparison shows
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!loading) return undefined;
    const timer = setTimeout(() => {
      setCompared(hours);
      setLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, [loading, hours]);

  const edit = () => {
    setHours(hours + STEP);
    // The wait only happens when someone has just made a change.
    if (mode === "after") setLoading(true);
  };
  const changeMode = (next) => {
    setMode(next);
    setHours(START);
    setCompared(START);
    setLoading(false);
  };
  const stale = compared !== hours;

  let status = "The comparison matches the scenario. Now add some hours.";
  if (loading) status = "Recalculating…";
  else if (stale)
    status = `The scenario has ${hours} hours, but the comparison still uses ${compared}. Nothing on screen says so.`;
  else if (hours !== START) status = "The comparison waited for the new total, so the difference is right.";

  return (
    <DemoFrame>
      <ModeToggle
        name="stale"
        legend="How the comparison loads"
        value={mode}
        onChange={changeMode}
        options={[
          { value: "before", label: "Before: show it right away" },
          { value: "after", label: "After: wait for the new total" },
        ]}
      />
      <DemoBody>
        <CompareTable>
          <thead>
            <tr>
              <th scope="col">Current plan</th>
              <th scope="col">Your scenario</th>
              <th scope="col">Difference shown</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{CURRENT} hours</td>
              <td>{hours} hours</td>
              <td>{loading ? "…" : difference(compared)}</td>
            </tr>
          </tbody>
        </CompareTable>
        <DemoButton type="button" onClick={edit} disabled={loading || hours >= 600}>
          Add {STEP} hours to your scenario
        </DemoButton>
      </DemoBody>
      <DemoStatus role="status">{status}</DemoStatus>
    </DemoFrame>
  );
};

const CompareScenarios = () => (
  <WorkPage
    title="Numbers people can trust"
    intro="Compare scenarios puts resource plans side by side so customers can decide which one to go with. I built the view, and helped make sure it never opens with an out-of-date number."
  >
    <Media>
      <img
        src={compareImage}
        alt="Compare scenarios: the current plan beside two scenarios, with each difference marked in green or red"
        width="1600"
        height="900"
      />
      <figcaption>Compare scenarios in the live product, with test data.</figcaption>
    </Media>

    <h2>Time where the risk was</h2>
    <p>
      We had a month to launch. The layout was complicated but low risk, so I built it with Claude from
      the Figma specs. The whole interface took about a week and a half.
    </p>
    <p>
      That left time for the differences between plans. Those are the numbers customers decide from, so
      I wrote and tested that logic by hand.
    </p>

    <h2>A wrong number that looks right</h2>
    <p>
      Before launch I found a problem. After someone edited a scenario, the totals were recalculated in
      the background, and the comparison could open with the old ones. Try it: add hours, then look at
      the difference.
    </p>
    <StaleDemo />
    <p className="note">A simplified version of the problem, rebuilt for this page with sample data.</p>
    <p>
      The backend engineer and I fixed it together by making the comparison wait for the
      recalculation. It loads slightly slower, but only right after a change. We launched on time, with
      accurate numbers.
    </p>

    <h2>What I do now</h2>
    <p>
      When a screen depends on work happening in the background, I plan its loading and out-of-date
      states at the start, and test the edit-then-look path early.
    </p>
  </WorkPage>
);

export { CompareScenarios };
