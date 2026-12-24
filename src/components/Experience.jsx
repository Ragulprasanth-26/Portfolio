import React from "react";
import { ArrowUpRight } from "lucide-react";
import Toon from "./Toon";
import { roles } from "../data";
import { companies } from "../content/companies";
export default function Experience() {
  return (
    <section className="wrap section split" id="experience">
      <div className="aside">
        <small>Career path</small>
        <h2>Experience</h2>
        <Toon pose="suit" />
      </div>
      <div className="timeline">
        {roles.map(([date, title, org, text], i) => (
          <div className="job" key={org}>
            <small>{date}</small>
            <div>
              <h3>{title}</h3>
              <b>{org}</b>
              <p>{text}</p>
              <a className="deep" href={"#/experience/" + companies[i].slug}>
                Explore role <ArrowUpRight />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
