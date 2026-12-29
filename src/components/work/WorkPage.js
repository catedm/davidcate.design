import React from "react";
import { Link } from "react-router-dom";
import { DesignPage, DesignHero, DesignSheet, Work } from "../../styles";
import { useScrollToTop } from "../useScrollToTop";

// The /visual-design layout, shared by every page under /work.
const WorkPage = ({ title, intro, children }) => {
  useScrollToTop();
  return (
    <DesignPage>
      <DesignHero>
        <Link to="/">David Cate</Link>
        <h1>{title}</h1>
        <p>{intro}</p>
      </DesignHero>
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
