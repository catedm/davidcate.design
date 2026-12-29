import React from "react";
import { WorkPage } from "./WorkPage";
import { Media } from "../../styles";
import loadVideo from "../../assets/capacity-grid-before-after.mp4";
import loadPoster from "../../assets/capacity-grid-before-after-poster.webp";
import gridImage from "../../assets/capacity-grid-live.webp";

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
      Scrolling stuttered in both directions, and cells popped into place a few at a time. These are
      recordings of the same plan loading before and after the fix.
    </p>
    <Media>
      <video
        controls
        muted
        playsInline
        preload="none"
        poster={loadPoster}
        width="1280"
        height="1000"
        aria-label="Two recordings of the same capacity grid loading, one above the other. Before the fix, rows fill in one at a time and the last arrives after 18.2 seconds. After it, most rows fill in within 2 seconds and the last at 4.3 seconds."
      >
        <source src={loadVideo} type="video/mp4" />
      </video>
      <figcaption>
        The same plan, before and after, at normal speed. 21 seconds, no sound.
      </figcaption>
    </Media>
    <p>
      Before, the visible rows took about 18 seconds to fill in, one after another. After, most were
      there within 2 seconds and the last in just over 4.
    </p>
    <p className="note">
      Timed from when the empty grid appears until its last visible row fills in. It’s one recording of
      each, so treat the times as an example rather than a benchmark. Names are cropped out.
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
      fills in within a few seconds instead of row by row.
    </p>
  </WorkPage>
);

export { CapacityGrid };
