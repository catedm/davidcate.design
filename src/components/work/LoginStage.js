import React from "react";
import { Stage, FlowChart } from "../../styles";

// A branch leaves the main line and its version of the login opens in the site.
const LoginStage = () => (
  <Stage tone="teal">
    <FlowChart
      role="img"
      aria-label="A branch leaves the main line of changes, and its version of a login page opens in a browser for review"
    >
      <svg viewBox="0 0 640 400" fontSize="20">
        <path className="line" d="M70 30V370" />
        <path className="line" d="M70 110C70 200 130 200 220 200" />
        {[60, 110, 290, 340].map((y) => (
          <circle key={y} className="box" cx="70" cy={y} r="10" />
        ))}
        <g className="bulb">
          <circle cx="148" cy="194" r="18" opacity="0.22" />
          <circle cx="148" cy="194" r="9" />
        </g>
        <rect className="box" x="220" y="50" width="380" height="300" rx="10" />
        <path className="line" d="M220 94H600" />
        {[244, 264, 284].map((x) => (
          <circle key={x} cx={x} cy="72" r="5" fill="#6b7076" />
        ))}
        <text x="580" y="73" textAnchor="end" fontSize="18">Branch preview</text>
        <rect x="290" y="124" width="240" height="196" rx="8" fill="#fff" />
        <text className="title" x="314" y="156" style={{ fill: "#161616" }}>Sign in</text>
        <rect x="314" y="184" width="192" height="40" rx="4" fill="none" stroke="#6b7076" />
        <rect x="314" y="246" width="192" height="44" rx="4" fill="#161616" />
        <text x="410" y="269" textAnchor="middle">Signing in…</text>
      </svg>
    </FlowChart>
  </Stage>
);

export { LoginStage };
