import React from "react";
import { Card as CardFace, Icons, Button, ButtonGroup } from "../styles";

const Card = ({ setResumeLayout, setPortfolioLayout, caseStudyTitle, onOpenCaseStudy }) => {
  return (
    <>
        <CardFace>
        <h1>David Cate</h1>
        <h2>Senior Fullstack Engineer</h2>
        <p>10 years building enterprise-scale interfaces — <br />
data-heavy systems, auth platforms, and design systems.</p>
        <Icons>
          <a
            href="https://www.linkedin.com/in/david-cate-73363b84/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className={"fab fa-linkedin"} />
          </a>
          <a
            rel="noopener noreferrer"
            href="https://github.com/catedm"
            target="_blank"
          >
            <i className={"fab fa-github"} />
          </a>
          {/* <a
            href="https://levelup.gitconnected.com/@david_cate"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className={"fab fa-medium"} />
          </a> */}
        </Icons>
        <p>
          Current Employer:{" "}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.smartsheet.com/"
          >
            Smartsheet
          </a>
        </p>
        <ButtonGroup>
          <Button onClick={() => setResumeLayout(true)}>
            <span>RESUME</span>
          </Button>
          <Button onClick={() => setPortfolioLayout(true)}>
            <span>PORTFOLIO</span>
          </Button>
        </ButtonGroup>
        {onOpenCaseStudy && (
          <button
            onClick={onOpenCaseStudy}
            className="case-study-btn"
            style={{
              position: "absolute",
              bottom: "2rem",
              left: "2rem",
              right: "2rem",
              background: "none",
              border: "1px solid rgba(255,255,255,0.35)",
              borderRadius: "0.65rem",
              padding: "0.75rem 1rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "#fff",
              fontSize: "1.5rem",
              fontFamily: "'Rubik', sans-serif",
              letterSpacing: "0.02em",
              textAlign: "left",
              transition: "background 0.18s, border-color 0.18s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.65)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)"; }}
          >
            <span style={{ fontSize: "1rem" }}>▶</span>
            <span><strong style={{ display: "block", fontWeight: 600 }}>Latest Case Study</strong>{" "}
              {caseStudyTitle}</span>
          </button>
        )}
        </CardFace>
    </>
  );
};

export { Card };
