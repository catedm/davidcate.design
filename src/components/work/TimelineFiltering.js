import React, { useState } from "react";
import { Link } from "react-router-dom";
import { WorkPage } from "./WorkPage";
import { ModeToggle } from "./ModeToggle";
import { Media, DemoFrame, DemoBody, DemoStatus, PlanRow, PlanBar } from "../../styles";
import mockupImage from "../../assets/rmsp-scenario.webp";

// Start and length in tenths of the chart. The order is real, the lengths are not.
const PLANS = {
  sequence: {
    rows: [
      { name: "API contract", dept: "Product", start: 0, span: 2 },
      { name: "Data layer", dept: "Engineering", start: 2, span: 4 },
      { name: "Interface", dept: "Creative", start: 6, span: 4 },
    ],
    status: "The interface waits for the data layer, so any delay pushes everything back.",
  },
  parallel: {
    rows: [
      { name: "API contract", dept: "Product", start: 0, span: 2 },
      { name: "Data layer", dept: "Engineering", start: 2, span: 4 },
      { name: "Interface", dept: "Creative", start: 2, span: 4 },
    ],
    status: "Once the contract is agreed, both halves can be built at the same time.",
  },
};

const PlanDemo = () => {
  const [plan, setPlan] = useState("parallel");
  return (
    <DemoFrame>
      <ModeToggle
        name="plan"
        legend="How the work is ordered"
        value={plan}
        onChange={setPlan}
        options={[
          { value: "sequence", label: "One after another" },
          { value: "parallel", label: "Contract first" },
        ]}
      />
      <DemoBody>
        {PLANS[plan].rows.map(({ name, dept, start, span }) => (
          <PlanRow key={name}>
            <span>{name}</span>
            <div aria-hidden="true">
              <PlanBar dept={dept} style={{ left: `${start * 10}%`, width: `${span * 10}%` }} />
            </div>
          </PlanRow>
        ))}
      </DemoBody>
      <DemoStatus role="status">{PLANS[plan].status}</DemoStatus>
    </DemoFrame>
  );
};

const TimelineFiltering = () => (
  <WorkPage
    title="Timeline filtering"
    intro="Early access customers asked to filter the Scenario Planning timeline. As tech lead, I turned that request into a technical plan across three teams, built the data layer and shipped on schedule."
  >
    <Media>
      <img
        src={mockupImage}
        alt="Mockup of Scenario Planning with a department filter open above the project timeline"
        width="1300"
        height="731"
      />
      <figcaption>The design: a filter on the timeline, above the capacity grid.</figcaption>
    </Media>

    <h2>Agree on the contract first</h2>
    <p>
      The work was tangled between two engineers and depended on a service another team owned. I
      separated the interface from the data behind it, so each could be built without waiting for the
      other.
    </p>
    <p>
      I was still waiting for access to that service, so I opened a merge request with just the API
      contract. That started the design discussion while the access request was still pending.
    </p>
    <PlanDemo />
    <p className="note">The order of the work, not a record of how long each part took.</p>

    <h2>Building the unfamiliar half</h2>
    <p>
      The filter had to run in a reporting service I had never worked in. I met with the team that
      owned it early to get their view on the approach, learned their conventions and built that part
      myself. Along the way I found and resolved a dependency nobody had documented.
    </p>

    <h2>What customers got</h2>
    <p>
      People can narrow a plan to the work they care about. Customers then asked for a filter in the
      timeline to carry over to the capacity grid, so it does.{" "}
      <Link to="/visual-design">Try the synced filters on the Scenario Planning page</Link>, or{" "}
      <Link to="/portfolio/scenario-planning-filters">read the filtering case study</Link>.
    </p>
  </WorkPage>
);

export { TimelineFiltering };
