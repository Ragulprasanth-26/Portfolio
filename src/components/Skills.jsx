import React from "react";
import SkillWheel from "./SkillWheel";
import Toon from "./Toon";
export default function Skills() {
  return (
    <section className="section wrap split" id="skills">
      <div className="aside">
        <small>Toolkit</small>
        <h2>Skills</h2>
        <Toon pose="cube" />
      </div>
      <SkillWheel />
    </section>
  );
}
