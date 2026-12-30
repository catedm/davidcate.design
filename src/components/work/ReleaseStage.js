import React, { useEffect, useRef, useState } from "react";
import { PlayToggle, useOnScreenPlay } from "./onScreenPlay";
import { Stage, FlowChart } from "../../styles";

// A looping picture of the release checks. Merge requests travel from four
// services into the smoke test, which starts its checks. One fails, its red
// box grows into an alert, and the merge requests behind it stop and wait.
const SERVICES = ["Service A", "Service B", "Service C", "Service D"];
const CHECKS = ["Sign in", "Create a plan", "Wait for setup", "Check the page"];
const FAILS = 3; // the check that finds the missing button

// Times are in seconds.
const TRAVEL = 1.6; // one merge request, from service to smoke test
const START = 2; // the smoke test starts its checks
const RESULT = [3.6, 4.2, 4.8, 5.5];
const ALERT = 6;
const FADE = 11;
const END = 11.6;
const STILL = 9; // the frame shown without motion
const STOP = 0.62; // how far along its line a waiting merge request gets

const REQUESTS = SERVICES.flatMap((_, line) => [
  { line, start: [0, 0.9, 0.4, 1.4][line] },
  { line, start: [2.2, 3.1, 2.7, 3.7][line] },
  { line, start: [5, 5.5, 5.2, 5.7][line], waits: true },
]);

// Two arrangements of the same picture: left to right, and top to bottom for
// phones. Boxes are [x, y, width, height].
const rows = [38, 108, 178, 248];
const WIDE = {
  name: "wide",
  size: [640, 400],
  font: 20,
  services: rows.map((y) => [28, y, 124, 48]),
  smoke: [262, 134, 136, 72],
  checks: rows.map((y) => [430, y, 186, 48]),
  alert: [28, 316, 524, 64],
  into: (y) => [[152, y], [215, y], [205, 170], [262, 170]],
  outOf: (y) => [[398, 170], [422, 170], [406, y], [430, y]],
};
const TALL = {
  name: "tall",
  size: [360, 360],
  font: 16,
  services: [10, 96, 182, 268].map((x) => [x, 14, 82, 38]),
  smoke: [110, 104, 140, 46],
  checks: [[10, 174], [10, 222], [198, 174], [198, 222]].map(([x, y]) => [x, y, 152, 40]),
  alert: [10, 280, 270, 64],
};

const middle = ([x, y, w, h]) => [x + w / 2, y + h / 2];

const lineIn = (layout, i) => {
  const [x, y] = middle(layout.services[i]);
  return layout === WIDE ? WIDE.into(y) : [[x, 52], [x, 84], [180, 70], [180, 104]];
};
const lineOut = (layout, i) => {
  const [x, y] = middle(layout.checks[i]);
  if (layout === WIDE) return WIDE.outOf(y);
  return [[180, 150], [180, y], [180, y], [x < 180 ? 162 : 198, y]];
};

const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (n) => n * n * (3 - 2 * n);
const path = ([a, b, c, d]) => `M${a} C${b} ${c} ${d}`;

// The point part of the way along a curve.
const along = (points, p) =>
  [0, 1].map((axis) => {
    const [a, b, c, d] = points.map((point) => point[axis]);
    const q = 1 - p;
    return q * q * q * a + 3 * q * q * p * b + 3 * q * p * p * c + p * p * p * d;
  });

const Box = ({ at: [x, y, width, height], ...rest }) => (
  <rect x={x} y={y} width={width} height={height} rx="8" {...rest} />
);

const Bulb = ({ points, p }) => {
  const [cx, cy] = along(points, p);
  return (
    <g className="bulb">
      <circle cx={cx} cy={cy} r="11" opacity="0.22" />
      <circle cx={cx} cy={cy} r="5" />
    </g>
  );
};

