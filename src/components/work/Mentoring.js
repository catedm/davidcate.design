import React from "react";
import { Link } from "react-router-dom";
import { WorkPage } from "./WorkPage";

const Mentoring = () => (
  <WorkPage
    title="Teaching the workflow"
    intro="I try to leave a team able to do the work without me. That means careful code review, guidelines people can look up, and training built around the real task."
  >
    <h2>Learn it, then hand it on</h2>
    <p>
      I was loaned to Smartsheet’s agent engineering team with no background in evals, the tests that
      check whether an AI agent gives right answers. Within a few weeks I owned them for two product
      lines.
    </p>
    <p>
      Once the work was in good shape, I trained five engineers on the whole workflow so it didn’t depend
      on me. <Link to="/work/agent-evals">Read about the evals</Link>.
    </p>

    <h2>Code review across teams</h2>
    <p>
      At Smartsheet I’ve reviewed 325 merge requests from 43 people across 13 repositories. I use AI
      review agents for a first pass, and I still read the code myself for correctness, performance and
      accessibility.
    </p>

    <h2>Guidance that stays put</h2>
    <ul>
      <li>I wrote my team’s guidelines for how we test.</li>
      <li>
        I designed the frontend architecture for a new login experience and set its TypeScript
        standards, then handed it over with documentation and knowledge-sharing sessions.{" "}
        <Link to="/work/login">Read about the login</Link>.
      </li>
      <li>I’m the person my product area comes to with frontend questions.</li>
    </ul>
  </WorkPage>
);

export { Mentoring };
