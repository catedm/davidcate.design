import React, { useEffect, useState } from "react";
import { WorkPage } from "./WorkPage";
import { ModeToggle } from "./ModeToggle";
import {
  Media,
  DemoFrame,
  DemoBody,
  DemoButton,
  DemoStatus,
  CapacityCell,
  LoadGrid,
} from "../../styles";
import gridImage from "../../assets/capacity-grid-live.webp";

const ROWS = 6;
const COLS = 8;
const CELLS = ROWS * COLS;
// Sample data, invented for this demo.
const loads = Array.from({ length: CELLS }, (_, i) => ((i * 7) % 11) * 10);
// 29 shares no factor with 48, so this visits every cell once, out of order.
const popOrder = Array.from({ length: CELLS }, (_, i) => (i * 29) % CELLS);

const LoadDemo = () => {
  const [mode, setMode] = useState("before");
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState(CELLS);

  // Runs on "Load the grid" and on a mode change, but not on first view.
  useEffect(() => {
    if (run === 0) return undefined;
    setShown(0);
    if (mode === "after") {
      const timer = setTimeout(() => setShown(CELLS), 600);
      return () => clearTimeout(timer);
    }
    const timer = setInterval(() => setShown((n) => Math.min(n + 1, CELLS)), 40);
    return () => clearInterval(timer);
  }, [run, mode]);

  const loading = shown < CELLS;
  const visible = new Set(popOrder.slice(0, shown));

  return (
    <DemoFrame>
      <ModeToggle
        name="grid-load"
        legend="How the grid loads"
        value={mode}
        onChange={(next) => {
          setMode(next);
          setRun(run + 1);
        }}
        options={[
          { value: "before", label: "Before: cell by cell" },
          { value: "after", label: "After: all at once" },
        ]}
      />
      <DemoBody>
        <LoadGrid aria-hidden="true">
          {loads.map((load, i) =>
            visible.has(i) ? (
              <CapacityCell key={i} load={load}>
                {load}%
              </CapacityCell>
            ) : (
              <span key={i} />
            )
          )}
        </LoadGrid>
        <DemoButton type="button" onClick={() => setRun(run + 1)}>
          Load the grid
        </DemoButton>
      </DemoBody>
      <DemoStatus role="status">
        {loading
          ? "Loading…"
          : mode === "before"
          ? "Each cell popped into place on its own, both on load and while scrolling."
          : "After a brief load, the whole grid appears together."}
      </DemoStatus>
    </DemoFrame>
  );
};

const CapacityGrid = () => (
  <WorkPage
    title="A faster capacity grid"
    intro="Customers with large resource plans told us the capacity grid was laggy. Nobody was assigned to it, so I took it on, traced the cause and fixed it without a rewrite."
  >
    <Media>
      <img
        src={gridImage}
        alt="Scenario Planning with the capacity grid in the lower half: a row for each person, a column for each month and a percentage in every cell"
        width="1600"
        height="900"
      />
      <figcaption>The live product, with test data. The capacity grid is the lower half.</figcaption>
    </Media>

    <h2>What customers saw</h2>
    <p>
      Scrolling stuttered in both directions, and cells popped into place one at a time. Load the grid
      each way to see the difference.
    </p>
    <LoadDemo />
    <p className="note">
      A slowed-down imitation with sample data. It shows the behavior, not measured timings.
    </p>

    <h2>Finding the cause before choosing the fix</h2>
    <p>I weighed three options:</p>
    <ul>
      <li>Replace the grid library with a custom canvas grid.</li>
      <li>Rebuild the interface from the ground up.</li>
      <li>Keep the library and fix how we used it.</li>
    </ul>
    <p>
      The grid is built on AG Grid, so I started with its documentation. Our setup followed a pattern
      the docs warn against. The library wasn’t the problem, so replacing it would have cost months and
      fixed the wrong thing.
    </p>

    <h2>The fix</h2>
    <p>
      I upgraded AG Grid and refactored how we used it. I also reviewed state across the feature and
      removed inconsistencies that were causing extra re-renders. Scrolling became smooth, and the grid
      now appears all at once.
    </p>
  </WorkPage>
);

export { CapacityGrid };
