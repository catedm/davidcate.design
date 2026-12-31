import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { WorkPage } from "./WorkPage";
import { ModeToggle } from "./ModeToggle";
import { AgentChat, useChatTick } from "./AgentChat";
import { PlayToggle, useOnScreenPlay } from "./onScreenPlay";
import { Media, DemoFrame, DemoBody, DemoStatus, ChatStage, AgentItems } from "../../styles";
import demoClip from "../../assets/agent-progress-demo.mp4";
import demoPoster from "../../assets/agent-progress-demo-poster.webp";

const WaitDemo = () => {
  const ref = useRef(null);
  const [mode, setMode] = useState("live");
  const { playing, wanted, setWanted } = useOnScreenPlay(ref);
  const tick = useChatTick(playing, wanted);
  const live = mode === "live";
  return (
    <DemoFrame>
      <ModeToggle
        name="wait"
        legend="What the chat shows during the wait"
        value={mode}
        onChange={setMode}
        options={[
          { value: "word", label: "Just “Analyzing”" },
          { value: "live", label: "Live updates" },
        ]}
      />
      <ChatStage ref={ref}>
        <AgentChat
          tick={tick}
          live={live}
          label={
            live
              ? "Sample chat: an agent says what it is checking, one line at a time, then answers"
              : "Sample chat: the word Analyzing stays on screen until the answer arrives"
          }
        />
        <PlayToggle wanted={wanted} setWanted={setWanted} label="the sample chat" />
      </ChatStage>
      <DemoStatus role="status">
        {live
          ? "The wait is just as long, but you can see what it’s working on."
          : "Is it working, or is it stuck? There’s no way to tell."}
      </DemoStatus>
    </DemoFrame>
  );
};

// What an agent might write during one question. Invented for this demo.
const ITEMS = [
  { type: "Plan", text: "Comparing returns with orders to see which products changed most." },
  { type: "Query", text: "SELECT product, COUNT(*) FROM shop_db.returns GROUP BY product" },
  { type: "Result", text: "product: 4471, count: 318" },
  { type: "Plan", text: "Checking whether one size or one supplier explains the rise." },
];

const FilterDemo = () => {
  const [view, setView] = useState("agent");
  const people = view === "people";
  return (
    <DemoFrame>
      <ModeToggle
        name="filter"
        legend="Whose view to show"
        value={view}
        onChange={setView}
        options={[
          { value: "agent", label: "What the agent writes" },
          { value: "people", label: "What people see" },
        ]}
      />
      <DemoBody>
        <AgentItems>
          {ITEMS.map(({ type, text }) => {
            const hidden = people && type !== "Plan";
            return (
              <li key={text} data-type={type} data-hidden={hidden}>
                <strong>{type}</strong>
                <span>{hidden ? "Never read" : text}</span>
              </li>
            );
          })}
        </AgentItems>
      </DemoBody>
      <DemoStatus role="status">
        {people
          ? "Only the plans get through. The filter doesn’t open anything else."
          : "The plans make sense to anyone. The query names an internal table."}
      </DemoStatus>
    </DemoFrame>
  );
};

const AgentProgress = () => (
  <WorkPage
    title="An agent that says what it’s doing"
    intro="At Smartsheet I led a customer-facing feature that shows what an AI agent is working on during a long analysis. I wrote the backend plan and built it with two other engineers."
  >
    <Media>
      <video
        controls
        muted
        playsInline
        preload="none"
        poster={demoPoster}
        width="1300"
        height="690"
        aria-label="A chat where someone asks which sheets have missing data, stale updates or duplicate rows. The status goes from Analyzing, Thinking and Reviewing Info to sentences about what the agent is doing, such as “Now let me get the detailed findings from each audit”. Then a table of results appears."
      >
        <source src={demoClip} type="video/mp4" />
      </video>
      <figcaption>
        The real product, with test data. Cut and sped up from about three minutes, with names covered.
        22 seconds, no sound.
      </figcaption>
    </Media>

    <h2>Minutes of “Analyzing”</h2>
    <p>
      The agent answers deep questions by working across several sets of data. It plans, runs queries,
      reads the results and plans again, so a full answer can take minutes. All that time, the chat
      only showed a generic status like “Analyzing”.
    </p>
    <p>
      People couldn’t tell a working analysis from a stuck one. The agent was already writing down what
      it planned to do next, but none of that reached the person waiting.
    </p>
    <WaitDemo />
    <p className="note">The same idea with a made-up online store, sped up.</p>

    <h2>Getting one sentence to the screen</h2>
    <p>
      Most of the work was in the backend. I wrote the plan for it, then built it with two other
      engineers. On the frontend, I reused what the chat already had and made small changes, instead of
      building something new.
    </p>
    <p>
      Each update passes through four parts of the system. The agent writes its plan. The API in front of
      it picks the newest sentence and cleans it. A task service passes that along whenever it’s asked for
      progress. Then the chat shows it in place of the generic status.
    </p>
    <p>
      The old version held one request open until the answer was ready, so a long analysis could run into
      the connection’s time limit. In the new one, the request starts a job and gets a ticket back right
      away. The ticket is used to check for progress until the answer is ready.
    </p>
    <p>
      The chat’s backend looks for the shape of a progress update, not the name of one tool. Any slow tool
      added later can show its progress the same way.
    </p>

    <h2>Deciding what people never see</h2>
    <p>
      The agent’s plans are useful to read. Its queries aren’t, and they contain internal names that
      shouldn’t leave the system. So the filter goes by type: it reads plans, and never opens queries or
      results.
    </p>
    <p>
      That’s safer than reading everything and trying to catch the bad parts. Plans still get a second
      check that strips out internal names, in case the agent mentions one. The filter also looks only at
      the current question, so a follow-up never shows an old update.
    </p>
    <FilterDemo />
    <p className="note">Made-up plans, query and result, to show how the filter works.</p>

    <h2>What I’d improve next</h2>
    <p>
      Updates only appear while the agent is planning. During a long query there’s nothing new that’s safe
      to show, so the chat goes quiet. I’d add a timer, so people can see it’s still running.
    </p>
    <p>
      The updates also disappear once the answer arrives. I’d keep them as steps people can open, so they
      can see how the agent got there. Whether the answer is right is a separate problem, and{" "}
      <Link to="/work/agent-evals">I worked on that too</Link>.
    </p>
  </WorkPage>
);

export { AgentProgress };
