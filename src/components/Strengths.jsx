import React from "react";
import {
  Users,
  Bug,
  GraduationCap,
  Workflow,
  ArrowUpRight,
} from "lucide-react";

const strengths = [
  [
    Bug,
    "Tracing bugs to their source",
    "When a PDF behaves unexpectedly, I follow the document structure into the code that reads it. That helps me explain the issue to teammates and narrow down the fix.",
    "Syncfusion",
  ],
  [
    Workflow,
    "Turning requirements into workflows",
    "A property listing and a bill need different information. At Qads, I shaped each application around what the client needed to enter, review and manage.",
    "Qura Properties & BillPro360",
  ],
  [
    Users,
    "Leading while building",
    "For our drip monitor, I had two responsibilities. I led the team and wrote code that detected empty bags and tracked infusion rates across devices.",
    "Smart Drip Monitoring System",
  ],
  [
    GraduationCap,
    "Managing project priorities",
    "At We3x, I work with my co-founders to define what customers need to do first. That helps us decide which features belong in a client project and which can wait.",
    "We3x · Founder leadership",
  ],
];
export default function Strengths() {
  return (
    <section className="wrap section" id="strengths">
      <small>How I work</small>
      <h2>My strengths</h2>
      <div className="qualities">
        {strengths.map(([Icon, title, description, where], i) => (
          <article key={title}>
            <div className="symbol">
              <Icon />
            </div>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
              <a
                className="deep"
                href={
                  "#/" +
                  [
                    "experience/syncfusion",
                    "experience/qads",
                    "projects/smart-drip",
                    "experience/we3x",
                  ][i]
                }
              >
                {where} <ArrowUpRight />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
