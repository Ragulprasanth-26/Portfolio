import React from "react";
import { ArrowUpRight, Users, GraduationCap } from "lucide-react";
import "./venture.css";
export default function Venture() {
  return (
    <section
      id="venture"
      className="wrap founder"
      aria-labelledby="founder-heading"
    >
      <div className="founderTag">
        <small>Entrepreneurship &amp; leadership</small>
        <span>Aug 2026 – Present</span>
      </div>
      <div className="founderGrid">
        <div>
          <h2 id="founder-heading">
            Co-Founder &amp; CTO <span>at We3x</span>
          </h2>
          <p>
            I’ve worked as a software engineer at Syncfusion since November
            2025. In August 2026, I started We3x with two friends alongside that
            role.
          </p>
          <a className="deep" href="#/experience/we3x">
            Explore the venture <ArrowUpRight />
          </a>
        </div>
        <div className="founderWork">
          <div>
            <Users />
            <div>
              <h3>We3x Technologies</h3>
              <p>
                I help our founding team define client needs and set technical
                priorities for local business websites.
              </p>
            </div>
          </div>
          <div>
            <GraduationCap />
            <div>
              <h3>We3x Institute</h3>
              <p>
                I help plan practical IT training that connects programming
                lessons to everyday business problems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
