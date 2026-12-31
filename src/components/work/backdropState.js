import { createContext, useContext, useEffect, useMemo, useState } from "react";

// One space backdrop sits behind every page. `still` is the visitor's choice to
// pause it; `covered` is set by a page while it hides the backdrop, so nothing
// is drawn that can't be seen.
const BackdropContext = createContext(null);

export const BackdropState = BackdropContext.Provider;

export const useBackdropState = () => {
  const [still, setStill] = useState(false);
  const [covered, setCovered] = useState(false);
  return useMemo(() => ({ still, setStill, covered, setCovered }), [still, covered]);
};

export const useBackdrop = () => useContext(BackdropContext);

// Rests the shared backdrop for as long as `covered` is true.
export const useCoverBackdrop = (covered) => {
  const { setCovered } = useBackdrop();
  useEffect(() => {
    setCovered(covered);
    return () => setCovered(false);
  }, [covered, setCovered]);
};
