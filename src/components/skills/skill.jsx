import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaSass, FaBootstrap, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiFirebase } from "react-icons/si";
import "./skill.css";

const skills = [
  {  icon: <FaHtml5 className="html" />},
  { icon: <FaCss3Alt className="css" />},
  { icon: <FaJs className="js" />},
  {  icon: <FaReact className="react" />},
  { icon: <FaSass className="sass" />},
  {  icon: <FaBootstrap className="bootstrap" /> },
//   { name: "Tailwind CSS", icon: <SiTailwindcss className="tailwind" />, level: "75%" },
//   { name: "Git/GitHub", icon: <FaGitAlt className="git" />, level: "70%" },
//   { name: "Firebase", icon: <SiFirebase className="firebase" />, level: "65%" },
];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">🚀 My Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <div className="icon-skill">{skill.icon}</div>
            <h3>{skill.name}</h3>
            <div className="progress-bar">
              <div className="progress" style={{ width: skill.level }}></div>
            </div>
            <span className="level">{skill.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
