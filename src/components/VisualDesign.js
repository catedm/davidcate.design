import React from "react";
import { Link } from "react-router-dom";
import { SyncedFilterDemo } from "./SyncedFilterDemo";
import {
  DesignPage,
  DesignHero,
  DesignSheet,
  Work,
  Media,
  VideoFrame,
} from "../styles";
import scenarioImage from "../assets/rmsp-scenario.webp";

const VisualDesign = () => (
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

        <h2>One filter, two views</h2>
        <p>
          The timeline shows the work and the capacity grid shows who is doing it. During early access,
          customers asked for a filter in one to carry over to the other. Switch between before and
          after, then pick a department.
        </p>
        <SyncedFilterDemo />
        <p className="note">
          A simplified version of the interaction, rebuilt for this page with sample data.
        </p>

        <Media>
          <img
            src={scenarioImage}
            alt="Scenario Planning with a department filter open above the timeline, and the capacity grid below it"
            width="1300"
            height="731"
            loading="lazy"
          />
          <figcaption>
            The filter in the product, open above the timeline with capacity below.{" "}
            <Link to="/portfolio/scenario-planning-filters">Read the filtering case study</Link>
          </figcaption>
        </Media>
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

export { VisualDesign };
