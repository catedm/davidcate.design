import React, { useState } from "react";
import { WorkPage } from "./WorkPage";
import { Media, DemoFrame, DemoBody, DemoStatus, CheckRow } from "../../styles";
import libraryImage from "../../assets/flexera-comp-lib-wide.webp";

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
    intro="I’ve led shared component libraries at two companies. At Flexera I grew one from a few components to about 30. At Smartsheet I introduced design tokens and the accessibility checks every new component has to pass."
  >
    <Media>
      <img
        src={libraryImage}
        alt="Flex design system artwork: buttons, radio buttons, color swatches, type sizes and icons arranged around the name"
        width="1600"
        height="779"
      />
      <figcaption>The Flexera design system.</figcaption>
    </Media>

    <h2>From a few components to a standard</h2>
    <p>
      When I took on Flexera’s library it had two or three components. I built it up to about 30 from
      UX specs and rewrote the developer documentation, so people could find the right component and
      use it correctly.
    </p>
    <p>
      Every team in the frontend group built on it. UX used the same components in all of their
      designs, so what they drew matched what shipped.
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
  </WorkPage>
);

export { ComponentLibrary };