const Flow = ({ layout, time }) => {
  const { size, font, name } = layout;
  const running = time >= START;
  const failed = time >= RESULT[FAILS];
  const grow = ease(clamp((time - ALERT) / 0.6));
  const alertBox = layout.checks[FAILS].map((from, i) => from + (layout.alert[i] - from) * grow);
  const words = clamp((time - ALERT - 0.45) / 0.3);
  const [alertX, alertY] = layout.alert;

  return (
    <svg className={name} viewBox={`0 0 ${size.join(" ")}`} fontSize={font}>
      <g opacity={Math.min(clamp(time / 0.4), clamp((END - time) / (END - FADE)))}>
        {SERVICES.map((label, i) => (
          <path key={label} className="line" d={path(lineIn(layout, i))} />
        ))}
        {REQUESTS.map(({ line, start, waits }) => {
          const p = clamp((time - start) / TRAVEL);
          if (p === 0 || (p === 1 && !waits)) return null;
          return (
            <Bulb
              key={`${line} ${start}`}
              points={lineIn(layout, line)}
              p={waits ? STOP * (1 - (1 - p) ** 2) : p}
            />
          );
        })}
        {SERVICES.map((label, i) => {
          const [x, y] = middle(layout.services[i]);
          return (
            <g key={label}>
              <Box at={layout.services[i]} className="box" />
              <text x={x} y={y} textAnchor="middle">{label}</text>
            </g>
          );
        })}

        {CHECKS.map((label, i) => {
          const shown = ease(clamp((time - START - i * 0.15) / 0.5));
          const done = time >= RESULT[i];
          const state = !done ? "running" : i === FAILS ? "failed" : "passed";
          const [x, , width] = layout.checks[i];
          const y = middle(layout.checks[i])[1];
          const points = lineOut(layout, i);
          const p = (time - START - i * 0.15) / 0.6;
          return (
            <g key={label} data-state={state}>
              <path className="line" d={path(points)} pathLength="1" strokeDasharray={`${shown} 2`} />
              {p > 0 && p < 1 && <Bulb points={points} p={p} />}
              <g opacity={clamp((shown - 0.6) / 0.4)}>
                <Box at={layout.checks[i]} className="box" />
                <text x={x + 11} y={y}>{label}</text>
                {done && (
                  <path
                    className="mark"
                    transform={`translate(${x + width - 24} ${y - 7}) scale(0.875)`}
                    d={state === "passed" ? "M2 8.5l4 4 8-9" : "M3 3l10 10M13 3L3 13"}
                  />
                )}
              </g>
            </g>
          );
        })}

        <g data-state={failed ? "failed" : running ? "running" : undefined} className="smoke">
          <Box at={layout.smoke} className="box" />
          <text x={middle(layout.smoke)[0]} y={middle(layout.smoke)[1]} textAnchor="middle">
            Smoke test
          </text>
        </g>

        {grow > 0 && (
          <g className="alert">
            <Box at={alertBox} />
            <g opacity={words}>
              <path
                d="M14 2h12l8 8v12l-8 8H14l-8-8V10zM20 9v8M20 22.5v.5"
                transform={`translate(${alertX + 8} ${alertY + 16})`}
              />
              <text x={alertX + 54} y={alertY + 22} className="title">Release blocked</text>
              <text x={alertX + 54} y={alertY + 45} fontSize={font * 0.95}>
                A toolbar button is missing
              </text>
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};

const LABEL =
  "Merge requests from four services flow into a smoke test. Three of its checks pass, one finds a missing toolbar button, and an alert blocks the release";

const ReleaseStage = () => {
  const ref = useRef(null);
  const { playing, wanted, setWanted } = useOnScreenPlay(ref);
  const [time, setTime] = useState(() => (wanted ? 0 : STILL));

  useEffect(() => {
    if (!playing) return undefined;
    let last;
    let frame = requestAnimationFrame(function step(now) {
      // A long gap means the tab was hidden, so don't jump ahead.
      const passed = last === undefined ? 0 : Math.min((now - last) / 1000, 0.1);
      last = now;
      setTime((t) => (t + passed) % END);
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return (
    <Stage tone="ink" shape="steps" ref={ref}>
      <FlowChart role="img" aria-label={LABEL}>
        <Flow layout={WIDE} time={time} />
        <Flow layout={TALL} time={time} />
      </FlowChart>
      <PlayToggle wanted={wanted} setWanted={setWanted} label="the release checks animation" />
    </Stage>
  );
};

export { ReleaseStage };
