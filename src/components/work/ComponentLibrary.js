import React, { useState } from "react";
import { Link } from "react-router-dom";
import { WorkPage } from "./WorkPage";
import { ClipPlayer } from "../ClipPlayer";
import { Media, MediaPair, DemoFrame, DemoBody, DemoStatus, CheckRow } from "../../styles";
import buildVideo from "../../assets/figma-to-production.mp4";
import buildPoster from "../../assets/figma-to-production-poster.webp";
import designPicker from "../../assets/date-picker-design.webp";
import shippedPicker from "../../assets/date-picker-shipped.webp";
import libraryImage from "../../assets/flexera-comp-lib-wide.webp";

// Moments in the recording, in seconds.
const buildChapters = [
  { at: 0, title: "The design in Figma" },
  { at: 5, title: "Components in Storybook" },
  { at: 21, title: "The whole view on mock data" },
  { at: 29, title: "The finished product" },
];

const CHECKS = [
  { id: "keyboard", label: "Works with only a keyboard" },
  { id: "focus", label: "Shows where focus is, and puts it back on close" },
  { id: "names", label: "Has a name a screen reader can announce" },
  { id: "states", label: "Handles loading, empty and error states" },
];

const GateDemo = () => {
  const [passed, setPassed] = useState(["keyboard", "names"]);
  const left = CHECKS.length - passed.length;
  const toggle = (id) =>
    setPassed(passed.includes(id) ? passed.filter((p) => p !== id) : [...passed, id]);

  return (
    <DemoFrame>
      <DemoBody>
        <h3>New component: Menu</h3>
        {CHECKS.map(({ id, label }) => (
          <CheckRow key={id}>
            <input type="checkbox" checked={passed.includes(id)} onChange={() => toggle(id)} />
            <span>{label}</span>
          </CheckRow>
        ))}
      </DemoBody>
      <DemoStatus role="status">
        {left === 0
          ? "Every check passes, so Menu can join the library."
          : `Not in the library yet: ${left} ${left === 1 ? "check" : "checks"} to go.`}
      </DemoStatus>
    </DemoFrame>
  );
};

const ComponentLibrary = () => (
  <WorkPage
    title="Component libraries"
    intro="How I take a design from Figma to Storybook to production, and what I do for the shared library along the way. I’ve led component libraries at Smartsheet and Flexera."
  >
    <Media>
      <ClipPlayer
        src={buildVideo}
        poster={buildPoster}
        width="1600"
        height="900"
        label="Screen recording of Compare scenarios: the Figma design, its components in Storybook, the assembled view on mock data and the finished product"
        chapters={buildChapters}
      />
      <figcaption>
        Compare scenarios, from design to finished product. 43 seconds, no sound, test data only.
      </figcaption>
    </Media>

    <h2>From Figma to Storybook to production</h2>
    <p>
      Compare scenarios started as one full-page design. I broke it down into the pieces it was made
      of: a toolbar, column headers, rows, cells and the small pills that show what changed.
    </p>
    <ul>
      <li>
        Each piece got its own Storybook entries on mock data, including the states a finished mockup
        tends to skip, such as loading, disabled and already applied.
      </li>
      <li>Accessibility checks ran there too, while a problem was still cheap to fix.</li>
      <li>
        Then I put the pieces together into the whole view, still on mock data, before connecting it
        to the real product.
      </li>
    </ul>
    <p>
      I used Claude Code with the Figma specs to build the interface. It took about a week and a half,
      for work that would normally take several weeks. I spent the time that saved on{" "}
      <Link to="/work/compare-scenarios">getting the numbers right</Link>.
    </p>

    <h2>Questioning the date picker</h2>
    <p>
      The design asked for a date range with two separate date pickers, one for the start and one for
      the end. Our design system already had a better answer, a single picker for the whole range, but
      only in a newer version of the library than the one we were on.
    </p>
    <MediaPair>
      <Media>
        <img
          src={designPicker}
          alt="The design: a start date field and an end date field, each with its own calendar"
          width="960"
          height="480"
          loading="lazy"
        />
        <figcaption>The design: two pickers for one range.</figcaption>
      </Media>
      <Media>
        <img
          src={shippedPicker}
          alt="The finished product: one calendar with a range of days highlighted, and Clear and Apply buttons"
          width="1200"
          height="600"
          loading="lazy"
        />
        <figcaption>What shipped: one picker for the whole range.</figcaption>
      </Media>
    </MediaPair>
    <p>
      I raised it during development instead of building the workaround. Then I took the lead on
      updating our library and put the new picker in place. It was extra work, but people can now choose
      a range in one calendar, and we had the newer library to build on.
    </p>

    <h2>Accessible before it’s shared</h2>
    <p>
      A problem in a shared component gets copied into every product that uses it. At Smartsheet I
      added accessibility checks that a component must pass before it joins the library. Try getting
      this one in.
    </p>
    <GateDemo />
    <p className="note">A simplified version, made for this page. The checks shown are examples.</p>

    <h2>Tokens early</h2>
    <p>
      I also introduced the library’s design token model: named values for things like color and
      spacing, used in place of one-off numbers. Doing it early meant teams built on it from the start
      instead of migrating to it later.
    </p>

    <h2>From a few components to a standard</h2>
    <Media>
      <img
        src={libraryImage}
        alt="Flex design system artwork: buttons, radio buttons, color swatches, type sizes and icons arranged around the name"
        width="1600"
        height="779"
        loading="lazy"
      />
      <figcaption>The Flexera design system.</figcaption>
    </Media>
    <p>
      When I took on Flexera’s library it had two or three components. I built it up to about 30 from
      UX specs and rewrote the developer documentation, so people could find the right component and
      use it correctly.
    </p>
    <p>
      Every team in the frontend group built on it. UX used the same components in all of their
      designs, so what they drew matched what shipped.
    </p>
  </WorkPage>
);

export { ComponentLibrary };
