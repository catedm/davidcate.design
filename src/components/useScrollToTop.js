import { useLayoutEffect, useRef } from "react";
import { useNavigationType } from "react-router-dom";

// Start a newly opened page at its top. Back and forward keep the browser's
// own scroll position, and so does a change of address within the page.
const useScrollToTop = () => {
  const openedBy = useRef(useNavigationType());
  useLayoutEffect(() => {
    if (openedBy.current !== "POP") window.scrollTo(0, 0);
  }, []);
};

export { useScrollToTop };
