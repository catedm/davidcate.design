import styled from "styled-components";
import { INK, sans } from "./palette";

// The dark pill at the top of every page. Pages leave room for it with
// NAV_SPACE of padding above their first line.
export const NAV_SPACE = "6rem";

export const SiteNavBar = styled.nav`
  position: fixed;
  z-index: 104; /* over an open project */
  top: 1rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.25rem;
  padding: 0.375rem;
  border-radius: 999px;
  background: #222426;
  font-family: ${sans};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);

  a {
    display: flex;
    align-items: center;
    min-height: 2.75rem;
    padding: 0 1rem;
    border-radius: 999px;
    font-size: 1.125rem;
    white-space: nowrap;
    text-decoration: none;
  }
  a:hover,
  a[aria-current] {
    background: #3a3d40;
  }
  a[data-main] {
    background: #fff;
    color: ${INK};
  }
  a[data-main][aria-current] {
    box-shadow: inset 0 0 0 3px #222426, inset 0 0 0 4px #fff;
  }
  a:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 3px;
  }
  a[data-main]:hover {
    background: #dfe1e3;
  }

  @media (max-width: 420px) {
    a {
      padding: 0 0.75rem;
      font-size: 0.9375rem;
    }
  }
  @media (max-width: 360px) {
    gap: 0;
    a {
      padding: 0 0.55rem;
    }
  }
`;
