import React, { useEffect } from "react";
import {
  Site,
  FlexWrapper,
  RightCol,
  LeftCol,
  TiltWrapperShell,
  PageToggle,
} from "./styles";
import {
  Card,
  SiteNav,
  Resume,
  TiltWrapper,
  Portfolio,
  VisualDesign,
  WorkIndex,
  ComponentLibrary,
  TimelineFiltering,
  AgentEvals,
  AgentProgress,
  CopyAndPost,
  LoginRebuild,
  CapacityGrid,
  Mentoring,
  CompareScenarios,
  ReleaseChecks,
} from "./components";
import { SpaceBackdrop } from "./components/work/SpaceBackdrop";
import { BackdropState, useBackdropState } from "./components/work/backdropState";
import { PlayToggle } from "./components/work/onScreenPlay";
import { findPortfolioItem } from "./data/portfolioItems";
import { findWorkPage } from "./data/workPages";
import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";

const LATEST_CASE_STUDY = findWorkPage("/work/agent-progress"); // on the home page
const SITE_TITLE = "David Cate";

// Browser-tab title for the current path.
const titleForPath = (pathname) => {
  if (pathname === "/resume") return `Resume · ${SITE_TITLE}`;
  if (pathname === "/visual-design") return `Visual design · ${SITE_TITLE}`;
  if (pathname === "/work") return `Selected work · ${SITE_TITLE}`;
  const workPage = findWorkPage(pathname);
  if (workPage) return `${workPage.title} · ${SITE_TITLE}`;
  if (pathname === "/portfolio") return `Portfolio · ${SITE_TITLE}`;
  const match = pathname.match(/^\/portfolio\/([^/]+)$/);
  if (match) {
    const item = findPortfolioItem(match[1]);
    if (item) return `${item.title} · ${SITE_TITLE}`;
  }
  return SITE_TITLE;
};

// Where Escape goes from the current path: one level up.
const parentPath = (pathname) => {
  if (/^\/portfolio\/[^/]+$/.test(pathname)) return "/portfolio";
  if (/^\/work\/[^/]+$/.test(pathname)) return "/work";
  if (pathname !== "/") return "/";
  return null;
};

const App = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const backdrop = useBackdropState();
  const { still, setStill, covered } = backdrop;

  useEffect(() => {
    document.title = titleForPath(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== "Escape") return;
      const parent = parentPath(location.pathname);
      if (!parent) return;
      // An open piece closes the same way its ✕ does: back to where it was
      // opened from, or to the grid when it was opened from a shared link.
      if (parent === "/portfolio" && location.key !== "default") navigate(-1);
      else navigate(parent);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [location.pathname, location.key, navigate]);

  const wrapper = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    transition: {
      delay: 0.3,
    }
  };

  return (
    <BackdropState value={backdrop}>
      <SpaceBackdrop paused={still || covered} />
      <SiteNav />
      <Site>
        <Routes>
          <Route
            path="/portfolio/:id?"
            element={
              <FlexWrapper style={{ alignItems: "flex-start", alignSelf: "stretch" }}>
                <Portfolio />
              </FlexWrapper>
            }
          />
          <Route
            path="/resume"
            element={
              <FlexWrapper>
                <Resume />
              </FlexWrapper>
            }
          />
          <Route path="/visual-design" element={<VisualDesign />} />
          <Route path="/work" element={<WorkIndex />} />
          <Route path="/work/component-library" element={<ComponentLibrary />} />
          <Route path="/work/timeline-filtering" element={<TimelineFiltering />} />
          <Route path="/work/agent-progress" element={<AgentProgress />} />
          <Route path="/work/copy-and-post" element={<CopyAndPost />} />
          <Route path="/work/agent-evals" element={<AgentEvals />} />
          <Route path="/work/login" element={<LoginRebuild />} />
          <Route path="/work/capacity-grid" element={<CapacityGrid />} />
          <Route path="/work/mentoring" element={<Mentoring />} />
          <Route path="/work/compare-scenarios" element={<CompareScenarios />} />
          <Route path="/work/release-checks" element={<ReleaseChecks />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route
            path="/"
            element={
          <FlexWrapper
            variants={wrapper}
            initial="hidden"
            animate="visible"
          >
            <TiltWrapperShell>
              <TiltWrapper style={{ borderRadius: "1rem" }}>
                <RightCol style={{ margin: 0 }} />
              </TiltWrapper>
            </TiltWrapperShell>
              <LeftCol>
                <Card
                  setResumeLayout={() => navigate("/resume")}
                  setPortfolioLayout={() => navigate("/portfolio")}
                  caseStudyTitle={LATEST_CASE_STUDY.title}
                  onOpenCaseStudy={() => navigate(LATEST_CASE_STUDY.path)}
                />
              </LeftCol>
          </FlexWrapper>
            }
          />
        </Routes>
      </Site>
      {/^\/($|portfolio|resume)/.test(location.pathname) && (
        <PageToggle>
          <PlayToggle
            wanted={!still}
            setWanted={(wanted) => setStill(!wanted)}
            label="the moving background"
          />
        </PageToggle>
      )}
    </BackdropState>
  );
};

export { App };
