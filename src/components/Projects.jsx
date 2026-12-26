import React, { useState } from "react";
import {
  ArrowUpRight,
  FileText,
  House,
  Receipt,
  Flower2,
  Pill,
  ShoppingBag,
  Hotel,
  Activity,
  Car,
} from "lucide-react";
import { projects } from "../content/projects";
import Toon from "./Toon";
const marks = [
  FileText,
  House,
  Receipt,
  Flower2,
  Pill,
  ShoppingBag,
  Hotel,
  Activity,
  Car,
];
function ProjectCard({ item, index }) {
  const Mark = marks[index];
  return (
    <a className="projectCard" href={"#/projects/" + item.slug}>
      <div className={"cover tint" + index}>
        <Mark />
        {index < 3 ? <Toon pose={item.pose} /> : null}
      </div>
      <div className="caption">
        <small>{item.type==="We3x"?"We3x · Venture":item.org}</small>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
      </div>
      <ArrowUpRight />
    </a>
  );
}
export default function Projects() {
  const [filter, set] = useState("All");
  return (
    <section className="section wrap" id="projects">
      <div className="sectionTop">
        <h2>Selected work</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {["All", "Professional", "We3x", "College"].map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => set(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="gallery">
        {projects.map(
          (p, i) =>
            (filter === "All" || filter === p.type) && (
              <ProjectCard key={p.slug} item={p} index={i} />
            ),
        )}
      </div>
    </section>
  );
}
