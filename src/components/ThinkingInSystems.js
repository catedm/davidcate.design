import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SystemMap } from "./SystemMap";
import { flowSteps, stages } from "../data/systemFlow";
import {
  DesignPage,
  DesignHero,
  DesignSheet,
  Work,
  StageButtons,
  Narration,
  FlowControls,
  Moments,
} from "../styles";

const STEP_MS = 6000;

const WideningView = () => {
  const [index, setIndex] = useState(0);
  const stage = stages[index];
  return (
    <>
      <StageButtons role="group" aria-label="Choose a point in my career">
        {stages.map((s, i) => (
          <button key={s.when} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
            <span>{s.when}</span>
            {s.name}
          </button>
        ))}
      </StageButtons>
      <SystemMap lit={stage.lit} label={`Parts of the system I worked across: ${stage.name}`} />
      <Narration aria-live="polite" aria-atomic="true">
        <h3>{stage.question}</h3>
        <p>{stage.body}</p>
      </Narration>
    </>
  );
};

const FollowTheChange = () => {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef(null);
  const last = flowSteps.length - 1;
  const step = flowSteps[index];

  // Start once when the diagram scrolls into view, unless motion is unwanted.
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    if (index === last) {
      setPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => setIndex(index + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, index, last]);

  const togglePlay = () => {
    if (!playing && index === last) setIndex(0);
    setPlaying(!playing);
  };
  const jumpTo = (i) => {
    setPlaying(false);
    setIndex(i);
  };

  return (
    <div ref={frameRef}>
      <SystemMap current={step.at} label="The path of one change through the system" />
      <FlowControls>
        <button type="button" className="play" onClick={togglePlay}>
          {playing ? "Pause" : index === last ? "Play again" : "Play"}
        </button>
        <div role="group" aria-label="Steps">
          {flowSteps.map((s, i) => (
            <button key={s.at} type="button" aria-pressed={i === index} onClick={() => jumpTo(i)}>
              {s.label}
            </button>
          ))}
        </div>
      </FlowControls>
      <Narration data-split="true" aria-live={playing ? "off" : "polite"} aria-atomic="true">
        <div>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </div>
        <p className="ask">
          <span>What I ask here</span>
          {step.question}
        </p>
      </Narration>
    </div>
  );
};

const ThinkingInSystems = () => (
  <DesignPage>
    <DesignHero>
      <Link to="/">David Cate</Link>
      <h1>Thinking in systems</h1>
      <p>
        For ten years I’ve built the part people touch. Doing that well kept pulling me further back:
        into the component library, the API, the service behind it, and how it all gets deployed. I
        still lead with the frontend. Now I can follow a request the whole way through.
      </p>
    </DesignHero>

    <DesignSheet>
      <Work>
        <h2>I started at the end and worked back</h2>
        <p>The system was always there. What changed is how much of it I could see.</p>
        <WideningView />

        <h2>Following one change</h2>
        <p>
          Someone moves a date in one app, and another has to say who is now overbooked. This is a
          simplified version of a system I work on.
        </p>
        <FollowTheChange />

        <h2>What that changes for a team</h2>
        <Moments>
          <li>
            <h3>Foundations get settled early</h3>
            <p>
              I introduced design tokens to Smartsheet’s component library early, before one-off
              decisions could set in.
            </p>
          </li>
          <li>
            <h3>Big features become shared work</h3>
            <p>
              Scenario Planning filters crossed five repositories. One agreed model let a small team
              build the pieces in parallel.{" "}
              <Link to="/portfolio/scenario-planning-filters">Read the case study</Link>
            </p>
          </li>
          <li>
            <h3>Problems surface before release</h3>
            <p>
              I built an end-to-end check that runs when upstream teams deploy. It has already caught
              a break before customers saw it.
            </p>
          </li>
        </Moments>
      </Work>

      <footer>
        <Link to="/portfolio">All projects</Link>
        <Link to="/resume">Resume</Link>
        <a href="https://www.linkedin.com/in/david-cate-73363b84/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </footer>
    </DesignSheet>
  </DesignPage>
);

export { ThinkingInSystems };
