import React from "react";
import {
  CircuitBoard,
  CodeXml,
  GraduationCap,
  ArrowUpRight,
  Trophy,
  Award,
} from "lucide-react";
import Toon from "./Toon";
import Education from "./Education";
import "./about.css";

const milestones = [
  [
    CircuitBoard,
    "Leading a college project",
    "I led a team that built a wireless monitor so nurses could track several IV drips from one station.",
    "projects/smart-drip",
  ],
  [
    CodeXml,
    "Web apps to PDF engineering",
    "I built billing and property apps at Qads. Today I develop features and fix bugs in Syncfusion’s EJ2 PDF library.",
    "projects/ej2-pdf",
  ],
  [
    GraduationCap,
    "Building a venture with two friends",
    "In August 2026, while continuing at Syncfusion, I co-founded We3x. I work with my co-founders on technical priorities for client projects and practical training for students.",
    "experience/we3x",
  ],
];

export default function About() {
  return (
    <section
      className="wrap profile"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="profileTop">
        <div className="profileArt">
          <Toon pose="coding" />
          <div className="awards">
            <a href="#/projects/smart-drip">
              <Award />
              <strong>₹1 lakh</strong>
              <span>Project funding</span>
            </a>
            <div>
              <Trophy />
              <strong>3</strong>
              <span>Hackathon shortlists</span>
            </div>
          </div>
        </div>
        <div className="profileIntro">
          <small>About me</small>
          <h2 id="about-heading">From circuits to software</h2>
          <div className="chapters">
            {milestones.map(([Icon, title, copy, path]) => (
              <a key={title} href={"#/" + path}>
                <span>
                  <Icon />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      </div>
      <Education />
    </section>
  );
}
