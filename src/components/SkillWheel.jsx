import React from "react";
import {
  CodeXml,
  Layers,
  Database,
  FileText,
  Terminal,
  Bot,
  ArrowUpRight,
} from "lucide-react";
import { useState } from "react";
import { skills } from "../data";
import { examples, skillPages } from "../content/skills";
const icons = [CodeXml, Layers, Database, FileText, Terminal, Bot];
export default function SkillWheel() {
  const [active, set] = useState(3);
  const Icon = icons[active];
  return (
    <div className="wheelbox">
      <p>Choose a skill to see where I use it.</p>
      <div className="pick">
        <div className="wheel" role="group" aria-label="Skill areas">
          {skills.map(([title], i) => {
            const Glyph = icons[i];
            return (
              <button
                key={title}
                className="sector"
                style={{ "--a": i * 60 + "deg" }}
                aria-label={title}
                aria-pressed={active === i}
                onClick={() => set(i)}
              >
                <Glyph />
              </button>
            );
          })}
          <div className="core">
            <Icon />
            <b>{skills[active][0]}</b>
          </div>
        </div>
        <div className="legend">
          {skills.map(([title], i) => (
            <button
              key={title}
              aria-pressed={active === i}
              onClick={() => set(i)}
            >
              <i />
              {title}
            </button>
          ))}
        </div>
      </div>
      <div className="readout" aria-live="polite">
        <div key={active}>
          <h3>{examples[active][0]}</h3>
          <p>{examples[active][1]}</p>
          <div className="tags">
            {skills[active][1].split(", ").map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <a className="deep" href={"#/skills/" + skillPages[active].slug}>
            Explore {skills[active][0].toLowerCase()} <ArrowUpRight />
          </a>
        </div>
      </div>
    </div>
  );
}
