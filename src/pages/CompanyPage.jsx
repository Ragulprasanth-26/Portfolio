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
      <LinkList
        links={[
          ...cases.map((p) => "projects/" + p.slug),
          ...item.related.map((s) => "skills/" + s),
        ]}
      />
    </>
  );
}
