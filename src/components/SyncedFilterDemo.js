import React, { useState } from "react";
import {
  DemoFrame,
  ModeSwitch,
  DemoViews,
  DemoView,
  FilterRow,
  FilterChip,
  TimelineRow,
  TimelineBar,
  CapacityRow,
  CapacityCell,
  DemoStatus,
} from "../styles";

const DEPARTMENTS = ["Creative", "Engineering", "Product"];
const WEEKS = 8;

// Sample data, invented for this demo.
const projects = [
  { name: "Spring campaign", dept: "Creative", start: 1, span: 4 },
  { name: "Brand refresh", dept: "Creative", start: 4, span: 5 },
  { name: "Checkout rebuild", dept: "Engineering", start: 2, span: 5 },
  { name: "Search upgrade", dept: "Engineering", start: 5, span: 4 },
  { name: "Partner portal", dept: "Product", start: 1, span: 3 },
  { name: "Pricing research", dept: "Product", start: 3, span: 4 },
];

const people = [
  { name: "Ana", dept: "Creative", load: [50, 80, 100, 100, 80, 50] },
  { name: "Ben", dept: "Creative", load: [20, 50, 80, 100, 100, 80] },
  { name: "Chidi", dept: "Engineering", load: [80, 100, 100, 100, 80, 80] },
  { name: "Dana", dept: "Engineering", load: [50, 50, 80, 80, 100, 100] },
  { name: "Eli", dept: "Product", load: [100, 80, 50, 50, 20, 20] },
  { name: "Farah", dept: "Product", load: [20, 50, 80, 80, 50, 20] },
];

const toggle = (list, dept) =>
  list.includes(dept) ? list.filter((d) => d !== dept) : [...list, dept];

// An empty filter means "show everything".
const applyFilter = (rows, filter) =>
  filter.length ? rows.filter((r) => filter.includes(r.dept)) : rows;

const sameFilter = (a, b) => a.length === b.length && a.every((d) => b.includes(d));

const Filter = ({ label, value, onToggle }) => (
  <FilterRow role="group" aria-label={label}>
    {DEPARTMENTS.map((dept) => (
      <FilterChip
        key={dept}
        type="button"
        dept={dept}
        aria-pressed={value.includes(dept)}
        onClick={() => onToggle(dept)}
      >
        {dept}
      </FilterChip>
    ))}
  </FilterRow>
);

const SyncedFilterDemo = () => {
  const [synced, setSynced] = useState(true);
  const [timelineFilter, setTimelineFilter] = useState(["Creative", "Product"]);
  const [capacityFilter, setCapacityFilter] = useState(["Creative", "Product"]);

  const changeTimeline = (dept) => {
    const next = toggle(timelineFilter, dept);
    setTimelineFilter(next);
    if (synced) setCapacityFilter(next);
  };
  const changeCapacity = (dept) => {
    const next = toggle(capacityFilter, dept);
    setCapacityFilter(next);
    if (synced) setTimelineFilter(next);
  };
  const changeMode = (next) => {
    setSynced(next);
    if (next) setCapacityFilter(timelineFilter);
  };

  const shownProjects = applyFilter(projects, timelineFilter);
  const shownPeople = applyFilter(people, capacityFilter);
  const mismatch = !sameFilter(timelineFilter, capacityFilter);

  return (
    <DemoFrame>
      <ModeSwitch>
        <legend>How filters behave</legend>
        <label>
          <input
            type="radio"
            name="filter-mode"
            checked={!synced}
            onChange={() => changeMode(false)}
          />
          <span>Before: each view on its own</span>
        </label>
        <label>
          <input
            type="radio"
            name="filter-mode"
            checked={synced}
            onChange={() => changeMode(true)}
          />
          <span>After: synced both ways</span>
        </label>
      </ModeSwitch>

      <DemoViews>
        <DemoView>
          <h3>Timeline</h3>
          <Filter label="Filter timeline by department" value={timelineFilter} onToggle={changeTimeline} />
          <ul>
            {shownProjects.map((p) => (
              <TimelineRow key={p.name}>
                <span>{p.name}</span>
                <div aria-hidden="true">
                  <TimelineBar
                    dept={p.dept}
                    style={{
                      left: `${((p.start - 1) / WEEKS) * 100}%`,
                      width: `${(p.span / WEEKS) * 100}%`,
                    }}
                  />
                </div>
              </TimelineRow>
            ))}
          </ul>
        </DemoView>

        <DemoView>
          <h3>Capacity</h3>
          <Filter label="Filter capacity by department" value={capacityFilter} onToggle={changeCapacity} />
          <ul>
            {shownPeople.map((p) => (
              <CapacityRow key={p.name}>
                <span>{p.name}</span>
                {p.load.map((load, i) => (
                  <CapacityCell key={i} load={load}>
                    {load}%
                  </CapacityCell>
                ))}
              </CapacityRow>
            ))}
          </ul>
        </DemoView>
      </DemoViews>

      <DemoStatus role="status">
        {mismatch
          ? "The views now show different departments, so the capacity numbers no longer explain the timeline."
          : `Both views match: ${shownProjects.length} projects and ${shownPeople.length} people from the same departments.`}
      </DemoStatus>
    </DemoFrame>
  );
};

export { SyncedFilterDemo };
