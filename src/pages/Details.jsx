import React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { external } from "../data";
import Toon from "../components/Toon";
import { collections } from "../content";
import ProjectPage from "./ProjectPage";
import CompanyPage from "./CompanyPage";
import SkillPage from "./SkillPage";
export default function Details({ group, item }) {
  const list = collections[group],
    next = list[(list.indexOf(item) + 1) % list.length];
  const Body = {
    projects: ProjectPage,
    experience: CompanyPage,
    skills: SkillPage,
  }[group];
  return (
    <section className="wrap details">
      <a
        href={item.slug === "we3x" ? "#venture" : "#" + group}
        className="deep"
      >
        <ArrowLeft />
        Back to {item.slug === "we3x" ? "entrepreneurship" : group}
      </a>
      <div className="lead">
        <div>
          <small>
            {item.org || item.role || "Technical skills"}
            {item.date ? "  /  " + item.date : ""}
          </small>
          <h1>{item.title}</h1>
          <p>{item.summary}</p>
          <div className="tags">
            {item.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {(item.url || item.repo) && (
            <div className="actions">
              {item.url && (
                <a href={item.url} {...external} className="btn blue">
                  {item.cta || "Visit website"}
                  <ArrowUpRight />
                </a>
              )}
              {item.repo && (
                <a href={item.repo} {...external} className="btn outline">
                  GitHub
                  <Github />
                </a>
              )}
            </div>
          )}
        </div>
        <div className="stage">
          <Toon pose={item.pose} />
        </div>
      </div>
      <div className="panels">
        <Body item={item} />
      </div>
      <a className="next" href={"#/" + group + "/" + next.slug}>
        <small>Up next</small>
        {next.title}
        <ArrowRight />
      </a>
    </section>
  );
}
