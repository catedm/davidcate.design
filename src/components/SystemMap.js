import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { stations } from "../data/systemFlow";
import { MapList, Station, StationArt, Support } from "../styles";

// Small pictures of what each part does. Decorative.
const art = {
  source: <><i className="bar" /><i className="bar moving" /><i className="bar short" /></>,
  events: <><i className="dot" /><i className="dot" /><i className="dot" /><i className="dot" /></>,
  worker: <><i className="tick" /><i className="tick" /><i className="tick" /></>,
  database: <><i className="row" /><i className="row" /><i className="row new" /></>,
  api: <><i className="sum" /><i className="sum" /><i className="sum total" /></>,
  interface: <><i className="load over" /><i className="load" /><i className="load light" /></>,
};

// `lit`: "all", or the station ids and support names to show at full strength.
// `current`: the station the change has reached, if the flow is being followed.
const SystemMap = ({ lit = "all", current = null, label }) => {
  const reduceMotion = useReducedMotion();
  const currentIndex = stations.findIndex((s) => s.id === current);
  const isLit = (name) => lit === "all" || lit.includes(name);

  return (
    <MapList aria-label={label}>
      {stations.map((s, i) => {
        const state = i === currentIndex ? "current" : i < currentIndex ? "done" : "waiting";
        return (
          <li
            key={s.id}
            data-lit={isLit(s.id)}
            data-state={current ? state : "still"}
            aria-current={state === "current" ? "step" : undefined}
          >
            <Station>
              {state === "current" && (
                <motion.b
                  layoutId="change"
                  aria-hidden="true"
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 20 }}
                />
              )}
              <strong>{s.name}</strong>
              <span>{s.detail}</span>
              <StationArt aria-hidden="true" data-art={s.id}>{art[s.id]}</StationArt>
            </Station>
            {s.support && <Support data-lit={isLit(s.support)}>{s.support}</Support>}
          </li>
        );
      })}
    </MapList>
  );
};

export { SystemMap };
