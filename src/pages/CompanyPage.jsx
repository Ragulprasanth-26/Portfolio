import React from "react";
import { Panel, LinkList } from "../components/Related";
import { projects } from "../content/projects";
export default function CompanyPage({ item }) {
  const cases = projects.filter((p) => p.company === item.slug);
  return (
    <>
      <Panel title={item.first}>
        <p>{item.detail}</p>
      </Panel>
      <Panel title={item.second}>
        <p>{item.insight}</p>
      </Panel>
      {item.slug === "we3x" && (
        <h3 className="ventureTitle">We3x client projects & related skills</h3>
      )}
      <LinkList
        links={[
          ...cases.map((p) => "projects/" + p.slug),
          ...item.related.map((s) => "skills/" + s),
        ]}
      />
    </>
  );
}
