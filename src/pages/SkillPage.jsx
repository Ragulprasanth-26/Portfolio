import React from "react";
import { Panel, LinkList } from "../components/Related";
import { skillPages } from "../content/skills";
export default function SkillPage({ item }) {
  return (
    <>
      <Panel title={item.first}>
        <p>{item.insight}</p>
      </Panel>
      {item.related && <LinkList links={[item.related]} />}
      <div className="filters skillLinks">
        {skillPages.map((p) => (
          <a
            key={p.slug}
            aria-current={item === p ? "page" : undefined}
            href={"#/skills/" + p.slug}
          >
            {p.title}
          </a>
        ))}
      </div>
    </>
  );
}
