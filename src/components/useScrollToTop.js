import { useLayoutEffect } from "react";
import { useNavigationType } from "react-router-dom";

// Start a newly opened page at its top. Back and forward keep the browser's
// own scroll position.
const useScrollToTop = () => {
  const navigationType = useNavigationType();
  useLayoutEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [navigationType]);
};

export { useScrollToTop };
