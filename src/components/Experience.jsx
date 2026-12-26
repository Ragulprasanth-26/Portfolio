import React from "react";
import { ArrowUpRight } from "lucide-react";
import Toon from "./Toon";
import Venture from "./Venture";
import { companies } from "../content/companies";
export default function Experience() {
  return (
    <>
      <section className="wrap section split" id="experience">
        <div className="aside">
          <small>Employment & internship</small>
          <h2>Experience</h2>
          <Toon pose="suit" />
        </div>
        <div className="timeline">
          {companies
            .filter((c) => c.slug !== "we3x")
            .map(({ date, role: title, title: org, summary: text, slug }) => (
              <div className="job" key={org}>
                <small>{date}</small>
                <div>
                  <h3>{title}</h3>
                  <b>{org}</b>
                  <p>{text}</p>
                  <a className="deep" href={"#/experience/" + slug}>
                    Explore role <ArrowUpRight />
                  </a>
                </div>
              </div>
            ))}
        </div>
      </section>
      <Venture />
    </>
  );
}
