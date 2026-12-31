import React, { useState, useEffect, useRef } from "react";
import NET from "vanta/src/vanta.net";
import Halo from "vanta/src/vanta.halo";
import TOPOLOGY from "vanta/src/vanta.topology";
import Waves from "vanta/src/vanta.waves";
import DOTS from "vanta/src/vanta.dots";
import CELLS from "vanta/src/vanta.cells";
import Birds from "vanta/src/vanta.birds";
import Fog from "vanta/src/vanta.fog";
import {
  Vanta,
  FlexWrapper,
  RightCol,
  LeftCol,
  ButtonContainer,
  ButtonGroup,
  ControlPanelWrapper,
  TiltWrapperShell,
  PageToggle,
} from "./styles";
import {
  Card,
  Button,
  Resume,
  ControlPanel,
  TiltWrapper,
  Portfolio,
  VisualDesign,
  WorkIndex,
  ComponentLibrary,
  TimelineFiltering,
  AgentEvals,
  AgentProgress,
  CopyAndPost,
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
import { AnimatePresence } from "framer-motion";
import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";

const LATEST_CASE_STUDY_ID = "scenario-planning-filters";
const SITE_TITLE = "David Cate";

const commonSettings = {
  mouseControls: true,
  touchControls: true,
  minHeight: 200.0,
  minWidth: 200.0,
  scale: 1.0
};
// What "Switch it up" cycles through. Space, the first, is the backdrop of the
// whole site; the rest are drawn by Vanta, on the home page only.
const effects = [
  { name: "Space" },
  {
    name: "Waves",
    effect: Waves,
    settings: {
      ...commonSettings,
      color: 0x460000
    }
  },
  {
    name: "NET",
    effect: NET,
    settings: {
      ...commonSettings,
      backgroundColor: 0x222426
    }
  },
  {
    name: "Halo",
    effect: Halo,
    settings: {
      ...commonSettings,
      backgroundColor: 0x222426
    }
  },
  {
    name: "Topology",
    effect: TOPOLOGY,
    settings: {
      ...commonSettings,
      color: 0x393939,
      backgroundColor: 0xffffff
    }
  },
  {
    name: "DOTS",
    effect: DOTS,
    settings: {
      ...commonSettings,
      backgroundColor: 0x0d1f2d,
      color: 0xfae1df,
      color2: 0xffffff,
      spacing: 18.0
    }
  },
  {
    name: "CELLS",
    effect: CELLS,
    settings: {
      ...commonSettings,
      color1: 0x105c5c,
      color2: 0xffffff
    }
  },
  {
    name: "Birds",
    effect: Birds,
    settings: {
      ...commonSettings
    }
  },
  {
    name: "Fog",
    effect: Fog,
    settings: {
      ...commonSettings
    }
  }
];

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
  const [running, setRunning] = useState(null); // { of: effects entry, effect }
  const [index, setIndex] = useState(0);
  const [showPanel, setShowPanel] = useState(false);
  const vantaRef = useRef(null);
  const flexRef = useRef(null);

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

  const isHome = location.pathname === "/";
  const current = effects[index];
  const showsSpace = !isHome || !current.effect;
  // Null until the current effect is up, so its controls never read the last one.
  const vantaEffect = running && running.of === current ? running.effect : null;

  useEffect(() => {
    if (showsSpace) return undefined;
    const effect = current.effect({ el: vantaRef.current, ...current.settings });
    setRunning({ of: current, effect });
    return () => {
      effect.destroy();
      setRunning(null);
    };
  }, [showsSpace, current]);

  const hideContent = () => {
    flexRef.current.style.display = "none";
  };

  const showContent = () => {
    flexRef.current.style.display = "flex";
  };

  const wrapper = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    transition: {
      delay: 0.3,
    }
  };

  return (
    <BackdropState value={backdrop}>
      {showsSpace && <SpaceBackdrop paused={still || covered} />}
      <Vanta ref={vantaRef}>
        <Routes>
          <Route
            path="/portfolio/:id?"
            element={
              <FlexWrapper style={{ alignItems: "flex-start", alignSelf: "stretch" }}>
                <Portfolio onClose={() => navigate("/")} />
              </FlexWrapper>
            }
          />
          <Route
            path="/resume"
            element={
              <FlexWrapper resumeLayout={true}>
                <Resume setResumeLayout={() => navigate("/")} />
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
            resumeLayout={false}
            ref={flexRef}
          >
            <TiltWrapperShell>
              <TiltWrapper style={{ borderRadius: "1rem" }}>
                <RightCol vantaEffect={current} style={{ margin: 0 }} />
              </TiltWrapper>
            </TiltWrapperShell>
              <LeftCol>
                <ButtonGroup>
                  <ButtonContainer
                    onClick={() => setIndex((index + 1) % effects.length)}
                  >
                    <Button
                      vantaEffect={current}
                    />
                  </ButtonContainer>
                  {showsSpace ? (
                    <ButtonContainer motionOnly onClick={() => setStill(!still)}>
                      <Button vantaEffect={current} text={still ? "PLAY" : "PAUSE"} />
                    </ButtonContainer>
                  ) : (
                    <ButtonContainer onClick={() => setShowPanel(prev => !prev)}>
                      <Button
                        vantaEffect={current}
                        text={showPanel ? "CLOSE" : "CUSTOMIZE"}
                      />
                    </ButtonContainer>
                  )}
                </ButtonGroup>
                {/* Mobile-only: panel below buttons */}
                <div className="mobile-control-panel">
                  <AnimatePresence>
                    {showPanel && vantaEffect && (
                      <ControlPanel
                        currentEffect={current.name}
                        vantaEffect={vantaEffect}
                      />
                    )}
                  </AnimatePresence>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                  <Card
                    hideContent={hideContent}
                    setResumeLayout={() => navigate("/resume")}
                    setPortfolioLayout={() => navigate("/portfolio")}
                    resumeLayout={false}
                    vantaEffect={current}
                    onOpenCaseStudy={() => navigate(`/portfolio/${LATEST_CASE_STUDY_ID}`)}
                  />
                  <ControlPanelWrapper
                    className="desktop-control-panel"
                    animate={{
                      width: showPanel && vantaEffect ? 420 : 0,
                    }}
                    transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    <AnimatePresence>
                      {showPanel && vantaEffect && (
                        <ControlPanel
                          currentEffect={current.name}
                          vantaEffect={vantaEffect}
                        />
                      )}
                    </AnimatePresence>
                  </ControlPanelWrapper>
                </div>
              </LeftCol>
          </FlexWrapper>
            }
          />
        </Routes>
      </Vanta>
      {/^\/(portfolio|resume)/.test(location.pathname) && (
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
