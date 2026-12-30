import React from "react";
import { Link } from "react-router-dom";
import { DesignPage, DesignSheet, Work } from "../../styles";
import { CaseHero } from "./CaseHero";
import { useScrollToTop } from "../useScrollToTop";

// The /visual-design layout, shared by every page under /work.
const WorkPage = ({ title, intro, children }) => {
  useScrollToTop();
  return (
    <DesignPage>
      <CaseHero title={title}>{intro}</CaseHero>
      <DesignSheet>
        <Work>{children}</Work>
        <footer>
          <Link to="/work">Selected work</Link>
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

export { WorkPage };
