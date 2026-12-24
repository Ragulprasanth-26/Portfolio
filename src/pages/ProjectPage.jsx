import React from "react";
import { Panel, LinkList } from "../components/Related";
export default function ProjectPage({ item: p }) {
  return (
    <>
      <Panel title={p.type === "We3x" ? "My contribution" : "The project"}>
        {p.type !== "We3x" && <p>{p.context}</p>}
        <p>{p.detail}</p>
      </Panel>
      <Panel
        title={
          p.slug === "smart-drip"
            ? "Project outcome"
            : "Engineering perspective"
        }
      >
        <p>{p.insight}</p>
      </Panel>
      {p.company && <LinkList links={["experience/" + p.company]} />}
    </>
  );
}
