import styled from "styled-components";
import { NAV_SPACE } from "./SiteNav";
import home2 from "../assets/home.jpg";
import { motion } from "framer-motion";

// The page area. It centers short pages, like the home page.
export const Site = styled.div`
  display: flex;
  min-height: 100vh;
  justify-content: center;
  align-items: center;
`;

export const FlexWrapper = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: ${NAV_SPACE} 1rem 2rem;
  gap: 1rem;
  width: 100%;

  @media (max-width: 710px) {
    flex-direction: column-reverse;
  }
`;

export const RightCol = styled(motion.div)`
  border: 2px solid #fff;
  background: url(${home2});
  background-size: cover;
  background-position: center;
  width: 400px;
  height: 650px;
  margin-right: 1rem;
  border-radius: 1rem;

  @media (max-width: 710px) {
    margin-right: 0;
    margin-top: 1rem;
    height: 350px;
    width: 100%;
  }
`;

export const TiltWrapperShell = styled.div`
  flex-shrink: 0;

  @media (max-width: 710px) {
    width: 100%;
    margin-right: 0;
    margin-top: 1rem;
  }
`;

export const LeftCol = styled(motion.div)`
  @media (max-width: 710px) {
    width: 100%;
  }
`;
