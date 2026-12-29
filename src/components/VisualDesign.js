import React from "react";
import { Link } from "react-router-dom";
import { ClipPlayer } from "./ClipPlayer";
import { SyncedFilterDemo } from "./SyncedFilterDemo";
import { useScrollToTop } from "./useScrollToTop";
import {
  DesignPage,
  DesignHero,
  DesignSheet,
  Work,
  Media,
  VideoFrame,
} from "../styles";
import liveVideo from "../assets/scenario-planning-live.mp4";
import livePoster from "../assets/scenario-planning-live-poster.webp";
import mockupImage from "../assets/rmsp-scenario.webp";

// Moments in the live recording, in seconds.
const liveChapters = [
  { at: 0, title: "Timeline and capacity" },
  { at: 25, title: "Compare scenarios" },
  { at: 31, title: "Open a filtered scenario" },
  { at: 46, title: "Review before applying" },
];

const VisualDesign = () => {
  useScrollToTop();
  return (
  <DesignPage>
    <DesignHero>
      <Link to="/">David Cate</Link>
      <h1>Scenario Planning</h1>
      <p>
        Smartsheet’s tool for testing a plan before committing to it. I led frontend development,
        including the filters that work across its Timeline and Capacity views. I also led the
        Compare scenarios view, where people examine the differences between scenarios before they
        commit to one.
      </p>
    </DesignHero>

    <DesignSheet>
      <Work>
        <Media>
          <VideoFrame>
            <iframe
              src="https://www.youtube-nocookie.com/embed/qjlCKut1wDw?rel=0"
              title="Introduction to Scenario Planning, a video by Smartsheet"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </VideoFrame>
          <figcaption>
            The shipped product, in Smartsheet’s own introduction video.{" "}
            <a href="https://www.youtube.com/watch?v=qjlCKut1wDw" target="_blank" rel="noopener noreferrer">
              Watch it on YouTube
            </a>
          </figcaption>
        </Media>

        <h2>From mockup to live product</h2>
        <p>
          I led the frontend work that turned the UX spec into the product people use. The mockup set
          out a timeline of the work above a grid of everyone’s capacity.
        </p>
        <Media>
          <img
            src={mockupImage}
            alt="Mockup of a scenario: a timeline of projects with a department filter open, above a grid of each person’s weekly capacity"
            width="1300"
            height="731"
            loading="lazy"
          />
          <figcaption>The mockup: timeline above, capacity grid below.</figcaption>
        </Media>
        <Media>
          <ClipPlayer
            src={liveVideo}
            poster={livePoster}
            width="1600"
            height="900"
            label="Screen recording of Scenario Planning: scrolling the timeline and capacity grid, comparing scenarios, opening a filtered scenario and reviewing changes before applying them"
            chapters={liveChapters}
          />
          <figcaption>The live product, with test data. 55 seconds, no sound.</figcaption>
        </Media>

        <h3>Comparing scenarios before committing</h3>
        <p>
          In the live product, each scenario also sits beside the current plan, so people can see what
          it would change.
        </p>
        <ul>
          <li>Every difference shows its size, colored by whether it helps or hurts the plan.</li>
          <li>Rows open to show the projects and tasks behind a number.</li>
          <li>Review and apply summarizes the changes and warns that they can’t be undone.</li>
        </ul>

        <h2>One filter, two views</h2>
        <p>
          The timeline shows the work and the capacity grid shows who is doing it. During early access,
          customers asked for a filter in one to carry over to the other. Switch between before and
          after, then pick a department.
        </p>
        <SyncedFilterDemo />
        <p className="note">
          A simplified version of the interaction, rebuilt for this page with sample data.{" "}
          <Link to="/portfolio/scenario-planning-filters">Read the filtering case study</Link>
        </p>
      </Work>

      <footer>
        <Link to="/work">Work by skill</Link>
        <Link to="/portfolio">All projects</Link>
        <Link to="/resume">Resume</Link>
        <a href="https://www.linkedin.com/in/david-cate-73363b84/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </footer>
    </DesignSheet>
  </DesignPage>
  );
};

export { VisualDesign };
