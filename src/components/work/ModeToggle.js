import React from "react";
import { ModeSwitch } from "../../styles";

// Two-way switch across the top of a demo.
const ModeToggle = ({ name, legend, options, value, onChange }) => (
  <ModeSwitch>
    <legend>{legend}</legend>
    {options.map((option) => (
      <label key={option.value}>
        <input
          type="radio"
          name={name}
          checked={value === option.value}
          onChange={() => onChange(option.value)}
        />
        <span>{option.label}</span>
      </label>
    ))}
  </ModeSwitch>
);

export { ModeToggle };
