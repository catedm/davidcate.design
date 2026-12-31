import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useScrollToTop } from "../useScrollToTop";
import { GalleryPage, GalleryNav, Gallery, Piece, PieceText } from "../../styles";
import { workPages } from "../../data/workPages";
import { SpaceBackdrop } from "./SpaceBackdrop";
import { stages } from "./stages";

const WorkIndex = () => {
  useScrollToTop();
  const [still, setStill] = useState(false);
  return (
    <GalleryPage>
      <SpaceBackdrop paused={still} />
      <GalleryNav aria-label="Site">
        <Link to="/">David Cate</Link>
        <Link to="/work" aria-current="page">
          Work
        </Link>
        <Link to="/portfolio">Projects</Link>
        <Link to="/resume" data-main>
          Resume
        </Link>
      </GalleryNav>

      <header>
        <h1>Selected work</h1>
        <p>
          I’m a senior full-stack engineer with a frontend lean. I build the interface, and the services
          behind it when the work calls for it.
        </p>
      </header>

      <Gallery>
        {workPages.map(({ path, skill, company, headline, lead, result, summary, tags }) => {
          const Stage = stages[path];
          return (
            <Piece key={path}>
              <Stage />
              <PieceText>
                <ul className="meta">
                  <li>{skill}</li>
                  <li>{company}</li>
                </ul>
                <h2>
                  <Link to={path}>{headline}</Link>
                </h2>
                <p className="result">
                  <strong>{lead}</strong> {result}
                </p>
                <p>{summary}</p>
                <ul className="tags" aria-label="Tags">
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <span className="more" aria-hidden="true">
                  Read case study
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2 8h11M9 4l4 4-4 4" />
                  </svg>
                </span>
              </PieceText>
            </Piece>
          );
        })}
      </Gallery>

      <footer>
        <Link to="/portfolio">All projects</Link>
        <Link to="/resume">Resume</Link>
        <a href="https://www.linkedin.com/in/david-cate-73363b84/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <button type="button" onClick={() => setStill(!still)}>
          {still ? "Move the background" : "Pause the background"}
        </button>
      </footer>
    </GalleryPage>
  );
};

export { WorkIndex };
