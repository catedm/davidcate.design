import React from "react";
import { Link } from "react-router-dom";
import { WorkPage } from "./WorkPage";
import { SkillList } from "../../styles";
import { workPages } from "../../data/workPages";

const WorkIndex = () => (
  <WorkPage
    title="Work by skill"
    intro="What I do as a senior frontend engineer, with a real project behind each part of it."
  >
    <SkillList>
      {workPages.map(({ path, skill, title, summary }) => (
        <li key={path}>
          <h2>{skill}</h2>
          <div>
            <Link to={path}>{title}</Link>
            <p>{summary}</p>
          </div>
        </li>
      ))}
    </SkillList>
  </WorkPage>
);

export { WorkIndex };
