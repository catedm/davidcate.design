import React from "react";
import { Link } from "react-router-dom";
import { useScrollToTop } from "../useScrollToTop";
import {
  GalleryPage,
  GalleryTop,
  GalleryHero,
  Gallery,
  Piece,
  PieceText,
  GalleryFooter,
} from "../../styles";
import { workPages } from "../../data/workPages";
import { stages } from "./stages";

const anchorFor = (path) => path.split("/").pop();

const WorkIndex = () => {
  useScrollToTop();
  return (
    <GalleryPage>
      <GalleryTop aria-label="Site">
        <Link to="/">David Cate</Link>
        <Link to="/portfolio">All projects</Link>
        <Link to="/resume">Resume</Link>
      </GalleryTop>

      <GalleryHero>
        <div>
          <h1>Work by skill</h1>
          <p>
            What I do as a senior frontend engineer, with a real project behind each part of it.
          </p>
        </div>
        <nav aria-label="Skills on this page">
          <ul>
            {workPages.map(({ path, skill }) => (
              <li key={path}>
                <a href={`#${anchorFor(path)}`}>{skill}</a>
              </li>
            ))}
          </ul>
        </nav>
      </GalleryHero>

      <Gallery>
        {workPages.map(({ path, skill, title, fact, summary, wide }) => {
          const Stage = stages[path];
          return (
            <Piece key={path} id={anchorFor(path)} data-wide={wide || undefined}>
              <Stage />
              <PieceText>
                <div>
                  <p className="skill-name">{skill}</p>
                  <h2>
                    <Link to={path}>{title}</Link>
                  </h2>
                </div>
                <div>
                  <p className="fact">{fact}</p>
                  <p>{summary}</p>
                </div>
              </PieceText>
            </Piece>
          );
        })}
      </Gallery>

      <GalleryFooter>
        <Link to="/portfolio">All projects</Link>
        <Link to="/resume">Resume</Link>
        <a href="https://www.linkedin.com/in/david-cate-73363b84/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </GalleryFooter>
    </GalleryPage>
  );
};

export { WorkIndex };
