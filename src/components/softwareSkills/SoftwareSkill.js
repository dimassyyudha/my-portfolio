import React from "react";
import "./SoftwareSkill.scss";
import { skillsSection } from "../../portfolio";

export default function SoftwareSkill() {
  return (
    <div className="software-skills-main-div">
      <ul className="dev-icons">
        {skillsSection.softwareSkills.map((skill, i) => (
          <li
            key={i}
            className={`software-skill-inline ${skill.skillName
              .toLowerCase()
              .replace(/\./g, "")
              .replace(/\s+/g, "-")}`}
          >
            <i className={skill.fontAwesomeClassname}></i>
            <p>{skill.skillName}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}